"use client";

import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

interface StreamPlayerProps {
  url: string;
  provider: string;
}

export function StreamPlayer({ url, provider }: StreamPlayerProps) {
  return (
    <div className="relative aspect-video rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--gray-950)]">
      <ReactPlayer
        src={url}
        width="100%"
        height="100%"
        controls
        playing={false}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
    </div>
  );
}
