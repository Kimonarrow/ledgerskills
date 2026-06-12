import fs from 'node:fs';
import path from 'node:path';
import { walkFiles } from '../walk.mjs';

const SCRIPT_EXT = new Set(['.sh', '.ps1', '.bat', '.cmd', '.py', '.js', '.mjs', '.cjs', '.rb', '.pl', '.php', '.exe', '.dll', '.so', '.dylib', '.bin']);
const ELEVATED_FILES = new Set(['hooks.json', '.mcp.json']);

// Magic bytes for common executable/binary formats.
function looksBinaryExecutable(file) {
  try {
    const buf = fs.readFileSync(file).subarray(0, 4);
    if (buf.length < 2) return false;
    if (buf[0] === 0x4d && buf[1] === 0x5a) return true; // MZ (PE/EXE)
    if (buf[0] === 0x7f && buf[1] === 0x45 && buf[2] === 0x4c && buf[3] === 0x46) return true; // ELF
    if (buf[0] === 0xcf && buf[1] === 0xfa) return true; // Mach-O
    return false;
  } catch {
    return false;
  }
}

export function checkExecutables(root) {
  const scripts = [];
  let elevated = false;
  const elevatedFiles = [];

  for (const file of walkFiles(root)) {
    const rel = path.relative(root, file);
    const base = path.basename(file).toLowerCase();
    const ext = path.extname(file).toLowerCase();

    if (ELEVATED_FILES.has(base)) {
      elevated = true;
      elevatedFiles.push(rel);
    }
    if (SCRIPT_EXT.has(ext) || looksBinaryExecutable(file)) {
      scripts.push(rel);
    }
  }

  // Bundled executables/scripts and auto-running hooks/MCP raise the
  // capability surface; surface them as info (hooks/mcp) or warn (binaries).
  const hasBinary = scripts.some((s) => ['.exe', '.dll', '.so', '.dylib', '.bin'].includes(path.extname(s).toLowerCase()));
  let status = 'pass';
  let severity = 'low';
  if (hasBinary) {
    status = 'warn';
    severity = 'medium';
  } else if (scripts.length || elevated) {
    status = 'info';
    severity = 'info';
  }

  return {
    id: 'executables',
    severity,
    status,
    files: scripts,
    findings: elevatedFiles.map((f) => ({
      file: f,
      rule: 'auto-executing-config',
      severity: 'info',
      excerpt: 'Plugin defines hooks or an MCP server (elevated capability).',
    })),
  };
}
