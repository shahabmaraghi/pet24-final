"use client";

/** Page-specific decorative SVG for heroes — positioned for desktop visibility. */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";

export type PageHeroDecorTone = "blog" | "vets" | "rehoming" | "pets";

type ToneConfig = {
  ink: string;
  glowA: string;
  glowB: string;
};

const TONES: Record<PageHeroDecorTone, ToneConfig> = {
  blog: {
    ink: "#a8e6bb",
    glowA: "bg-[#3f8f6a]/30",
    glowB: "bg-[#0a1a12]/40",
  },
  vets: {
    ink: "#9fe0c0",
    glowA: "bg-[#7dcea0]/28",
    glowB: "bg-[#0a1a12]/35",
  },
  rehoming: {
    ink: "#f3d2b3",
    glowA: "bg-[#e7a15a]/35",
    glowB: "bg-[#f3d2b3]/15",
  },
  pets: {
    ink: "#f0d7b4",
    glowA: "bg-[#c17d2f]/30",
    glowB: "bg-[#2f7d4f]/28",
  },
};

function IconFrame({
  className,
  children,
  viewBox = "0 0 96 96",
  style,
}: {
  className?: string;
  children: ReactNode;
  viewBox?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={`hero-float ${className ?? ""}`} style={style} aria-hidden="true">
      <svg className="h-full w-full" viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg">
        {children}
      </svg>
    </span>
  );
}

function BlogIcons({ color }: { color: string }) {
  const ink = { color } as CSSProperties;
  return (
    <>
      <IconFrame
        className="absolute start-[3%] top-[10%] h-16 w-16 opacity-30 sm:h-20 sm:w-20 lg:start-[5%] lg:top-[12%] lg:h-28 lg:w-28 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 120 100"
      >
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
          <path d="M8 22c24-12 44-12 52 0v62c-18-10-36-10-52 0V22z" />
          <path d="M60 22c24-12 44-12 52 0v62c-18-10-36-10-52 0V22z" />
          <path d="M60 22v62" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute end-[3%] top-[8%] h-14 w-10 opacity-30 sm:h-16 sm:w-12 lg:end-[6%] lg:top-[10%] lg:h-24 lg:w-16 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 56 96"
      >
        <path d="M8 6h40v84L28 72 8 90V6z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </IconFrame>
      <IconFrame
        className="absolute bottom-[12%] start-[4%] h-14 w-12 opacity-[0.3] sm:h-16 sm:w-14 lg:bottom-[14%] lg:start-[8%] lg:h-20 lg:w-16 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 72 96"
      >
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 10h28l16 16v60a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z" />
          <path d="M44 10v16h16" />
          <path d="M22 46h28M22 58h28M22 70h18" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[10%] end-[4%] h-14 w-14 opacity-[0.3] sm:h-16 sm:w-16 lg:bottom-[12%] lg:end-[7%] lg:h-20 lg:w-20 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 96 96"
      >
        <g stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M62 14l20 20-42 42-22 6 6-22z" />
          <path d="M56 20l20 20" />
          <path d="M22 74l8 4" />
        </g>
      </IconFrame>
    </>
  );
}

