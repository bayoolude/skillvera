import { defineConfig, loadEnv } from "vite";

function expressApiPlugin() {
  return {
    name: "express-api",
    async configureServer(server) {
      const { handler } = await server.ssrLoadModule("/api/index.ts");
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  const authHost = process.env.BETTER_AUTH_URL
    ? new URL(process.env.BETTER_AUTH_URL).hostname
    : undefined;

  return {
    plugins: [expressApiPlugin()],
    server: {
      allowedHosts: authHost ? [authHost] : [],
    },
  };
});
