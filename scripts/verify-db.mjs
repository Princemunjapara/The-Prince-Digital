import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { normalizePostgresUrl } from "../src/lib/server/pg-url.ts";

const adapter = new PrismaPg({
  connectionString: normalizePostgresUrl(process.env.DATABASE_URL),
});
const prisma = new PrismaClient({ adapter });

try {
  await prisma.$queryRaw`SELECT 1`;
  console.log("DB_OK");
} finally {
  await prisma.$disconnect();
}
