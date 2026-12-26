// Loose E.164 normalisation: strip everything but digits and a leading "+".
export function normalizePhone(input: string): string {
  const trimmed = input.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/[^\d]/g, "");
  return (hasPlus ? "+" : "+") + digits;
}

export function isLikelyValidPhone(input: string): boolean {
  const normalized = normalizePhone(input);
  return /^\+\d{8,15}$/.test(normalized);
}
