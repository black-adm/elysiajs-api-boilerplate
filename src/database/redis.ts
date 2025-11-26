import { RedisClient } from "bun";
import { env } from "../env";

const url = `
  redis://${env.REDIS_PASSWORD ? `${env.REDIS_PASSWORD}@` : ""}${env.REDIS_HOST}:${env.REDIS_PORT}/${env.REDIS_DB}
`;

export const redis = new RedisClient(url);
