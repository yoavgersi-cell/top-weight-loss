import { User } from "lucide-react";

// ───── Contributor avatar ─────
// A reusable avatar for contributor display. When a headshot `image` is set it
// shows the photo; otherwise it falls back to a neutral default avatar - a
// rounded-full circle with a generic person silhouette. Used on the contributor
// profile page and in the contributor directory, so a contributor without a
// photo (the common case at launch) still renders cleanly and professionally.

export function ContributorAvatar({
  image,
  name,
  size = 96,
  className = "",
}: {
  image?: string;
  /** Used for the photo's alt text; the default avatar is decorative. */
  name: string;
  size?: number;
  className?: string;
}) {
  const ring = "ring-1 ring-gray-200";
  if (image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={name}
        width={size}
        height={size}
        className={`rounded-full object-cover ${ring} ${className}`.trim()}
        loading="lazy"
        decoding="async"
      />
    );
  }
  return (
    <div
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 ${ring} ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      <User style={{ width: size * 0.55, height: size * 0.55 }} strokeWidth={1.75} />
    </div>
  );
}
