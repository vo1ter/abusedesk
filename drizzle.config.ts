import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";
import * as path from "path";
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

export default defineConfig({
    dialect: "postgresql",
    schema: "./lib/db/schemas.ts",
    out: "./lib/db/drizzle/",
    dbCredentials: {
        url: process.env.AUTH_DRIZZLE_URL!,
    }
});
