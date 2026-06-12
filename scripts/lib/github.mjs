import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { createGunzip } from 'node:zlib';
import * as tar from 'tar';
import { CACHE_DIR } from './paths.mjs';

function authHeaders() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers = { 'User-Agent': 'ledgerskills-pipeline' };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/** Resolve the current head SHA for a repo ref (used for drift + pinning). */
export async function getHeadSha(repo, ref = 'HEAD') {
  const url = `https://api.github.com/repos/${repo}/commits/${encodeURIComponent(ref)}`;
  const res = await fetch(url, { headers: { ...authHeaders(), Accept: 'application/vnd.github+json' } });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${repo}@${ref}: ${await res.text()}`);
  }
  const body = await res.json();
  return body.sha;
}

/**
 * Download a repo tarball at an exact SHA and extract into the cache.
 * Returns the directory containing the extracted source (optionally a subdir).
 */
export async function fetchSourceTarball(repo, sha, slug, subPath) {
  const dest = path.join(CACHE_DIR, slug);
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });

  const url = `https://codeload.github.com/${repo}/tar.gz/${sha}`;
  const res = await fetch(url, { headers: authHeaders() });
  if (!res.ok || !res.body) {
    throw new Error(`codeload ${res.status} for ${repo}@${sha}`);
  }

  // codeload tarballs nest everything under "<repo>-<sha>/"; strip that prefix.
  await pipeline(
    res.body,
    createGunzip(),
    tar.extract({ cwd: dest, strip: 1 })
  );

  if (subPath) {
    const full = path.join(dest, subPath);
    if (!fs.existsSync(full)) {
      throw new Error(`subPath "${subPath}" not found in ${repo}@${sha}`);
    }
    return full;
  }
  return dest;
}
