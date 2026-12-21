import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { studioPlugin } from "./scripts/studio.mjs";

// Extra dev hosts come from the environment, never from a hard-coded list:
//   VITE_DEV_ALLOWED_HOSTS=preview.example.com npm run dev
const extraHosts = (process.env.VITE_DEV_ALLOWED_HOSTS || "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

// The preview host uses port 3000, so dev and preview both listen there.
export default defineConfig({
  plugins: [react(), studioPlugin()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    allowedHosts: extraHosts,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
  },
});