function VetsIcons({ color }: { color: string }) {
  const ink = { color } as CSSProperties;
  return (
    <>
      <IconFrame
        className="absolute start-[3%] top-[10%] h-14 w-14 opacity-30 sm:h-16 sm:w-16 lg:start-[5%] lg:top-[12%] lg:h-24 lg:w-24 lg:opacity-[0.36]"
        style={ink}
      >
        <g stroke="currentColor" strokeWidth="3.2">
          <rect x="36" y="8" width="24" height="80" rx="6" />
          <rect x="8" y="36" width="80" height="24" rx="6" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute end-[2%] top-[8%] h-16 w-16 opacity-30 sm:h-20 sm:w-20 lg:end-[5%] lg:top-[10%] lg:h-28 lg:w-28 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 130 120"
      >
        <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
          <path d="M28 24v40c0 24 20 44 44 44s44-20 44-44V52" />
          <circle cx="28" cy="20" r="12" />
          <circle cx="116" cy="52" r="16" />
          <circle cx="116" cy="52" r="6" fill="currentColor" stroke="none" opacity="0.55" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[14%] start-1/2 h-9 w-[min(72%,440px)] -translate-x-1/2 opacity-[0.3] sm:h-11 lg:bottom-[16%] lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 320 48"
      >
        <path
          d="M4 28h70l22-22 26 40 22-28 20 10h140"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </IconFrame>
      <IconFrame
        className="absolute bottom-[10%] start-[3%] h-12 w-10 opacity-[0.26] sm:h-14 sm:w-12 lg:bottom-[12%] lg:start-[6%] lg:opacity-[0.32]"
        style={ink}
        viewBox="0 0 64 88"
      >
        <g stroke="currentColor" strokeWidth="2.8">
          <rect x="8" y="18" width="48" height="62" rx="6" />
          <rect x="20" y="8" width="24" height="16" rx="4" />
          <path d="M18 40h28M18 52h20M18 64h24" strokeLinecap="round" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[12%] end-[4%] h-9 w-14 opacity-[0.26] sm:h-11 sm:w-16 lg:bottom-[14%] lg:end-[7%] lg:opacity-[0.32]"
        style={ink}
        viewBox="0 0 80 40"
      >
        <g stroke="currentColor" strokeWidth="2.8" transform="rotate(-20 40 20)">
          <rect x="8" y="10" width="64" height="20" rx="10" />
          <path d="M40 10v20" />
        </g>
      </IconFrame>
    </>
  );
}

function RehomingIcons({ color }: { color: string }) {
  const ink = { color } as CSSProperties;
  return (
    <>
      <IconFrame
        className="absolute start-[3%] top-[8%] h-16 w-16 opacity-30 sm:h-20 sm:w-20 lg:start-[5%] lg:top-[10%] lg:h-28 lg:w-28 lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 100 100"
      >
        <g stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
          <path d="M10 52L50 14l40 38" />
          <path d="M22 46v42h56V46" />
          <rect x="40" y="60" width="20" height="28" rx="2" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute end-[3%] top-[8%] h-14 w-14 opacity-30 sm:h-16 sm:w-16 lg:end-[6%] lg:top-[10%] lg:h-24 lg:w-24 lg:opacity-[0.36]"
        style={ink}
      >
        <path
          d="M48 82c-36-28-36-54-18-66 12-8 26-2 34 12 8-14 22-20 34-12 18 12 18 38-18 66-8 6-16 6-32 0z"
          stroke="currentColor"
          strokeWidth="3.2"
          transform="translate(-16 -8) scale(0.95)"
        />
      </IconFrame>
      <IconFrame
        className="absolute bottom-[10%] start-[3%] h-14 w-14 opacity-[0.28] sm:h-16 sm:w-16 lg:bottom-[12%] lg:start-[6%] lg:h-20 lg:w-20 lg:opacity-[0.34]"
        style={ink}
      >
        <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="2.8" />
        <g fill="currentColor" transform="translate(20 16) scale(0.55)">
          <ellipse cx="42" cy="58" rx="26" ry="22" />
          <circle cx="18" cy="28" r="10" />
          <circle cx="38" cy="18" r="11" />
          <circle cx="60" cy="20" r="10" />
          <circle cx="74" cy="36" r="9" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[12%] end-[4%] h-11 w-11 opacity-[0.28] sm:h-12 sm:w-12 lg:bottom-[14%] lg:end-[7%] lg:h-14 lg:w-14 lg:opacity-[0.34]"
        style={ink}
      >
        <path
          d="M48 78c-30-24-30-46-14-56 10-7 22-2 28 10 6-12 18-17 28-10 16 10 16 32-14 56-8 6-16 6-28 0z"
          fill="currentColor"
          opacity="0.9"
          transform="translate(-12 -10) scale(0.9)"
        />
      </IconFrame>
      <IconFrame
        className="absolute bottom-[20%] start-1/2 h-7 w-[min(58%,380px)] -translate-x-1/2 opacity-[0.24] lg:bottom-[22%] lg:opacity-[0.3]"
        style={ink}
        viewBox="0 0 280 32"
      >
        <path d="M8 20c70-24 140-24 264 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="7 9" />
      </IconFrame>
    </>
  );
}

