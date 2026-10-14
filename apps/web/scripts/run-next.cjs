const path = require("path");
const { spawn } = require("child_process");

const mode = process.argv[2];
const supportedModes = new Set(["dev", "start"]);
const projectDir = path.resolve(__dirname, "..");

if (!supportedModes.has(mode)) {
  console.error(`Unsupported Next.js mode: ${mode}`);
  process.exit(1);
}

const port = process.env.PORT || "4400";
const nextBin = require.resolve("next/dist/bin/next");

const child = spawn(process.execPath, [nextBin, mode, projectDir, "-p", port], {
  cwd: projectDir,
  stdio: "inherit",
  env: process.env,
});

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
