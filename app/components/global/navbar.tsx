"use client";

import Link from "next/link";
import Image from 'next/image'
import { signIn, signOut, useSession } from "next-auth/react"

export default function Navbar() {
    const { data: session } = useSession();

    return (
        <div className="flex flex-row items-center justify-start gap-4 w-full bg-white-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10 border border-zinc-800 border-opacity-100 p-4 shadow-zinc-800 shadow-xl/20">
            <Link href="/"><Image src="/logo_full.svg" alt="Logo" width={150} height={40} /></Link>
            <Link href="/">Email</Link>
            <Link href="/abuseipdb">AbuseIPDB</Link>
            {
                (!session || session == undefined) &&
                <a className="ml-auto cursor-pointer" onClick={() => signIn()}>Sign In</a>
            }
            {
                (session) &&
                <div className="flex flex-row gap-4 ml-auto">
                    <p>{session.user?.name}</p>
                    <a className="cursor-pointer" onClick={() => signOut()}>Logout</a>
                </div>
            }
        </div>
    );
}