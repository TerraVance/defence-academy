export type ActionError = "invalid" | "rate_limited" | "unauthorised" | "unavailable";

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: ActionError; field?: string; message: string };

export const TRY_AGAIN = "Please try again in a little while.";
