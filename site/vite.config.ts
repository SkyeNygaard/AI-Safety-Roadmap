import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isRootPagesSite = repositoryName?.endsWith(".github.io");
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

export default defineConfig({
  base:
    process.env.GITHUB_ACTIONS && repositoryName
      ? isRootPagesSite
        ? "/"
        : `/${repositoryName}/`
      : "/",
  plugins: [react()],
  server: isCodexSeatbeltSandbox
    ? { watch: { useFsEvents: false, usePolling: true } }
    : undefined,
  build: {
    target: "es2022",
  },
});
