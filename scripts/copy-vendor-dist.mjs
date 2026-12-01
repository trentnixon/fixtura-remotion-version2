import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const appsRoot = resolve(root, "..", "..", "apps");

const defaultDestinations = [
  join(appsRoot, "application", "src", "vendor", "fixtura-remotion-assets"),
  join(appsRoot, "admin", "src", "vendor", "fixtura-remotion-assets"),
];

const resolveDestinations = () => {
  if (process.env.REMOTION_VENDOR_DEST) {
    return [resolve(process.env.REMOTION_VENDOR_DEST)];
  }
  return defaultDestinations;
};

const src = resolve(process.env.REMOTION_VENDOR_SRC ?? join(root, "dist"));

const inCi = process.env.CI === "true" || process.env.CI === "1";
const force = process.env.REMOTION_VENDOR_COPY === "1";

if (inCi && !force) {
  console.log("copy-vendor: skipped (CI; set REMOTION_VENDOR_COPY=1 to run)");
  process.exit(0);
}

if (!existsSync(src)) {
  console.error("copy-vendor: missing source dist:", src);
  process.exit(1);
}

const rootExtensions = new Set([".mjs", ".js", ".map", ".d.ts"]);
const templatesSrc = join(src, "templates");

const copyToDestination = (dest) => {
  const templatesDest = join(dest, "templates");
  mkdirSync(dest, { recursive: true });
  mkdirSync(templatesDest, { recursive: true });

  let copied = 0;

  for (const name of readdirSync(src)) {
    const ext = name.includes(".") ? name.slice(name.lastIndexOf(".")) : "";
    if (!rootExtensions.has(ext)) {
      continue;
    }
    copyFileSync(join(src, name), join(dest, name));
    copied += 1;
  }

  if (existsSync(templatesSrc)) {
    for (const name of readdirSync(templatesSrc)) {
      copyFileSync(join(templatesSrc, name), join(templatesDest, name));
      copied += 1;
    }
  }

  return copied;
};

const destinations = resolveDestinations();
let totalCopied = 0;

for (const dest of destinations) {
  const copied = copyToDestination(dest);
  totalCopied += copied;
  console.log(`copy-vendor: OK (${copied} files → ${dest})`);
}

console.log(
  `copy-vendor: finished (${totalCopied} files across ${destinations.length} destination(s))`,
);