function PetsIcons({ color }: { color: string }) {
  const ink = { color } as CSSProperties;
  return (
    <>
      <IconFrame
        className="absolute start-[3%] top-[8%] h-16 w-16 opacity-[0.3] sm:h-20 sm:w-20 lg:start-[5%] lg:top-[10%] lg:h-28 lg:w-28 lg:opacity-[0.36]"
        style={ink}
      >
        <g fill="currentColor" transform="translate(8 4) scale(0.85)">
          <ellipse cx="42" cy="58" rx="28" ry="24" />
          <circle cx="18" cy="28" r="11" />
          <circle cx="38" cy="18" r="12" />
          <circle cx="60" cy="20" r="11" />
          <circle cx="74" cy="36" r="10" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute end-[3%] top-[8%] h-14 w-14 opacity-30 sm:h-16 sm:w-16 lg:end-[5%] lg:top-[10%] lg:h-24 lg:w-24 lg:opacity-[0.36]"
        style={ink}
      >
        <g stroke="currentColor" strokeWidth="3" fill="none" transform="translate(6 2) scale(0.85)">
          <ellipse cx="42" cy="58" rx="26" ry="22" />
          <circle cx="18" cy="28" r="10" />
          <circle cx="38" cy="18" r="11" />
          <circle cx="60" cy="20" r="10" />
          <circle cx="74" cy="36" r="9" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[10%] start-[3%] h-10 w-16 opacity-[0.3] sm:h-12 sm:w-20 lg:bottom-[12%] lg:start-[6%] lg:opacity-[0.36]"
        style={ink}
        viewBox="0 0 100 48"
      >
        <g stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" transform="rotate(-12 50 24)">
          <circle cx="14" cy="14" r="10" />
          <circle cx="14" cy="34" r="10" />
          <circle cx="86" cy="14" r="10" />
          <circle cx="86" cy="34" r="10" />
          <rect x="18" y="18" width="64" height="12" rx="5" />
        </g>
      </IconFrame>
      <IconFrame
        className="absolute bottom-[10%] end-[3%] h-14 w-14 opacity-[0.3] sm:h-16 sm:w-16 lg:bottom-[12%] lg:end-[6%] lg:h-20 lg:w-20 lg:opacity-[0.36]"
        style={ink}
      >
        <g stroke="currentColor" strokeWidth="2.8">
          <ellipse cx="48" cy="32" rx="36" ry="16" />
          <path d="M48 48v12" strokeLinecap="round" />
          <path d="M48 60l-14 22h28L48 60z" />
        </g>
      </IconFrame>
    </>
  );
}

function ToneIcons({ tone, color }: { tone: PageHeroDecorTone; color: string }) {
  switch (tone) {
    case "blog":
      return <BlogIcons color={color} />;
    case "vets":
      return <VetsIcons color={color} />;
    case "rehoming":
      return <RehomingIcons color={color} />;
    case "pets":
      return <PetsIcons color={color} />;
  }
}

export function PageHeroDecor({ tone }: { tone: PageHeroDecorTone }) {
  const t = TONES[tone];
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll<HTMLElement>(".hero-float");
    const tweens = Array.from(nodes).map((el, index) =>
      gsap.to(el, {
        y: index % 2 === 0 ? -16 : 16,
        x: index % 2 === 0 ? 10 : -10,
        rotation: index % 2 === 0 ? 8 : -8,
        duration: 1.8 + (index % 3) * 0.25,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: index * 0.15,
        overwrite: "auto",
      }),
    );

    return () => {
      tweens.forEach((tween) => tween.kill());
    };
  }, [tone]);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute -start-20 -top-24 h-64 w-64 rounded-full blur-3xl sm:h-72 sm:w-72 ${t.glowA}`} />
      <div className={`absolute -bottom-28 -end-16 h-72 w-72 rounded-full blur-3xl sm:h-80 sm:w-80 ${t.glowB}`} />
      <div
        className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_center,currentColor_1.15px,transparent_1.25px)] [background-size:28px_28px]"
        style={{ color: t.ink }}
      />
      <ToneIcons tone={tone} color={t.ink} />
    </div>
  );
}
