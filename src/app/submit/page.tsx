"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getProviderFromUrl, getYouTubeThumbnail } from "@/lib/utils";
import {
  Link2,
  Type,
  AlignLeft,
  Tag,
  ArrowRight,
  Tv,
} from "lucide-react";

const streamTypes = ["video", "podcast", "music", "live"] as const;

export default function SubmitPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [type, setType] = useState<string>("video");
  const [tags, setTags] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth");
        return;
      }

      const provider = getProviderFromUrl(sourceUrl);
      const thumbnail = getYouTubeThumbnail(sourceUrl);

      const { error: insertError } = await supabase.from("streams").insert({
        title,
        description: description || null,
        source_url: sourceUrl,
        thumbnail_url: thumbnail,
        type,
        provider,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        user_id: user.id,
        username:
          user.user_metadata?.username ||
          user.email?.split("@")[0] ||
          "anonymous",
      });

      if (insertError) throw insertError;

      router.push("/explore");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-start justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          <div className="mb-8">
            <h1 className="text-xl font-semibold tracking-tight">
              Submit a Stream
            </h1>
            <p className="mt-1 text-sm text-[var(--gray-500)]">
              Share a YouTube video, Spotify podcast, or SoundCloud track
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* URL */}
            <div>
              <label className="block text-xs font-medium text-[var(--gray-400)] mb-1.5">
                Source URL *
              </label>
              <div className="relative">
                <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gray-500)]" />
                <input
                  type="url"
                  placeholder="https://youtube.com/watch?v=..."
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-[var(--gray-400)] mb-1.5">
                Title *
              </label>
              <div className="relative">
                <Type className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gray-500)]" />
                <input
                  type="text"
                  placeholder="Stream title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium text-[var(--gray-400)] mb-1.5">
                Description
              </label>
              <textarea
                placeholder="What's this stream about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Type */}
            <div>
              <label className="block text-xs font-medium text-[var(--gray-400)] mb-1.5">
                Type
              </label>
              <div className="flex gap-2">
                {streamTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setType(t)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      type === t
                        ? "border-white bg-white text-black"
                        : "border-[var(--border)] text-[var(--gray-500)] hover:border-[var(--border-hover)] hover:text-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-medium text-[var(--gray-400)] mb-1.5">
                Tags (comma separated)
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gray-500)]" />
                <input
                  type="text"
                  placeholder="tech, music, education"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-black hover:bg-[var(--gray-200)] disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <div className="h-4 w-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : (
                <>
                  Submit Stream
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
