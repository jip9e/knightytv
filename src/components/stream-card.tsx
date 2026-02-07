"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, MessageCircle } from "lucide-react";
import { cn, timeAgo, getYouTubeThumbnail } from "@/lib/utils";

interface StreamCardProps {
  id: string;
  title: string;
  description?: string | null;
  source_url: string;
  thumbnail_url?: string | null;
  type: string;
  provider: string;
  username: string;
  created_at: string;
  tags?: string[];
}

export function StreamCard({
  id,
  title,
  description,
  source_url,
  thumbnail_url,
  type,
  provider,
  username,
  created_at,
  tags,
}: StreamCardProps) {
  const thumbnail =
    thumbnail_url || getYouTubeThumbnail(source_url) || "/placeholder.svg";

  const typeBadge: Record<string, string> = {
    video: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    podcast: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    music: "bg-green-500/10 text-green-400 border-green-500/20",
    live: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <Link href={`/stream/${id}`}>
      <article className="group relative rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-hidden transition-all hover:border-[var(--border-hover)] hover:bg-[var(--card-hover)]">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-[var(--gray-900)]">
          <img
            src={thumbnail}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Play className="h-5 w-5 text-white ml-0.5" fill="white" />
            </div>
          </div>
          {/* Type Badge */}
          <div className="absolute top-2 left-2">
            <span
              className={cn(
                "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                typeBadge[type] || typeBadge.video
              )}
            >
              {type}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-3">
          <h3 className="text-sm font-medium text-white line-clamp-2 leading-snug">
            {title}
          </h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-[var(--gray-500)]">
            <span className="font-medium text-[var(--gray-400)]">
              {username}
            </span>
            <span>·</span>
            <span>{timeAgo(created_at)}</span>
            <span>·</span>
            <span className="capitalize">{provider}</span>
          </div>
          {tags && tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--gray-900)] px-2 py-0.5 text-[10px] text-[var(--gray-500)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}

export function StreamCardSkeleton() {
  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <div className="aspect-video bg-[var(--gray-900)] animate-pulse" />
      <div className="p-3 space-y-2">
        <div className="h-4 w-3/4 rounded bg-[var(--gray-900)] animate-pulse" />
        <div className="h-3 w-1/2 rounded bg-[var(--gray-900)] animate-pulse" />
      </div>
    </div>
  );
}
