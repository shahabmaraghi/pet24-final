"use client";
import * as React from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, ImageIcon } from "lucide-react";
import type { StoreSlide } from "@/lib/store-slide";

const HERO_PHOTOS: Record<string, string> = {
  dog: "/slides/hero-dog.jpg?v=full",
  cat: "/slides/hero-cat.jpg?v=wide",
  fish: "/slides/hero-fish.jpg?v=wide",
  birds: "/slides/hero-birds.jpg?v=wide",
};

function photoFor(slide: { title?: string; catId?: string; image?: string }) {
  const title = slide.title || "";
  if (title.includes("گربه")) return HERO_PHOTOS.cat;
  if (title.includes("آکواریوم") || title.includes("ماهی")) return HERO_PHOTOS.fish;
  if (title.includes("پرند") || title.includes("قناری") || title.includes("مرغ عشق")) return HERO_PHOTOS.birds;
  if (title.includes("سگ")) return HERO_PHOTOS.dog;
  if (slide.image) return slide.image;
  return HERO_PHOTOS[slide.catId || ""] || HERO_PHOTOS.dog;
}

function withPhoto(slide: StoreSlide): StoreSlide {
  return { ...slide, image: photoFor(slide) };
}

function slideWash(from?: string, to?: string) {
  const start = from || "#f0ece1";
  const end = to || start;
  return [
    `linear-gradient(to top, color-mix(in srgb, ${end} 88%, transparent) 0%, transparent 30%)`,
    `linear-gradient(to left, ${start} 0%, color-mix(in srgb, ${start} 92%, transparent) 28%, color-mix(in srgb, ${end} 42%, transparent) 55%, transparent 100%)`,
  ].join(", ");
}

export const INTRO_SLIDE: StoreSlide = {
  id: "intro",
  catId: "dog",
  tag: "فروشگاه کامل لوازم حیوانات خانگی",
  title: "هر چیزی که دوست کوچولوی شما نیاز دارد",
  subtitle: "از غذا و اسباب‌بازی گرفته تا دارو، قفس و حتی خرید حیوان خانگی؛ Pet24 با ضمانت اصالت کالا و ارسال سریع در کنار شماست.",
  from: "#f0ece1",
  to: "#e9f1ea",
  image: HERO_PHOTOS.dog,
  order: -1,
};

function withIntro(items: StoreSlide[]) {
  return [INTRO_SLIDE, ...items.filter((slide) => slide.id !== "intro").map(withPhoto)];
}

function mapApiSlide(item: {
  _id?: string;
  id?: string;
  catId?: string;
  tag?: string;
  title: string;
  subtitle?: string;
  from?: string;
  to?: string;
  image?: string;
}): StoreSlide {
  return {
    id: String(item.id || item._id),
    catId: String(item.catId || "dog"),
    tag: String(item.tag || "ویژه"),
    title: String(item.title),
    subtitle: String(item.subtitle || ""),
    from: String(item.from || "#f0ece1"),
    to: String(item.to || item.from || "#e9f1ea"),
    image: photoFor({ title: item.title, catId: item.catId, image: item.image ? String(item.image) : "" }),
    order: 0,
  };
}

export function HeroSlider({ initialSlides = [] }: { initialSlides?: StoreSlide[] }) {
  const [slides, setSlides] = React.useState<StoreSlide[]>(() => withIntro(initialSlides));
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    fetch("/api/slider", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((items) => {
        if (!Array.isArray(items) || items.length === 0) return;
        setSlides(withIntro(items.map(mapApiSlide)));
        setIndex(0);
      })
      .catch(() => {});
  }, []);

  React.useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => {
      if (!paused) setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-500 ease-out" style={{ direction: "ltr", transform: `translateX(-${index * 100}%)` }}>
        {slides.map((sl) => (
          <div
            key={sl.id}
            dir="rtl"
            className="relative h-[300px] w-full shrink-0 overflow-hidden sm:h-[360px] lg:h-[440px]"
            style={{ background: `linear-gradient(135deg, ${sl.from || "#f0ece1"}, ${sl.to || sl.from || "#e9f1ea"})` }}
          >
            {sl.image ? (
              <img src={sl.image} alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
            ) : (
              <div className="flex h-[320px] items-center justify-center text-primary/50">
                <ImageIcon className="h-14 w-14" strokeWidth={1.4} />
              </div>
            )}
            <div className="absolute inset-0" style={{ background: slideWash(sl.from, sl.to) }} />
            <div className="absolute inset-0 z-10 mx-auto flex w-full max-w-[1280px] items-center px-6 sm:px-10 lg:px-16">
              <div className="max-w-xl text-right">
                <span className="mb-3 inline-block rounded-full bg-primary px-3.5 py-1.5 text-[13px] font-bold text-primary-foreground">
                  {sl.tag}
                </span>
                <h2 className="mb-3 text-[24px] font-extrabold leading-snug text-primary sm:text-[34px] dark:text-black">
                  {sl.title}
                </h2>
                <p className="mb-5 text-[15px] leading-relaxed text-muted-foreground sm:text-base dark:text-black">
                  {sl.subtitle}
                </p>
                <Link
                  href={`/category/${sl.catId}`}
                  className="inline-block rounded-2xl bg-primary px-8 py-3.5 text-[15px] font-bold text-primary-foreground shadow-lg hover:bg-primary/90"
                >
                  مشاهده محصولات
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="اسلاید قبلی"
            onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
            className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#16342c] shadow-md hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="اسلاید بعدی"
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/90 text-[#16342c] shadow-md hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {slides.map((sl, i) => (
              <span
                key={sl.id}
                onClick={() => setIndex(i)}
                className="h-2 cursor-pointer rounded-full transition-all"
                style={{
                  width: i === index ? 22 : 8,
                  background: i === index ? "var(--primary)" : "color-mix(in oklab, var(--primary) 35%, white)",
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
