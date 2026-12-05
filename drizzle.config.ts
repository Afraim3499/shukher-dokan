import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const connectionUrl = process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!connectionUrl) {
  throw new Error(
    'Missing DIRECT_URL or DATABASE_URL in environment. Copy .env.example to .env and configure Supabase.'
  );
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: connectionUrl,
  },
  strict: true,
  verbose: true,
});
