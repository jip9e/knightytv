import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { createClient } from "@/lib/supabase/server";
import { StreamCard } from "@/components/stream-card";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { User, Calendar, Globe, Tv } from "lucide-react";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (!profile) notFound();

  const { data: streams } = await supabase
    .from("streams")
    .select("*")
    .eq("username", username)
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8">
          {/* Profile Header */}
          <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--gray-900)] border border-[var(--border)]">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.username}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <User className="h-7 w-7 text-[var(--gray-500)]" />
                )}
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-semibold tracking-tight">
                  {profile.full_name || profile.username}
                </h1>
                <p className="text-sm text-[var(--gray-500)]">
                  @{profile.username}
                </p>
                {profile.bio && (
                  <p className="mt-2 text-sm text-[var(--gray-400)]">
                    {profile.bio}
                  </p>
                )}
                <div className="mt-3 flex items-center gap-4 text-xs text-[var(--gray-500)]">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Joined {formatDate(profile.created_at)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tv className="h-3 w-3" />
                    {streams?.length || 0} streams
                  </span>
                  {profile.website && (
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <Globe className="h-3 w-3" />
                      Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* User's Streams */}
          <h2 className="text-lg font-semibold tracking-tight mb-4">
            Streams
          </h2>
          {streams && streams.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {streams.map((stream) => (
                <StreamCard key={stream.id} {...stream} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] py-16">
              <Tv className="h-8 w-8 text-[var(--gray-600)] mb-3" />
              <p className="text-sm text-[var(--gray-500)]">
                No streams shared yet
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
