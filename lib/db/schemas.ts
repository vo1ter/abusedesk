import { sql } from "drizzle-orm";
import { pgTable, text, integer, timestamp, pgEnum, boolean, primaryKey } from "drizzle-orm/pg-core";
import { AdapterAccountType } from "next-auth/adapters";

export const reportSourceEnum = pgEnum("report_source", ["email", "abuseipdb"]);
export const reportStatusEnum = pgEnum("report_status", ["open", "resolved"]);

export const reports = pgTable("reports", {
    id: text("id")
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    subject: text("subject").notNull(),
    from: text("from").notNull(),
    date: timestamp("date").notNull(),
    status: reportStatusEnum("status").notNull(),
    source: reportSourceEnum("source").notNull(),
});

export const user = pgTable("user", {
    id: text("id")
        .primaryKey()
        .$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: timestamp("emailVerified").default(sql`null`),
    apiKey: text("api_key").$defaultFn(() => crypto.randomUUID()),
    image: text("image").default("")
});

export const account = pgTable(
    "account",
    {
        userId: text("userId")
            .notNull()
            .references(() => user.id, { onDelete: "cascade" }),
        type: text("type").$type<AdapterAccountType>().notNull(),
        provider: text("provider").notNull(),
        providerAccountId: text("providerAccountId").notNull(),
        refresh_token: text("refresh_token"),
        access_token: text("access_token"),
        expires_at: integer("expires_at"),
        token_type: text("token_type"),
        scope: text("scope"),
        id_token: text("id_token"),
        session_state: text("session_state"),
    },
    (account) => [
        {
            compoundKey: primaryKey({
                columns: [account.provider, account.providerAccountId],
            }),
        },
    ]
);

export const verificationTokens = pgTable(
    "verificationToken",
    {
        identifier: text("identifier").notNull(),
        token: text("token").notNull(),
        expires: timestamp("expires", { mode: "date" }).notNull(),
    },
    (verificationToken) => [
        {
            compositePk: primaryKey({
                columns: [verificationToken.identifier, verificationToken.token],
            }),
        },
    ]
);

export const userReports = pgTable("user_reports", {
    userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
    reportId: text("report_id").references(() => reports.id, { onDelete: "cascade" }),
    isRead: boolean("is_read").notNull().default(false),
});
