import "dotenv/config";
import { app } from "./app.js";
import { connectRedis } from "./db/redis.js";

const PORT = Number(process.env.PORT || 4000);

async function bootstrap() {
  await connectRedis();

  app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
