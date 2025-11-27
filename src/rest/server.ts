import { env } from "@/env";
import { app } from "./app";

const application = app.listen(env.PORT);

console.log(
  `[INFO] Elysia server is running at http://${application.server?.hostname}:${application.server?.port}`,
);
