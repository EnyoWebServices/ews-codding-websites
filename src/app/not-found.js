import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-ink text-center text-white">
      <div>
        <h1 className="text-4xl font-extrabold">Page not found</h1>
        <p className="mt-2 text-white/70">This page moved or does not exist.</p>
        <Link href="/" className="btn mt-6">Back to Home</Link>
      </div>
    </section>
  );
}