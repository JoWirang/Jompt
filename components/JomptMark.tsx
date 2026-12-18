import Image from "next/image";

// Jompt cat wordmark. Black on light backgrounds; pass `white` for dark backgrounds.
// Source artwork lives in public/brand (SVG, transparent background).
export default function JomptMark({
  height = 28,
  white = false,
  priority = false,
  className = "",
}: {
  height?: number;
  white?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const width = Math.round((height * 982) / 270);
  return (
    <Image
      src={white ? "/brand/jompt-logo-white.svg" : "/brand/jompt-logo.svg"}
      alt="Jompt"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
