"use client";

import { useTypography, TypographyStyle } from "@/context/typography-context";
import { cn } from "@/lib/utils";

const styles: {
  id: TypographyStyle;
  name: string;
  sub: string;
  fontClass: string;
}[] = [
  {
    id: "obsidian",
    name: "Obsidian",
    sub: "Command",
    fontClass: "font-[family-name:var(--font-libre-caslon)]",
  },
  {
    id: "neon",
    name: "Neon",
    sub: "Axiom",
    fontClass: "font-[family-name:var(--font-instrument-serif)] italic",
  },
  {
    id: "phosphor",
    name: "Phosphor",
    sub: "Grid",
    fontClass: "font-[family-name:var(--font-bricolage)]",
  },
  {
    id: "silk",
    name: "Silk",
    sub: "Protocol",
    fontClass: "font-[family-name:var(--font-cormorant)] font-light",
  },
  {
    id: "aurora",
    name: "Aurora",
    sub: "Soft",
    fontClass: "font-[family-name:var(--font-poppins)] font-semibold",
  },
  {
    id: "carbon",
    name: "Carbon",
    sub: "Edge",
    fontClass: "font-[family-name:var(--font-inter)] font-bold",
  },
  {
    id: "prism",
    name: "Prism",
    sub: "Play",
    fontClass: "font-[family-name:var(--font-space-grotesk)] font-bold",
  },
  {
    id: "meridian",
    name: "Meridian",
    sub: "Swiss",
    fontClass: "font-[family-name:var(--font-satoshi)] font-black",
  },
];

export function TypographySwitcher() {
  const { style: activeStyle, setStyle } = useTypography();

  return (
    <div className="flex items-center gap-1 flex-wrap justify-center">
      {styles.map((s) => (
        <button
          key={s.id}
          onClick={() => setStyle(s.id)}
          className={cn(
            "group relative px-2.5 py-1.5 rounded-md text-xs transition-all duration-200",
            "border border-transparent",
            activeStyle === s.id
              ? "bg-primary text-primary-foreground border-primary/50"
              : "hover:bg-secondary text-muted-foreground hover:text-foreground"
          )}
        >
          <span className={cn("block leading-tight", s.fontClass)}>
            {s.name}
          </span>
          <span
            className={cn(
              "block text-[0.55rem] leading-tight opacity-60 font-[family-name:var(--font-ibm-plex-mono)] tracking-wider uppercase",
              activeStyle === s.id ? "opacity-80" : ""
            )}
          >
            {s.sub}
          </span>
        </button>
      ))}
    </div>
  );
}
