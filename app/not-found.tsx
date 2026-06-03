import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center p-8 text-center">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-3xl font-semibold text-ink">Page not found</h1>
        <p className="mt-3 text-slate-600">The route you requested is not available in this stock screener demo.</p>
        <Link href="/" className="mt-6 inline-flex rounded-xl bg-brand-500 px-4 py-3 text-white">
          Back home
        </Link>
      </div>
    </main>
  );
}
