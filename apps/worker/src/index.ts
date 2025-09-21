import { config as loadEnv } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
loadEnv({ path: resolve(__dirname, "../.env.local"), override: true });
loadEnv({ path: resolve(__dirname, "../.env") });
import PgBoss from "pg-boss";
import { handleIngest } from "./ingest";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  const boss = new PgBoss(connectionString);
  await boss.start();
  await boss.createQueue("ingest:url");

  await boss.work("ingest:url", async (job) => {
    try {
      const url = (job.data as { url: string }).url;
      await handleIngest(url);
    } catch (error) {
      console.error("Ingest job failed", error);
      throw error;
    }
  });

  console.log("Worker listening for ingest:url jobs");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
