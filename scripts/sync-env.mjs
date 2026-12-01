import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { spawnSync } from "node:child_process";

const environments = ["production", "preview", "development"];
const envContent = readFileSync(".env", "utf8");
const variables = parseEnv(envContent);

const entries = Object.entries(variables);

if (entries.length === 0) {
  throw new Error("No environment variables found in .env");
}

for (const [name, value] of entries) {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
    throw new Error(`Invalid environment variable name: ${name}`);
  }

  for (const environment of environments) {
    const type = name.startsWith("NEXT_PUBLIC_") ? "config" : "secret";

    const result = spawnSync(
      "vercel",
      ["env", "add", name, environment, "--type", type, "--force"],
      {
        input: `${value}\n`,
        encoding: "utf8",
        shell: process.platform === "win32",
        stdio: ["pipe", "ignore", "pipe"],
      },
    );

    if (result.error || result.status !== 0) {
      console.error(`Failed: ${name} (${environment})`);
      if (result.error) {
        console.error(result.error.message);
      } else if (result.stderr) {
        console.error(result.stderr);
      }
      process.exit(1);
    }

    console.log(`Uploaded: ${name} → ${environment}`);
  }
}

console.log("Environment variables uploaded successfully.");
