import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { createClient } from "@/lib/supabase/server";
import { StreamCard, StreamCardSkeleton } from "@/components/stream-card";
import { Tv, ArrowRight, Sparkles, Users, Zap } from "lucide-react";
import Link from "next/link";

export default async function HomePage() {
  let streams: any[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("streams")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8);
    streams = data || [];
  } catch {
    // DB not ready yet — show empty state
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border)]">
          {/* Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />

          <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-32">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-xs text-[var(--gray-400)]">
                <Sparkles className="h-3 w-3" />
                Curated streaming hub
              </div>

              <h1 className="max-w-3xl text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                Discover, discuss, and{" "}
                <span className="bg-gradient-to-r from-white to-[var(--gray-500)] bg-clip-text text-transparent">
                  save your streams
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base md:text-lg text-[var(--gray-400)] leading-relaxed">
                KNIGHTY.TV is where you aggregate your favorite content from
                YouTube, Spotify, and SoundCloud — all in one place. Comment,
                curate, and share.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/explore"
                  className="flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black hover:bg-[var(--gray-200)] transition-colors"
                >
                  Start Exploring
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/auth"
                  className="flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--gray-900)] transition-colors"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento */}
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 hover:bg-[var(--card-hover)] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 mb-4">
                <Tv className="h-5 w-5 text-blue-400" />
              </div>
              <h3 className="text-sm font-medium text-white">Multi-Platform</h3>
              <p className="mt-1 text-sm text-[var(--gray-500)] leading-relaxed">
                Aggregate YouTube videos, Spotify podcasts, and SoundCloud tracks in one feed.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 hover:bg-[var(--card-hover)] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 mb-4">
                <Users className="h-5 w-5 text-purple-400" />
              </div>
              <h3 className="text-sm font-medium text-white">Community</h3>
              <p className="mt-1 text-sm text-[var(--gray-500)] leading-relaxed">
                Comment, reply, and discuss streams with threaded conversations.
              </p>
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 hover:bg-[var(--card-hover)] transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/10 mb-4">
                <Zap className="h-5 w-5 text-green-400" />
              </div>
              <h3 className="text-sm font-medium text-white">Collections</h3>
              <p className="mt-1 text-sm text-[var(--gray-500)] leading-relaxed">
                Create playlists and curate your favorite streams for easy access.
              </p>
            </div>
          </div>
        </section>

        {/* Recent Streams */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold tracking-tight">
              Recent Streams
            </h2>
            <Link
              href="/explore"
              className="flex items-center gap-1 text-sm text-[var(--gray-400)] hover:text-white transition-colors"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {streams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {streams.map((stream) => (
                <StreamCard key={stream.id} {...stream} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] py-16">
              <Tv className="h-8 w-8 text-[var(--gray-600)] mb-3" />
              <p className="text-sm text-[var(--gray-500)]">
                No streams yet. Be the first to share!
              </p>
              <Link
                href="/submit"
                className="mt-4 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black hover:bg-[var(--gray-200)] transition-colors"
              >
                Submit a Stream
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
