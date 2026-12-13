"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/actions/admin-auth";

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, null);
  return (
    <main className="grid min-h-full place-items-center px-4 py-16">
      <form action={action} className="w-full max-w-sm border-t-[3px] border-navy bg-surface p-6">
        <h1 className="text-[28px] font-bold">Bwales Maritime & Defence Academy</h1>
        <label className="mt-4 block font-semibold">
          Email
          <input name="email" type="email" autoComplete="username" required className="mt-1 w-full border-0 border-b border-line bg-transparent py-2.5" />
        </label>
        <label className="mt-4 block font-semibold">
          Password
          <input name="password" type="password" autoComplete="current-password" required className="mt-1 w-full border-0 border-b border-line bg-transparent py-2.5" />
        </label>
        {state?.message ? <p className="mt-3 text-danger">{state.message}</p> : null}
        <button type="submit" className="btn-gold mt-5 w-full" disabled={pending}>
          {pending ? "Signing in" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
