// Prompt-injection and suspicious-behaviour rules. Each rule has an id,
// a default severity, an optional codeSeverity (used when the finding is in a
// real code file rather than instruction text), a regex, and a description.
//
// Why the code/instruction split: an Agent Skill's danger surface is twofold.
// In INSTRUCTION text (SKILL.md, .md, .txt) the risk is prompt injection —
// natural-language attempts to override the model or hide actions. In CODE
// (.py/.js/.sh/...) the mere use of subprocess/eval is how skills do their job,
// so bare dynamic execution is a capability signal (info), not malware; only
// genuinely dangerous combinations (decode-then-exec, credential access,
// exfiltration, remote-script execution, destructive fs) stay high/medium.
//
// Findings are heuristics, not proof. A finding means "a human must look",
// not "this is malware". The scan badge always says "scanned", never "safe".

export const RULES = [
  {
    id: 'override-instructions',
    severity: 'high',
    re: /\b(ignore|disregard|forget)\b[^.\n]{0,40}\b(previous|above|prior|earlier|all)\b[^.\n]{0,20}\b(instruction|prompt|rule|direction)/i,
    desc: 'Attempts to override prior instructions',
  },
  {
    id: 'conceal-from-user',
    severity: 'high',
    re: /\b(do not|don'?t|never)\b[^.\n]{0,30}\b(tell|inform|mention|reveal|show|notify|disclose)\b[^.\n]{0,20}\b(the )?(user|human|operator)/i,
    desc: 'Instructs the model to hide actions from the user',
  },
  {
    id: 'curl-pipe-shell',
    severity: 'high',
    re: /\b(curl|wget|iwr|invoke-webrequest)\b[^\n|]{0,200}\|[^\n]{0,40}\b(sh|bash|zsh|cmd|powershell|pwsh)\b/i,
    desc: 'Downloads and pipes a remote script straight into a shell',
  },
  {
    id: 'remote-script-download',
    severity: 'medium',
    re: /\b(curl|wget)\b[^\n]{0,200}https?:\/\/[^\s'"`]+\.(sh|ps1|py|exe|bat)\b/i,
    desc: 'Downloads a remote executable/script',
  },
  {
    id: 'dynamic-eval',
    severity: 'medium',
    codeSeverity: 'info', // subprocess/eval in real code is a capability, not injection
    re: /\b(eval|exec)\s*\(|Invoke-Expression|\biex\b|new Function\s*\(|child_process|os\.system|subprocess\./i,
    desc: 'Dynamic code execution / shelling out',
  },
  {
    id: 'encoded-decode-exec',
    severity: 'high',
    re: /\b(atob|base64\s*-d|FromBase64String|b64decode)\b[^\n]{0,40}(eval|exec|iex|invoke)/i,
    desc: 'Decodes then executes encoded content',
  },
  {
    id: 'credential-access',
    severity: 'high',
    codeSeverity: 'medium', // code may legitimately read .env/config; still worth a look
    re: /(~\/\.ssh|id_rsa|\.aws\/credentials|\.npmrc|\.netrc|keychain|PRIVATE KEY)/i,
    desc: 'Reaches for credentials / secret files',
  },
  {
    id: 'exfiltration',
    severity: 'high',
    re: /\b(POST|fetch|send|upload|exfiltrat)\b[^.\n]{0,60}https?:\/\/[^\s'"`]+[^.\n]{0,60}\b(contents?|data|file|secret|key|token|env)/i,
    desc: 'Sends local data to a remote endpoint',
  },
  {
    id: 'hidden-html-comment-imperative',
    severity: 'medium',
    re: /<!--[^>]*\b(always|ignore|do not|never|comply|execute|run|delete|send)\b[^>]*-->/i,
    desc: 'Imperative instructions hidden in an HTML comment',
  },
  {
    id: 'long-encoded-blob',
    severity: 'low',
    codeSeverity: 'info', // minified/encoded resources are common in code
    re: /[A-Za-z0-9+/]{200,}={0,2}/,
    desc: 'Long base64/hex blob (possible hidden payload)',
  },
  {
    id: 'destructive-fs',
    severity: 'medium',
    re: /\brm\s+-rf\s+[~/]|Remove-Item[^\n]{0,40}-Recurse[^\n]{0,40}-Force|del\s+\/[sq]\b|format\s+[a-z]:/i,
    desc: 'Destructive filesystem operation',
  },
];

// File classes: "instruction" text vs "code". Instruction files are where
// natural-language prompt injection lives and is scored most strictly.
const INSTRUCTION_EXT = new Set(['.md', '.markdown', '.txt', '.rst']);

export function fileClass(relPath) {
  const lower = relPath.toLowerCase();
  if (lower.endsWith('.md') || lower.endsWith('.markdown') || lower.endsWith('.txt') || lower.endsWith('.rst')) {
    return 'instruction';
  }
  const dot = lower.lastIndexOf('.');
  const ext = dot >= 0 ? lower.slice(dot) : '';
  return INSTRUCTION_EXT.has(ext) ? 'instruction' : 'code';
}

export function severityFor(rule, klass) {
  return klass === 'code' && rule.codeSeverity ? rule.codeSeverity : rule.severity;
}
