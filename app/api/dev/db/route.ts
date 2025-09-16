import { DBExecute } from "@/lib/db";
import { NextResponse } from "next/server";

export function GET() {
    const result = DBExecute(`SELECT * FROM reports;`);

    return NextResponse.json({ result });
}