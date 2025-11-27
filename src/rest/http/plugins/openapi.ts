import openapi from "@elysiajs/openapi";
import { Elysia } from "elysia";

export const openApiPlugin = new Elysia({ name: "openapi" }).use(
  openapi({
    path: "/docs",
    exclude: {
      methods: ["OPTIONS"],
      paths: ["/", "/*"],
    },
    documentation: {
      info: {
        title: "My API",
        description: "This is my API",
        version: "1.0.0",
      },
      tags: [
        {
          name: "Organizations",
          description: "Organizations related operations",
        },
      ],
    },
  }),
);
