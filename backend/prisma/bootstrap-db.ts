import 'dotenv/config';
import { Client } from 'pg';

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is missing');

  const client = new Client({ connectionString });
  await client.connect();

  await client.query(
    'CREATE TABLE IF NOT EXISTS "User" (id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, password TEXT NOT NULL, "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW());',
  );

  await client.query(
    'CREATE TABLE IF NOT EXISTS "Task" (id SERIAL PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT \'\', status TEXT NOT NULL, "userId" INTEGER NOT NULL REFERENCES "User"(id) ON DELETE CASCADE, "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(), "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW());',
  );

  await client.query(
    'CREATE INDEX IF NOT EXISTS "Task_userId_idx" ON "Task"("userId");',
  );

  await client.end();
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

