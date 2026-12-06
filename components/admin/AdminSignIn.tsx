"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminSignIn() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to sign in.");
      }
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-16 text-foreground">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-xs font-mono text-gold-400 hover:text-gold-300">
          ← Back to site
        </Link>
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101010] p-6 shadow-terminal sm:p-8">
          <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
            Restricted access
          </p>
          <h1 className="mt-2 text-2xl font-display font-extrabold text-white">
            Admin sign in
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Sign in to manage daily levels and market updates.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block space-y-1.5 text-xs text-neutral-300">
              <span>Username</span>
              <input
                autoComplete="username"
                required
                maxLength={200}
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#171717] px-3 py-2.5 text-sm text-white outline-none focus:border-gold-500/60"
              />
            </label>
            <label className="block space-y-1.5 text-xs text-neutral-300">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                maxLength={200}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#171717] px-3 py-2.5 text-sm text-white outline-none focus:border-gold-500/60"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gold-500 px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-black disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
