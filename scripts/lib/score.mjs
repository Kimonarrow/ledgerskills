// Deterministic scoring. Start at 100, deduct per finding by severity,
// floor at 0. Published verbatim at /methodology so the badge is auditable.
const DEDUCT = { high: 40, medium: 15, low: 5, info: 0 };

export function scoreFromChecks(checks) {
  let score = 100;
  for (const check of checks) {
    for (const finding of check.findings || []) {
      const sev = finding.severity || check.severity || 'low';
      score -= DEDUCT[sev] ?? 0;
    }
  }
  return Math.max(0, score);
}

export function gradeFromScore(score) {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  return 'F';
}

export const LISTABLE_MIN_GRADE = 'C';

export function gradeAtLeast(grade, min) {
  const order = ['F', 'C', 'B', 'A'];
  return order.indexOf(grade) >= order.indexOf(min);
}
