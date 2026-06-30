import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.url, "");
  
  const apiUrl = env.BACKEND_API_URL;
  const port = parseInt(env.APP_PORT );

  console.log(`🚀 Starting server on port ${port}`);
  console.log(`📡 API URL: ${apiUrl}`);

  return {
    plugins: [react()],
    server: {
      port: port,
      proxy: {
        "/api": {
          target: apiUrl,
          changeOrigin: true,
        },
      },
    },
    preview: {
      port: port,
    },
  };
});