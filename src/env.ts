import { Type as t } from "@sinclair/typebox";
import { TypeCompiler } from "@sinclair/typebox/compiler";

const urlRegex = "^(https?:\\/\\/).+";

export const envSchema = t.Object({
  NODE_ENV: t.Union(
    [t.Literal("development"), t.Literal("production"), t.Literal("test")],
    { default: "development" },
  ),
  PORT: t.Number({
    default: 3000,
    minimum: 1000,
    maximum: 65535,
  }),
  OTEL_TRACE_EXPORTER_URL: t.String({
    pattern: urlRegex,
    description: "OpenTelemetry Trace Exporter URL",
  }),
  SUPABASE_URL: t.String({
    pattern: urlRegex,
    description: "Supabase URL",
  }),
  SUPABASE_ANON_KEY: t.String({
    description: "Supabase Anonymous Key",
  }),
  SUPABASE_DATABASE_PASSWORD: t.String({
    description: "Supabase Database Password",
  }),
  REDIS_HOST: t.String({
    default: "localhost",
    description: "Redis host",
  }),
  REDIS_PASSWORD: t.String({
    default: "",
    description: "Redis password",
  }),
  REDIS_PORT: t.Number({
    default: 6379,
    description: "Redis port",
    minimum: 1,
    maximum: 65535,
  }),
  REDIS_DB: t.Number({
    default: 0,
    description: "Redis database",
    minimum: 0,
    maximum: 15,
  }),
});

const compiler = TypeCompiler.Compile(envSchema);

export const env = (() => {
  const rawEnv = {
    NODE_ENV: Bun.env.NODE_ENV,
    PORT: Bun.env.PORT ? Number(Bun.env.PORT) : undefined,
    OTEL_TRACE_EXPORTER_URL: Bun.env.OTEL_TRACE_EXPORTER_URL,
    SUPABASE_URL: Bun.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: Bun.env.SUPABASE_ANON_KEY,
    SUPABASE_DATABASE_PASSWORD: Bun.env.SUPABASE_DATABASE_PASSWORD,
    REDIS_HOST: Bun.env.REDIS_HOST,
    REDIS_PASSWORD: Bun.env.REDIS_PASSWORD,
    REDIS_PORT: Bun.env.REDIS_PORT ? Number(Bun.env.REDIS_PORT) : undefined,
    REDIS_DB: Bun.env.REDIS_DB ? Number(Bun.env.REDIS_DB) : undefined,
  };

  const encodedEnv = compiler.Encode(rawEnv);

  if (!compiler.Check(encodedEnv)) {
    const errors = [...compiler.Errors(encodedEnv)];
    console.log("[ERROR] Environment validation failed:");

    for (const error of errors) {
      console.error(` - ${error.path}: ${error.message}`);
    }

    process.exit(1);
  }

  return encodedEnv;
})();
