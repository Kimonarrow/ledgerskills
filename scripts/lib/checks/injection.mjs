import fs from 'node:fs';
import path from 'node:path';
import { walkFiles, isProbablyText } from '../walk.mjs';
import { RULES, fileClass, severityFor } from './patterns.mjs';

export function checkInjectionLint(root) {
  const findings = [];
  for (const file of walkFiles(root)) {
    if (!isProbablyText(file)) continue;
    const rel = path.relative(root, file);
    const klass = fileClass(rel);
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      for (const rule of RULES) {
        if (rule.re.test(line)) {
          findings.push({
            file: rel,
            line: i + 1,
            rule: rule.id,
            severity: severityFor(rule, klass),
            excerpt: line.trim().slice(0, 120),
          });
        }
      }
    }
  }

  // Only non-info findings affect the check status; info-level findings are
  // capability disclosures (e.g. a skill that runs code) surfaced on the page.
  const actionable = findings.filter((f) => f.severity !== 'info');
  const severities = actionable.map((f) => f.severity);
  let status = 'pass';
  if (severities.includes('high')) status = 'fail';
  else if (severities.length) status = 'warn';
  else if (findings.length) status = 'info';

  const severity = severities.includes('high')
    ? 'high'
    : severities.includes('medium')
      ? 'medium'
      : severities.includes('low')
        ? 'low'
        : 'info';

  return { id: 'injection-lint', severity, status, findings };
}
