import { cors } from "@elysiajs/cors";
import { Elysia } from "elysia";
import { getAllOrganizationsService } from "../application/services/organizations-service";
import { env } from "../env";
import { tracing } from "../tracing";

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
  .get("/", () => getAllOrganizationsService());
