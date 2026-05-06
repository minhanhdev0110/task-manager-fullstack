import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = process.env.SEED_USER_EMAIL ?? 'demo@demo.com';
  const password = process.env.SEED_USER_PASSWORD ?? 'password123';

  const hashed = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: { password: hashed },
    create: { email, password: hashed },
  });

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return;

  const existingTasks = await prisma.task.count({ where: { userId: user.id } });
  if (existingTasks > 0) return;

  await prisma.task.createMany({
    data: [
      {
        title: 'Welcome task',
        description: 'Edit or delete this task to get started.',
        status: 'todo',
        userId: user.id,
      },
      {
        title: 'Ship your portfolio app',
        description: 'Deploy frontend to Vercel and backend to Railway/Render.',
        status: 'in_progress',
        userId: user.id,
      },
    ],
  });
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

