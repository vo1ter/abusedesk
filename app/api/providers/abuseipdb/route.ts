import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    if(
        !process.env.ABUSEIPDB_API_KEY
    ) return NextResponse.json({ error: "Missing environment variables" }, { status: 500 });
    const apiKey = req.headers.get("x-api-key");

    const res = await fetch(`https://api.abuseipdb.com/api/v2/check-block?network=95.181.174.0/24`, {
        method: "GET",
        headers: {
            "Accept": "application/json",
            "Key": process.env.ABUSEIPDB_API_KEY!
        }
    })

    const result = await res.json();

    return NextResponse.json({ result });
}