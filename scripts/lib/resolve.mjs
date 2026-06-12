import fs from 'node:fs';
import path from 'node:path';
import { ROOT, CACHE_DIR, PLUGINS_DIR } from './paths.mjs';
import { fetchSourceTarball } from './github.mjs';

/**
 * Resolve a listing's source to a local directory to scan.
 * - first-party / private: a repo-relative localPath
 * - github / git-subdir: fetch the pinned-SHA tarball into the cache
 * For first-party plugin listings we point at the specific skill directory
 * when one exists, otherwise the plugin directory.
 */
export async function resolveSource(slug, data, { repoRoot = ROOT } = {}) {
  const src = data.source;
  if (src.kind === 'first-party' || src.kind === 'private') {
    const abs = path.resolve(repoRoot, src.localPath);
    if (!fs.existsSync(abs)) throw new Error(`localPath does not exist: ${src.localPath}`);
    return { dir: abs, sha: null };
  }
  if (src.kind === 'github' || src.kind === 'git-subdir') {
    const dir = await fetchSourceTarball(src.repo, src.pinnedSha, slug, src.path);
    return { dir, sha: src.pinnedSha };
  }
  throw new Error(`Unknown source kind: ${src.kind}`);
}

export function cachedDir(slug) {
  return path.join(CACHE_DIR, slug);
}

export { PLUGINS_DIR };
