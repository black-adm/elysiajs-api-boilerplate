import { env } from "../env";
import { app } from "./app";

const application = app.listen(env.PORT);

console.log(
  `[INFO] Elysia server is running at ${application.server?.hostname}:${application.server?.port}`,
);
