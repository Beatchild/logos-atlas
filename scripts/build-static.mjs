import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const ogFile = path.join(root, "src", "app", "opengraph-image.tsx");
const stashDir = path.join(root, ".static-export-stash");
const stashedApi = path.join(stashDir, "api");
const stashedOg = path.join(stashDir, "opengraph-image.tsx");

fs.mkdirSync(stashDir, { recursive: true });
let movedApi = false;
let movedOg = false;

try {
  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, stashedApi);
    movedApi = true;
  }
  if (fs.existsSync(ogFile)) {
    fs.renameSync(ogFile, stashedOg);
    movedOg = true;
  }

  execSync("npx next build", {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
} finally {
  if (movedApi && fs.existsSync(stashedApi)) {
    fs.renameSync(stashedApi, apiDir);
  }
  if (movedOg && fs.existsSync(stashedOg)) {
    fs.renameSync(stashedOg, ogFile);
  }
  fs.rmSync(stashDir, { recursive: true, force: true });
}
