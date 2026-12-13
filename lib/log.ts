import "server-only";

export function logFailure(action: string, code: string, extra?: Record<string, string>) {
  console.error(JSON.stringify({ action, code, ...extra }));
}
