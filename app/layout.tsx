import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navbar from "./components/global/navbar";
import { ReactQueryProvider } from "./components/global/reactQueryProvider";
import { SessionProvider } from "next-auth/react";

const roboto = Roboto({
    weight: '400',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: "AbuseDesk",
    description: "Manage abuse cases (reports) with your team using react-based web-interface",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${roboto.className} antialiased`}>
                <SessionProvider>
                <ReactQueryProvider>
                    <div className="flex flex-col gap-6 w-[85%] w-max-[85%] h-screen max-h-screen mx-auto py-4 px-4">
                        <Navbar />
                        {children}
                    </div>
                </ReactQueryProvider>
                </SessionProvider>
            </body>
        </html>
    );
}
