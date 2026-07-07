import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-noir/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-bold text-gold">
          StreamVault
        </Link>
        <div className="flex items-center gap-8">
          <a
            href="#plans"
            className="text-sm text-silver transition-colors hover:text-gold"
          >
            Plans
          </a>
          <a
            href="#features"
            className="text-sm text-silver transition-colors hover:text-gold"
          >
            Features
          </a>
          <Link
            href="/checkout"
            className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-noir transition-colors hover:bg-gold-light"
          >
            Subscribe
          </Link>
        </div>
      </div>
    </nav>
  );
}
