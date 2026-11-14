import { pathToFileURL, fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import path from "node:path";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(currentDir, "src");
const sharedDir = path.resolve(currentDir, "../../packages/shared/src");

function resolveCandidate(baseDir, subpath) {
  // If specifier ends with .js, check if the .ts equivalent exists first
  if (subpath.endsWith(".js")) {
    const tsEquivalent = path.join(baseDir, `${subpath.slice(0, -3)}.ts`);
    if (existsSync(tsEquivalent)) return tsEquivalent;
  }

  const target = path.join(baseDir, subpath);
  if (existsSync(target) && !target.endsWith(path.sep)) return target;
  if (existsSync(`${target}.ts`)) return `${target}.ts`;
  if (existsSync(`${target}.tsx`)) return `${target}.tsx`;
  if (existsSync(`${target}.js`)) return `${target}.js`;
  if (existsSync(`${target}.json`)) return `${target}.json`;
  if (existsSync(path.join(target, "index.ts"))) return path.join(target, "index.ts");
  if (existsSync(path.join(target, "index.js"))) return path.join(target, "index.js");
  return target;
}

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const sub = specifier.slice(2);
    const resolved = resolveCandidate(srcDir, sub);
    return nextResolve(pathToFileURL(resolved).href, context);
  }

  if (specifier.startsWith("@repo/shared/")) {
    const sub = specifier.slice("@repo/shared/".length);
    const resolved = resolveCandidate(sharedDir, sub);
    return nextResolve(pathToFileURL(resolved).href, context);
  }

  return nextResolve(specifier, context);
}
