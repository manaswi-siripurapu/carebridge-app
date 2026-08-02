import Link from "next/link";
import { Leaf } from "lucide-react";

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-mint-pale px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-deep text-white shadow-sm mb-6">
        <Leaf size={28} />
      </span>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-charcoal">CareBridge</h1>
      <p className="mt-4 max-w-md text-base sm:text-lg text-charcoal-soft">
        Your parents&rsquo; health, organised the way doctors actually think.
      </p>
      <Link
        href="/dashboard"
        className="mt-9 inline-flex items-center gap-2 rounded-xl bg-sage-deep px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-sage-deep-dark transition-colors"
      >
        Continue as Arjun
        <span aria-hidden>&rarr;</span>
      </Link>
    </main>
  );
}
