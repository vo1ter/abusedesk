import NextAuth from "next-auth";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import Google from "next-auth/providers/google";
import { db } from "@/lib/db";
import { user, account, verificationTokens } from "@/lib/db/schemas"

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: DrizzleAdapter(db, {
        usersTable: user,
        accountsTable: account,
        verificationTokensTable: verificationTokens,
    }),
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60,
    },
    secret: process.env.AUTH_SECRET,
    callbacks: {
        async session({ session, token }) {
            session.user.id = token.sub!;
            session.user.apiKey = token.apiKey;
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.apiKey = user.apiKey;
            }
            return token;
        }
    },
});
