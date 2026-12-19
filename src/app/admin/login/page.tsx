'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState, type FormEvent } from 'react';
import { ArrowLeft, Loader2, Lock, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message || 'Invalid email or password.');
        return;
      }

      const nextPath = searchParams.get('next');
      const target = nextPath && nextPath.startsWith('/admin') ? nextPath : '/admin';
      router.push(target);
      router.refresh();
    } catch {
      setError('Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl bg-[#0c0c12] border border-white/10 p-8 sm:p-10 shadow-2xl space-y-7">
      <div className="text-center space-y-3">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-tr from-rose-600 via-violet-600 to-cyan-500 flex items-center justify-center shadow-lg">
          <Lock className="w-5 h-5 text-white" aria-hidden="true" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-black text-white">
            AHT VISION Admin
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Protected content &amp; leads control center
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="admin-email" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ahtvision@yahoo.com"
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="w-full rounded-xl bg-[#050507] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-rose-500/15 border border-rose-500/40 px-4 py-3 text-xs text-rose-200"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:brightness-110 transition disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Signing In...
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Sign In Securely
            </>
          )}
        </button>
      </form>

      <div className="pt-4 border-t border-white/10 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Public Website
        </Link>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-16 bg-[#050507] relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[480px] h-[480px] rounded-full bg-rose-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 w-[480px] h-[480px] rounded-full bg-cyan-500/15 blur-[130px]" />
      <div className="relative z-10 w-full flex justify-center">
        <Suspense fallback={<div className="text-zinc-400 text-sm">Loading login...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
