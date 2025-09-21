import PgBoss from "pg-boss";

const bossInstances = new Map<string, PgBoss>();

async function getBoss() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }
  if (bossInstances.has(connectionString)) {
    return bossInstances.get(connectionString)!;
  }
  const boss = new PgBoss(connectionString);
  await boss.start();
  bossInstances.set(connectionString, boss);
  return boss;
}

export async function enqueue<T extends Record<string, unknown>>(name: string, data: T) {
  const boss = await getBoss();
  try {
    await boss.send(name, data);
  } finally {
    if (process.env.NODE_ENV !== "production") {
      return;
    }
    // In serverless contexts we tear down the connection after use.
    await boss.stop();
    bossInstances.delete(process.env.DATABASE_URL!);
  }
}
