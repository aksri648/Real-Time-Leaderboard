const Redis = require("ioredis");

const redisHost = process.env.REDIS_HOST || "127.0.0.1";
const redisPort = Number.parseInt(process.env.REDIS_PORT, 10) || 6379;
const redisUrl = process.env.REDIS_URL;
const redisPassword = process.env.REDIS_PASSWORD;
const redisUseTls = String(process.env.REDIS_TLS).toLowerCase() === "true";

const baseOptions = {
  lazyConnect: true,
  retryStrategy(retryCount) {
    if (retryCount > 5) {
      console.error("Redis connection failed after 5 retries.");
      console.error("Make sure your Redis server is running.");
      return null;
    }

    return Math.min(retryCount * 300, 3000);
  },
};

const redisClient = redisUrl
  ? new Redis(redisUrl, baseOptions)
  : new Redis({
      ...baseOptions,
      host: redisHost,
      port: redisPort,
      password: redisPassword,
      tls: redisUseTls ? {} : undefined,
    });

redisClient.on("connect", () => {
  if (redisUrl) {
    console.log("Redis connected via URL");
    return;
  }

  console.log(`Redis connected at ${redisHost}:${redisPort}`);
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error.message);
});

module.exports = redisClient;
