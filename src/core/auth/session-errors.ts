/** ไม่มี session backend แล้ว — ไม่มี error ใดนับเป็น "ยังไม่ login" */
export function isUnauthenticatedAuthError(_error: unknown): boolean {
  return false;
}

/** Safe context for auth failure logs; never includes a message, token, or payload. */
export function authFailureContext(error: unknown): { code: string; status?: number } {
  if (typeof error !== "object" || error === null) return { code: "unknown" };
  const { code, status } = error as { code?: unknown; status?: unknown };
  return {
    code: typeof code === "string" ? code : "unknown",
    ...(typeof status === "number" ? { status } : {}),
  };
}
