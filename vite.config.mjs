import { defineConfig } from "vite";
import { ember } from "@nullvoxpopuli/ember-vite";

export default defineConfig({
  envPrefix: ['VITE_', 'UNSTABLE_EMBER_'],
  plugins: [ember()],
});
