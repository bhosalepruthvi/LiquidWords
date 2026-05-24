"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { AuthLogo } from "@/components/auth/AuthLogo";
import { supabase } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name },
      },
    });

    if (signUpError) {
      setLoading(false);
      setError(signUpError.message);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase.from("profiles").insert({
        id: data.user.id,
        email,
        name,
      });

      if (profileError) {
        setLoading(false);
        setError(profileError.message);
        return;
      }
    }

    setLoading(false);

    if (data.session) {
      window.location.href = "/dashboard";
      return;
    }

    router.push("/login?message=confirm-email");
  }

  async function handleGoogleSignUp() {
    setError(null);
    setLoading(true);

    const redirectTo = `${window.location.origin}/auth/callback?next=/dashboard`;

    const { data, error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        skipBrowserRedirect: false,
      },
    });

    if (oauthError) {
      setLoading(false);
      setError(oauthError.message);
      return;
    }

    if (data?.url) {
      window.location.href = data.url;
      return;
    }

    setLoading(false);
    setError("Could not start Google sign-in. Check Supabase Google provider settings.");
  }

  return (
    <>
      <AuthLogo />
      <h1 className="text-center text-2xl font-semibold text-lw-main">
        Create your account
      </h1>
      <p className="mt-1 text-center text-sm text-lw-muted">
        Start researching and annotating documents
      </p>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSignup} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-lw-main"
          >
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-lw-bottom-bar-border bg-lw-page px-3 py-2 text-lw-main shadow-sm outline-none ring-lw-primary transition focus:border-lw-primary focus:ring-2"
            placeholder="Jane Doe"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-lw-main"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-lw-bottom-bar-border bg-lw-page px-3 py-2 text-lw-main shadow-sm outline-none ring-lw-primary transition focus:border-lw-primary focus:ring-2"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-lw-main"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-lw-bottom-bar-border bg-lw-page px-3 py-2 text-lw-main shadow-sm outline-none ring-lw-primary transition focus:border-lw-primary focus:ring-2"
            placeholder="At least 6 characters"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-lw-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-lw-bottom-bar-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-lw-page px-2 text-lw-muted">or</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleGoogleSignUp}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-lw-bottom-bar-border bg-lw-page px-4 py-2.5 text-sm font-medium text-lw-main shadow-sm transition hover:bg-lw-primary-light disabled:cursor-not-allowed disabled:opacity-60"
      >
        <GoogleIcon />
        Sign up with Google
      </button>

      <p className="mt-6 text-center text-sm text-lw-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-lw-primary hover:opacity-90"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
