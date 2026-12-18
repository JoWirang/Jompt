"use client";
import type { CSSProperties } from "react";

// The Jompt cat with the same moves as the one on the home usage card (CSS in app/globals.css):
// it pops in, breathes, tilts its head and blinks, and it reacts to what is going on. It is drawn
// white for a black circle (the helper's button and the chat header).
//
// Layers: pop (appears) > mood (one move, or a loop) > idle (breathing and tilting) > the image with
// blinking eyelids over the two eye holes. The "key" on the mood layer replays a one-shot move.
export type CatMood = "idle" | "hop" | "cheer" | "oops" | "wave" | "happy" | "think" | "work" | "nudge";

const MOOD_CLASS: Record<CatMood, string> = {
  idle: "",
  hop: "cat-m-hop",
  cheer: "cat-m-cheer",
  oops: "cat-m-oops",
  wave: "cat-m-wave",
  happy: "cat-m-hop cat-squint",
  think: "cat-m-think",
  work: "cat-m-work",
  nudge: "cat-m-nudge",
};

// Four-point sparkles that fly out when the cat cheers (offsets for a 60 px cat; scaled to the size).
const SPARKS = [
  { x: -46, y: -22, size: 14, delay: 0, color: "#F5B301" },
  { x: 48, y: -26, size: 16, delay: 60, color: "#171717" },
  { x: -30, y: -48, size: 11, delay: 120, color: "#171717" },
  { x: 32, y: -52, size: 12, delay: 180, color: "#F5B301" },
  { x: 2, y: -58, size: 10, delay: 240, color: "#F5B301" },
];

export default function AnimatedCat({
  size,
  mood = "idle",
  pulse = 0,
  pop = false,
  blink = true,
  lift = 6,
  className = "",
}: {
  size: number;
  mood?: CatMood;
  pulse?: number; // change it to replay a one-shot move (hop, cheer, ...)
  pop?: boolean; // appear with a little pop
  blink?: boolean; // small avatars skip the eyelids
  lift?: number; // how far it may jump, in px
  className?: string;
}) {
  const style = { width: size, height: size, "--lift": `${lift}px` } as CSSProperties;
  return (
    <span className={`pointer-events-none relative inline-block ${className}`} style={style} aria-hidden="true">
      <span className={`block h-full w-full ${pop ? "cat-pop" : ""}`}>
        <span key={`${mood}-${pulse}`} className={`cat-m block h-full w-full ${MOOD_CLASS[mood]}`}>
          <span className="cat-idle relative block h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/jompt-cat-white.svg" alt="" width={size} height={size} className="h-full w-full" draggable={false} />
            {blink && (
              <svg viewBox="0 0 209 214" className="absolute inset-0 h-full w-full" focusable="false">
                <ellipse className="cat-eyelid" cx="58.6" cy="117.4" rx="14.5" ry="20" fill="#fff" />
                <ellipse className="cat-eyelid" cx="156.6" cy="109.6" rx="14.5" ry="19.5" fill="#fff" />
              </svg>
            )}
          </span>
        </span>
      </span>
      {mood === "cheer" &&
        SPARKS.map((s, i) => {
          const k = size / 60;
          const w = Math.max(8, s.size * Math.max(k, 0.7) * 1.15);
          return (
            <svg
              key={`${pulse}-${i}`}
              viewBox="0 0 24 24"
              className="cat-spark absolute left-1/2 top-1/2"
              style={{ "--sx": `${s.x * Math.max(k, 0.8) * 1.1}px`, "--sy": `${s.y * Math.max(k, 0.8) * 1.1}px`, width: w, height: w, marginLeft: -w / 2, marginTop: -w / 2, animationDelay: `${s.delay}ms` } as CSSProperties}
              focusable="false"
            >
              <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill={s.color} />
            </svg>
          );
        })}
    </span>
  );
}
