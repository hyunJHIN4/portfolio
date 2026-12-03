import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
  // Each project's case-study page is its own little HTML page, so it gets a
  // real address like hyunjhin4.github.io/portfolio/TTRWebsite
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        TTRWebsite: "TTRWebsite/index.html",
        DriverVehicles: "DriverVehicles/index.html",
      },
    },
  },
  server: {
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
});
