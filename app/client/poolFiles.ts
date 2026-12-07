// Pool files whose media a full build ships and credits: base's pool.json and every locale pool of every pack
// (decisions 66, 753; uk, usa, germany, spain have no es pool). Same rule as app/desktop/stage-urls.mjs.
import { existsSync, readdirSync } from "node:fs";

export function poolFiles(dataDir: string): string[] {
  const files = [`${dataDir}pool.json`];
  for (const b of readdirSync(`${dataDir}bundles`)) {
    const dir = `${dataDir}bundles/${b}/`;
    if (!existsSync(dir)) continue;
    files.push(...readdirSync(dir).filter((f) => /^pool(\.[\w-]+)?\.json$/.test(f)).sort().map((f) => dir + f));
  }
  return files;
}
