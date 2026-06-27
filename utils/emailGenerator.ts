export function generateStagingEmail(): string {
  return `qa+${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;
}
