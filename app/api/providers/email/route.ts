import { NextRequest, NextResponse } from "next/server";
import { ImapFlow } from "imapflow";

export async function GET(req: NextRequest) {
    if(
        !process.env.IMAP_HOSTNAME ||
        !process.env.IMAP_PORT ||
        !process.env.IMAP_USERNAME ||
        !process.env.IMAP_PASSWORD
    ) return NextResponse.json({ error: "Missing environment variables" }, { status: 500 });
    const apiKey = req.headers.get("x-api-key");

    const client = new ImapFlow({
        host: process.env.IMAP_HOSTNAME!,
        port: Number(process.env.IMAP_PORT),
        secure: JSON.parse((process.env.IMAP_SECURE!).toLowerCase()), // FALSE SHOULD ONLY BE USED FOR DEVELOPMENT (or if you have local IMAP server like proton bridge)
        logger: false,
        auth: {
            user: process.env.IMAP_USERNAME!,
            pass: process.env.IMAP_PASSWORD!,
        },
        tls: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();

        let lock = await client.getMailboxLock("INBOX");
        let messages: any[] = [];
        try {
            for await (let msg of client.fetch("1:*", { envelope: true, source: false })) {
                if (!msg.envelope) return NextResponse.json({ error: "Envelope not found" }, { status: 500 });

                messages.push({
                    uid: msg.uid,
                    subject: msg.envelope.subject,
                    from: msg.envelope.from?.map((f) => f.address).join(", "),
                    date: msg.envelope.date,
                });
            }
        } finally {
            lock.release();
        }

        await client.logout();

        return NextResponse.json({ messages });
    } catch (err: any) {
        return NextResponse.json({ error: err.message }, { status: 500 });
    }
}
