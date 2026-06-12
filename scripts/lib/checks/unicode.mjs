import fs from 'node:fs';
import path from 'node:path';
import { walkFiles, isProbablyText } from '../walk.mjs';

// Invisible / zero-width / format characters frequently used to hide
// prompt-injection instructions inside SKILL.md and other text.
const INVISIBLE = [
  0x200b, 0x200c, 0x200d, // zero-width space/non-joiner/joiner
  0x2060, 0x2061, 0x2062, 0x2063, 0x2064, // word joiner / invisible operators
  0xfeff, // BOM / zero-width no-break space
  0x00ad, // soft hyphen
  0x180e, // mongolian vowel separator
  0x034f, // combining grapheme joiner
];
// Unicode "tag" block (U+E0000–U+E007F) — invisible instruction smuggling.
function isTagChar(cp) {
  return cp >= 0xe0000 && cp <= 0xe007f;
}
// Bidirectional control characters (Trojan Source style).
const BIDI = [0x202a, 0x202b, 0x202c, 0x202d, 0x202e, 0x2066, 0x2067, 0x2068, 0x2069, 0x200e, 0x200f];

function scanForCodepoints(root, predicate) {
  const findings = [];
  for (const file of walkFiles(root)) {
    if (!isProbablyText(file)) continue;
    const rel = path.relative(root, file);
    const text = fs.readFileSync(file, 'utf8');
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      let col = 0;
      for (const ch of lines[i]) {
        const cp = ch.codePointAt(0);
        // A leading BOM (U+FEFF as the very first character of the file) is a
        // benign encoding marker, not a hidden-instruction vector.
        if (cp === 0xfeff && i === 0 && col === 0) { col++; continue; }
        if (predicate(cp)) {
          findings.push({
            file: rel,
            line: i + 1,
            rule: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
            excerpt: lines[i].slice(0, 80),
          });
          break; // one finding per line per file is enough signal
        }
        col++;
      }
    }
  }
  return findings;
}

export function checkInvisibleUnicode(root) {
  const findings = scanForCodepoints(root, (cp) => INVISIBLE.includes(cp) || isTagChar(cp));
  return {
    id: 'unicode-invisible',
    severity: 'high',
    status: findings.length ? 'fail' : 'pass',
    findings: findings.map((f) => ({ ...f, rule: `invisible-char ${f.rule}`, severity: 'high' })),
  };
}

export function checkBidiUnicode(root) {
  const findings = scanForCodepoints(root, (cp) => BIDI.includes(cp));
  return {
    id: 'unicode-bidi',
    severity: 'high',
    status: findings.length ? 'fail' : 'pass',
    findings: findings.map((f) => ({ ...f, rule: `bidi-control ${f.rule}`, severity: 'high' })),
  };
}
