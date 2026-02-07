import Link from "next/link";
import { Tv } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-black py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[var(--gray-500)]">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-white">
              <Tv className="h-3 w-3 text-black" />
            </div>
            <span>KNIGHTY.TV</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-[var(--gray-500)]">
            <Link href="/explore" className="hover:text-white transition-colors">
              Explore
            </Link>
            <Link href="/auth" className="hover:text-white transition-colors">
              Sign In
            </Link>
            <a
              href="https://github.com/KNIGHTABDO"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
          <p className="text-xs text-[var(--gray-600)]">
            © {new Date().getFullYear()} KNIGHTY.TV
          </p>
        </div>
      </div>
    </footer>
  );
}
