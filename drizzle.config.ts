import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv'; // Tambahkan ini
dotenv.config(); // Dan ini
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

export default defineConfig({
	schema: './src/lib/server/db/schema.ts',
	dialect: 'sqlite',
	dbCredentials: { url: process.env.DATABASE_URL },
	verbose: true,
	strict: true
});
