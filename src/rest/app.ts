import { env } from "@/env";
import { tracing } from "@/tracing";
import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";
import { organizationRoute } from "./http/routes/organization-route";

export const app = new Elysia()
  .use(tracing)
  .use(
    cors({
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
      origin:
        env.NODE_ENV === "development"
          ? "http://localhost:3000"
          : /.*\.production\.com$/,
    }),
  )
  .use(organizationRoute);
