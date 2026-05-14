export function isValidConfession(text: string, limit: number = 280): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  if (trimmed.length > limit) return false;
  return true;
}
