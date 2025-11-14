import { defineConfig } from "@rsbuild/core";
import { pluginVue } from "@rsbuild/plugin-vue";
import { fileURLToPath, URL } from "node:url";
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';


export default defineConfig({
  plugins: [
    pluginVue(),
    pluginModuleFederation({
      name: "remote_app1",
      exposes: {
        "./export-app": "./src/export-app.ts",
      },
    }),
  ],
  server: {
    port: 3005,
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
