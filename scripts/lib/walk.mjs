import fs from 'node:fs';
import path from 'node:path';

const SKIP_DIRS = new Set(['.git', 'node_modules', '.cache', '.astro', 'dist']);

/** Recursively list all files under a directory (absolute paths). */
export function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const stack = [dir];
  while (stack.length) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) stack.push(path.join(current, entry.name));
      } else if (entry.isFile()) {
        out.push(path.join(current, entry.name));
      }
    }
  }
  return out.sort();
}

const TEXT_EXT = new Set([
  '.md', '.markdown', '.txt', '.json', '.yaml', '.yml', '.js', '.mjs', '.cjs',
  '.ts', '.py', '.sh', '.ps1', '.bat', '.toml', '.ini', '.cfg', '.csv', '.html',
  '.xml', '.rb', '.go', '.rs', '.java', '.php', '.css',
]);

export function isProbablyText(file) {
  if (TEXT_EXT.has(path.extname(file).toLowerCase())) return true;
  try {
    const buf = fs.readFileSync(file);
    // Heuristic: treat as binary if a NUL byte appears in the first 4KB.
    const slice = buf.subarray(0, 4096);
    return !slice.includes(0);
  } catch {
    return false;
  }
}
