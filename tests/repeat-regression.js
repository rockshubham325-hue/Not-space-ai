import { spawnSync } from "node:child_process";

const repetitions = 10;
for (let run = 1; run <= repetitions; run += 1) {
  process.stdout.write("\\n=== Regression pass " + run + "/" + repetitions + " ===\\n");
  const result = spawnSync(process.execPath, ["--test"], { stdio: "inherit" });
  if (result.status !== 0) {
    process.stderr.write("Regression pass " + run + " failed; stopping repeat run.\\n");
    process.exit(result.status ?? 1);
  }
}
process.stdout.write("\\nAll " + repetitions + " regression passes succeeded.\\n");
