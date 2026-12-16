"use client";

import { useState } from "react";
import { Play } from "lucide-react";

// Lite/facade YouTube player: renders YouTube's own thumbnail with a play
// button and swaps in the real iframe only after a click, so the page carries
// none of YouTube's iframe weight (Core Web Vitals) until the visitor opts in.
// The parent supplies a fixed 16:9 aspect-ratio box; this element fills it
// absolutely, so loading the iframe causes zero layout shift (CLS).
//
// maxresdefault is tried first and falls back to hqdefault, which every public
// video has. The iframe uses youtube-nocookie.com and only sets autoplay after
// the explicit click (never on page load).
export function YoutubeFacadePlayer({
  videoId,
  title,
}: {
  videoId: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const hq = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const [thumb, setThumb] = useState(
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
  );

  if (playing) {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className="group absolute inset-0 block h-full w-full cursor-pointer text-left"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={() => {
          if (thumb !== hq) setThumb(hq);
        }}
        className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/25" />
      <span className="absolute left-1/2 top-1/2 flex h-[52px] w-[74px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] bg-[#FF0000] shadow-lg transition-transform group-hover:scale-105">
        <Play className="h-6 w-6 translate-x-[1px] fill-white text-white" strokeWidth={0} />
      </span>
      <span className="absolute bottom-3 left-4 right-4 text-[13px] font-semibold text-white/95">
        {title}
      </span>
    </button>
  );
}
