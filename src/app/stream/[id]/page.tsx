import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { User, Calendar, ExternalLink } from "lucide-react";
import { StreamPlayer } from "./player";
import { CommentsSection } from "./comments";
import Link from "next/link";

export default async function StreamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: stream } = await supabase
    .from("streams")
    .select("*")
    .eq("id", id)
    .single();

  if (!stream) notFound();

  const typeBadge: Record<string, string> = {
    video: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    podcast: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    music: "bg-green-500/10 text-green-400 border-green-500/20",
    live: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8">
          {/* Player */}
          <StreamPlayer url={stream.source_url} provider={stream.provider} />

          {/* Stream Info */}
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${
                  typeBadge[stream.type] || typeBadge.video
                }`}
              >
                {stream.type}
              </span>
              <span className="text-xs text-[var(--gray-500)] capitalize">
                {stream.provider}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight">
              {stream.title}
            </h1>

            <div className="mt-3 flex items-center gap-4 text-sm text-[var(--gray-500)]">
              <Link
                href={`/profile/${stream.username}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <User className="h-3.5 w-3.5" />
                {stream.username}
              </Link>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(stream.created_at)}
              </span>
              <a
                href={stream.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Source
              </a>
            </div>

            {stream.description && (
              <p className="mt-4 text-sm text-[var(--gray-400)] leading-relaxed border-t border-[var(--border)] pt-4">
                {stream.description}
              </p>
            )}

            {stream.tags && stream.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {stream.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-xs text-[var(--gray-500)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Comments */}
          <div className="mt-8 border-t border-[var(--border)] pt-8">
            <CommentsSection streamId={stream.id} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
