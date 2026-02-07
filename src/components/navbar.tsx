"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Tv,
  Compass,
  Plus,
  User,
  LogIn,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const links = [
    { href: "/", label: "Home", icon: Tv },
    { href: "/explore", label: "Explore", icon: Compass },
    ...(user
      ? [{ href: "/submit", label: "Submit", icon: Plus }]
      : []),
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-black/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-[15px] tracking-tight"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white">
              <Tv className="h-4 w-4 text-black" />
            </div>
            <span>KNIGHTY.TV</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                    isActive
                      ? "text-white bg-[var(--gray-900)]"
                      : "text-[var(--gray-400)] hover:text-white hover:bg-[var(--gray-900)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Auth */}
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <Link
                href={`/profile/${user.user_metadata?.username || "me"}`}
                className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-[var(--gray-400)] hover:text-white hover:bg-[var(--gray-900)] transition-colors"
              >
                <User className="h-4 w-4" />
                Profile
              </Link>
            ) : (
              <Link
                href="/auth"
                className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black hover:bg-[var(--gray-200)] transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-[var(--gray-400)] hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-[var(--border)] py-3 space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[var(--gray-400)] hover:text-white hover:bg-[var(--gray-900)]"
                >
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            {user ? (
              <Link
                href={`/profile/${user.user_metadata?.username || "me"}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[var(--gray-400)] hover:text-white hover:bg-[var(--gray-900)]"
              >
                <User className="h-4 w-4" />
                Profile
              </Link>
            ) : (
              <Link
                href="/auth"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-white"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
