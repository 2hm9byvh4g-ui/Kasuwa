"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: name.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
      if (data.session) window.location.assign("/account");
      else setSuccess(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to create your account. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <Link href="/" className="auth-brand"><span className="mark">K</span>KASUWA</Link>
      <section className="auth-card">
        <div className="kicker">JOIN THE MARKETPLACE</div>
        <h1>Create your account</h1>
        <p>One account to shop, sell and grow with Kasuwa.</p>
        {success ? (
          <div className="auth-success"><b>Check your email</b><p>We sent you a confirmation link. Open it to activate your Kasuwa account.</p></div>
        ) : (
          <form onSubmit={submit}>
            <label>Your name<input autoComplete="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" /></label>
            <label>Email address<input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
            <label>Password<input type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" /></label>
            <button className="auth-submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
          </form>
        )}
        {message && <div className="auth-message" role="alert">{message}</div>}
        <div className="auth-switch">Already registered? <Link href="/login">Sign in</Link></div>
        <Link className="auth-back" href="/">← Back to marketplace</Link>
      </section>
    </main>
  );
}
