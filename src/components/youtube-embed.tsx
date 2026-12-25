import { YoutubeFacadePlayer } from "./youtube-embed-player";

// lucide-react dropped brand icons, so the YouTube mark is drawn inline: the
// rounded-rect + play-triangle logo, in YouTube red.
function YoutubeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden="true">
      <rect x="0" y="0" width="28" height="20" rx="4.5" fill="#FF0000" />
      <path d="M11.2 5.8v8.4L18.8 10l-7.6-4.2z" fill="#FFFFFF" />
    </svg>
  );
}

export interface YoutubeEmbedProps {
  // The YouTube video ID (deterministic; no fetch needed).
  videoId: string;
  // The operator's own channel title for the video, used as the player label,
  // the section heading and the VideoObject `name`.
  title: string;
  // A short, factual one-liner derived from the page it sits on. Used as the
  // framing copy and the VideoObject `description`. Optional.
  description?: string;
  // Verified ISO 8601 upload date for the video (e.g. "2026-11-11"). Google
  // treats VideoObject.uploadDate as REQUIRED, so the JSON-LD is emitted ONLY
  // when this is a non-empty string. We never fabricate it (house rule §1):
  // when it is absent, no schema is emitted at all (the facade player still
  // renders) rather than emitting an invalid VideoObject.
  uploadDate?: string;
  className?: string;
}

// VideoObject JSON-LD built only from fields we can verify without fabrication:
// name (operator's title), embedUrl, thumbnailUrl, (optional) description and
// uploadDate. Google treats uploadDate as a required field, so a VideoObject
// without it is invalid and not eligible for rich results. We never fabricate
// the date (house rule §1: no fabricated dates or numbers); instead the caller
// (YoutubeEmbed) emits this schema ONLY when a verified uploadDate is present,
// and emits no schema at all otherwise. duration and view counts remain
// omitted (we cannot read them without the YouTube API) - they are optional.
export function videoObjectSchema({
  videoId,
  title,
  description,
  uploadDate,
}: {
  videoId: string;
  title: string;
  description?: string;
  uploadDate?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: title,
    ...(description ? { description } : {}),
    ...(uploadDate ? { uploadDate } : {}),
    thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`],
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
  };
}

// Reusable, performance-friendly YouTube section. Server component: emits the
// section chrome and renders the client facade player inside a fixed 16:9 box
// so there is zero layout shift. The VideoObject JSON-LD is emitted ONLY when a
// verified `uploadDate` is supplied (Google requires uploadDate; we never
// fabricate it, so without it we emit no schema rather than an invalid one).
// Place where a page sets a videoId; renders nothing when no videoId is
// supplied by the caller (callers guard with `{videoId && <YoutubeEmbed .../>}`).
export function YoutubeEmbed({
  videoId,
  title,
  description,
  uploadDate,
  className,
}: YoutubeEmbedProps) {
  return (
    <section
      className={`rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 ${className ?? ""}`}
    >
      {uploadDate && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              videoObjectSchema({ videoId, title, description, uploadDate })
            ),
          }}
        />
      )}
      <div className="mb-3 flex items-center gap-2.5">
        <YoutubeMark className="h-5 w-7 shrink-0" />
        <h2 className="text-[18px] font-bold text-[#191919] sm:text-[20px]">
          Watch: {title}
        </h2>
      </div>
      {description && (
        <p className="mb-4 text-[15px] leading-relaxed text-gray-600 sm:text-[14.5px]">
          {description}
        </p>
      )}
      {/* Fixed 16:9 box. The facade fills it absolutely, so swapping in the
          iframe on click shifts nothing (CLS = 0). */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#101418]">
        <YoutubeFacadePlayer videoId={videoId} title={title} />
      </div>
      <p className="mt-3 text-[11.5px] leading-relaxed text-gray-400">
        Video from our YouTube channel. YouTube is a trademark of Google LLC.
      </p>
    </section>
  );
}
