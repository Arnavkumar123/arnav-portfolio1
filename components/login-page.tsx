'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LogIn, Mail } from 'lucide-react';

export function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main className="min-h-[calc(100vh-80px)] bg-[radial-gradient(circle_at_left,_rgba(255,255,255,0.95),_rgba(225,232,243,0.95)_45%,_rgba(226,233,243,0.9))] px-4 py-8 sm:px-6 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="pt-8 lg:pt-24">
          <h1 className="text-5xl font-semibold tracking-tight text-ink sm:text-6xl">Welcome back!</h1>
          <p className="mt-6 max-w-xl text-2xl leading-10 text-slate-600">Login to your account using your email and password.</p>
          <p className="mt-8 text-xl text-slate-500">
            Don&apos;t have an account? <a href="/" className="text-brand-500 hover:underline">Register for free.</a>
          </p>
          <blockquote className="mt-24 max-w-lg border-l-4 border-brand-300 pl-5 text-xl italic text-slate-500">
            “I started investing at the age of 11. I was late.”
            <footer className="mt-3 not-italic text-2xl font-semibold text-ink">Warren Buffett</footer>
          </blockquote>
        </section>

        <section className="space-y-5 pt-6 lg:pt-20">
          <button className="flex w-full items-center justify-center gap-4 rounded-2xl bg-white px-6 py-6 text-xl font-semibold tracking-[0.18em] text-ink shadow-soft">
            <span className="text-2xl text-brand-500">G</span>
            LOGIN USING GOOGLE
          </button>

          <div className="relative py-4 text-center text-lg text-slate-400">
            <span className="absolute left-0 top-1/2 h-px w-28 bg-slate-300" />
            or using email
            <span className="absolute right-0 top-1/2 h-px w-28 bg-slate-300" />
          </div>

          <form
            className="space-y-5 rounded-2xl bg-white p-6 shadow-soft"
            onSubmit={(event) => {
              event.preventDefault();
              router.push('/dashboard');
            }}
          >
            <label className="block">
              <span className="mb-2 block text-xl text-ink">Email</span>
              <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-4 outline-none focus:border-brand-500" />
            </label>

            <label className="block">
              <span className="mb-2 block text-xl text-ink">Password</span>
              <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" className="w-full rounded-xl border border-slate-300 px-4 py-4 outline-none focus:border-brand-500" />
            </label>

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-xl bg-brand-500 px-5 py-4 text-lg font-semibold tracking-[0.18em] text-white transition-colors hover:bg-brand-600"
              >
                <LogIn className="h-5 w-5" />
                LOGIN
              </button>
              <a href="/" className="text-lg text-brand-500 hover:underline">
                Lost password?
              </a>
            </div>
          </form>

          <p className="pt-2 text-center text-xl text-slate-600">
            Don&apos;t have an account? <a href="/" className="text-brand-500 hover:underline">Register for free.</a>
          </p>
        </section>
      </div>
    </main>
  );
}
