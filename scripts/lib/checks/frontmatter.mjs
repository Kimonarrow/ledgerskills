import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { walkFiles } from '../walk.mjs';

// Validate SKILL.md YAML frontmatter against the Agent Skills spec limits.
// name: <=64 chars, lowercase/digits/hyphens, should match its directory name.
// description: present, <=1024 chars. (Claude Code's when_to_use is optional.)
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  try {
    return YAML.parse(m[1]) || {};
  } catch {
    return { __parseError: true };
  }
}

export function checkFrontmatter(root) {
  const findings = [];
  const skillFiles = walkFiles(root).filter((f) => path.basename(f) === 'SKILL.md');

  for (const file of skillFiles) {
    const rel = path.relative(root, file);
    const dirName = path.basename(path.dirname(file));
    const fm = parseFrontmatter(fs.readFileSync(file, 'utf8'));

    if (!fm) {
      findings.push({ file: rel, rule: 'missing-frontmatter', severity: 'medium', excerpt: 'No YAML frontmatter block found.' });
      continue;
    }
    if (fm.__parseError) {
      findings.push({ file: rel, rule: 'invalid-yaml', severity: 'medium', excerpt: 'Frontmatter is not valid YAML.' });
      continue;
    }
    const name = fm.name;
    if (!name) {
      findings.push({ file: rel, rule: 'missing-name', severity: 'low', excerpt: 'Frontmatter has no "name".' });
    } else {
      if (String(name).length > 64) findings.push({ file: rel, rule: 'name-too-long', severity: 'low', excerpt: `name is ${String(name).length} chars (max 64).` });
      if (!NAME_RE.test(String(name))) findings.push({ file: rel, rule: 'name-format', severity: 'low', excerpt: `name "${name}" must be lowercase letters, digits and hyphens.` });
      if (NAME_RE.test(String(name)) && String(name) !== dirName) findings.push({ file: rel, rule: 'name-dir-mismatch', severity: 'low', excerpt: `name "${name}" should match directory "${dirName}".` });
    }
    if (!fm.description) {
      findings.push({ file: rel, rule: 'missing-description', severity: 'low', excerpt: 'Frontmatter has no "description".' });
    } else if (String(fm.description).length > 1024) {
      findings.push({ file: rel, rule: 'description-too-long', severity: 'low', excerpt: `description is ${String(fm.description).length} chars (max 1024).` });
    }
  }

  return {
    id: 'frontmatter',
    severity: 'low',
    status: findings.length ? 'warn' : 'pass',
    findings,
  };
}
