"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const types = [
  { value: "all", label: "All" },
  { value: "video", label: "Video" },
  { value: "podcast", label: "Podcast" },
  { value: "music", label: "Music" },
  { value: "live", label: "Live" },
];

export function ExploreFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeType = searchParams.get("type") || "all";
  const [search, setSearch] = useState(searchParams.get("q") || "");

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/explore?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      {/* Type Tabs */}
      <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--card)] p-1">
        {types.map((type) => (
          <button
            key={type.value}
            onClick={() => updateParams("type", type.value)}
            className={cn(
              "rounded-md px-3 py-1 text-xs font-medium transition-colors",
              activeType === type.value
                ? "bg-white text-black"
                : "text-[var(--gray-500)] hover:text-white"
            )}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative flex-1 w-full sm:max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--gray-500)]" />
        <input
          type="text"
          placeholder="Search streams..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") updateParams("q", search);
          }}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pl-9 pr-4 py-1.5 text-sm text-white placeholder:text-[var(--gray-600)] focus:border-[var(--accent)] focus:outline-none transition-colors"
        />
      </div>
    </div>
  );
}
