"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const requested = new URLSearchParams(window.location.search).get("next");
      const destination = requested && requested.startsWith("/") && !requested.startsWith("//") ? requested : "/account";
      window.location.assign(destination);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link>
      <section className="auth-card">
        <div className="kicker">WELCOME BACK</div>
        <h1>Sign in to Kasuwa</h1>
        <p>Continue shopping or manage your business.</p>
        <form onSubmit={submit}>
          <label>Email address<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></label>
          <button className="auth-submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        </form>
        {message && <div className="auth-message" role="alert">{message}</div>}
        <div className="auth-switch">New to Kasuwa? <Link href="/register">Create an account</Link></div>
        <Link className="auth-back" href="/">← Back to marketplace</Link>
      </section>
    </main>
  );
}
