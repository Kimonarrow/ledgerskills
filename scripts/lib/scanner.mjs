import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { walkFiles } from './walk.mjs';
import { checkInvisibleUnicode, checkBidiUnicode } from './checks/unicode.mjs';
import { checkInjectionLint } from './checks/injection.mjs';
import { checkExecutables } from './checks/executables.mjs';
import { checkFrontmatter } from './checks/frontmatter.mjs';
import { scoreFromChecks, gradeFromScore } from './score.mjs';

function fileStats(root) {
  const files = walkFiles(root);
  let totalBytes = 0;
  for (const f of files) {
    try { totalBytes += fs.statSync(f).size; } catch { /* ignore */ }
  }
  return { count: files.length, totalBytes };
}

// Optional: Invariant Labs mcp-scan, only if uvx is on PATH. Never a hard dep.
function maybeMcpScan(root) {
  try {
    execFileSync('uvx', ['--version'], { stdio: 'ignore' });
  } catch {
    return { id: 'mcp-scan', status: 'skipped', severity: 'info', reason: 'uvx not available on PATH' };
  }
  try {
    execFileSync('uvx', ['mcp-scan@latest', '--skills', root], { stdio: 'ignore', timeout: 120000 });
    return { id: 'mcp-scan', status: 'pass', severity: 'info' };
  } catch (err) {
    return { id: 'mcp-scan', status: 'warn', severity: 'medium', reason: `mcp-scan reported issues (exit ${err.status ?? '?'})` };
  }
}

/**
 * Run the full check suite over an extracted source directory.
 * Returns { checks, score, grade, files }.
 */
export function runScan(root, { runMcpScan = false } = {}) {
  const checks = [
    checkInvisibleUnicode(root),
    checkBidiUnicode(root),
    checkInjectionLint(root),
    checkExecutables(root),
    checkFrontmatter(root),
  ];
  if (runMcpScan) checks.push(maybeMcpScan(root));
  else checks.push({ id: 'mcp-scan', status: 'skipped', severity: 'info', reason: 'not run (enable with --mcp-scan)' });

  const score = scoreFromChecks(checks);
  const grade = gradeFromScore(score);
  return { checks, score, grade, files: fileStats(root) };
}
