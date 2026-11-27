"use client";

import * as React from "react";
import Link from "next/link";
import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { fmt } from "@/lib/data";
import { GIFT_PET_TYPES, giftPetLabel, type StoreGift } from "@/lib/store-gift";

export function GiftCatalog() {
  const [pet, setPet] = React.useState("");
  const [gifts, setGifts] = React.useState<StoreGift[]>([]);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading");

  const load = React.useCallback((petType: string) => {
    setStatus("loading");
    const params = petType ? `?pet=${encodeURIComponent(petType)}` : "";
    fetch(`/api/gifts${params}`, { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("load");
        return res.json();
      })
      .then((data) => {
        setGifts(Array.isArray(data) ? data : []);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  React.useEffect(() => {
    load(pet);
  }, [load, pet]);

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-8">
      <div className="mb-6 flex flex-col gap-2">
        <h1 className="text-[28px] font-extrabold text-primary">کادوی سه‌بعدی</h1>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          مجسمه‌ها و هدیه‌های چاپ‌شده برای سگ، گربه و حیوان‌های دیگر. یک مدل را انتخاب کنید.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterChip active={pet === ""} onClick={() => setPet("")}>همه</FilterChip>
        {GIFT_PET_TYPES.map((item) => (
          <FilterChip key={item.id} active={pet === item.id} onClick={() => setPet(item.id)}>
            {item.label}
          </FilterChip>
        ))}
      </div>

      {status === "loading" ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border bg-card">
              <div className="aspect-[4/3] animate-pulse bg-muted" />
              <div className="space-y-2 p-3.5">
                <div className="h-3 w-16 animate-pulse rounded bg-muted" />
                <div className="h-4 w-full animate-pulse rounded bg-muted" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {status === "error" ? (
        <div className="rounded-2xl border bg-card p-8">
          <p className="mb-4 text-sm text-muted-foreground">فهرست کادوها بارگذاری نشد. اتصال را بررسی کنید و دوباره تلاش کنید.</p>
          <Button type="button" onClick={() => load(pet)}>تلاش دوباره</Button>
        </div>
      ) : null}

      {status === "ready" && gifts.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border bg-card p-8">
          <Gift className="h-6 w-6 text-primary" />
          <p className="text-sm text-muted-foreground">
            {pet ? "برای این حیوان هنوز کادوی سه‌بعدی ثبت نشده است." : "هنوز کادوی سه‌بعدی ثبت نشده است."}
          </p>
          {pet ? <Button type="button" variant="outline" onClick={() => setPet("")}>نمایش همه کادوها</Button> : null}
        </div>
      ) : null}

      {status === "ready" && gifts.length > 0 ? (
        <div className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
          {gifts.map((gift) => (
            <Link
              key={gift.id}
              href={`/gifts/${gift.id}`}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-card transition-transform hover:-translate-y-1 hover:shadow-lg"
            >
              <ProductImage src={gift.images[0]} alt={gift.title} className="aspect-[4/3] w-full" iconClassName="h-8 w-8" />
              <div className="flex flex-1 flex-col gap-2 p-3.5">
                <div className="text-xs font-bold text-primary">{giftPetLabel(gift.petType)}</div>
                <h2 className="line-clamp-2 h-12 text-sm font-bold leading-6">{gift.title}</h2>
                <p className="line-clamp-2 h-10 text-[13px] leading-5 text-muted-foreground">{gift.description}</p>
                <div className="mt-auto text-[15px] font-extrabold text-primary">{fmt(gift.price)} تومان</div>
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-2 text-[13px] font-semibold ${
        active ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent"
      }`}
    >
      {children}
    </button>
  );
}
