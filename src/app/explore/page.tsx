import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { createClient } from "@/lib/supabase/server";
import { StreamCard } from "@/components/stream-card";
import { Tv, Search } from "lucide-react";
import { ExploreFilters } from "./filters";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; q?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from("streams")
    .select("*")
    .order("created_at", { ascending: false });

  if (params.type && params.type !== "all") {
    query = query.eq("type", params.type);
  }

  if (params.q) {
    query = query.ilike("title", `%${params.q}%`);
  }

  const { data: streams } = await query.limit(24);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight">Explore</h1>
            <p className="mt-1 text-sm text-[var(--gray-500)]">
              Discover streams from the community
            </p>
          </div>

          {/* Filters */}
          <ExploreFilters />

          {/* Grid */}
          {streams && streams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-6">
              {streams.map((stream) => (
                <StreamCard key={stream.id} {...stream} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] py-20 mt-6">
              <Tv className="h-8 w-8 text-[var(--gray-600)] mb-3" />
              <p className="text-sm text-[var(--gray-500)]">
                {params.q
                  ? `No streams found for "${params.q}"`
                  : "No streams yet"}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
