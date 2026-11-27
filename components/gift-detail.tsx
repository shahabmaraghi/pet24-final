"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/product-image";
import { useCart } from "@/lib/cart-store";
import { fmt } from "@/lib/data";
import { giftCartId, giftPetLabel, type StoreGift } from "@/lib/store-gift";

export function GiftDetail() {
  const params = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [gift, setGift] = React.useState<StoreGift | null>(null);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error" | "missing">("loading");
  const [photo, setPhoto] = React.useState(0);
  const [added, setAdded] = React.useState(false);

  const load = React.useCallback(() => {
    setStatus("loading");
    fetch(`/api/gifts/${params.id}`, { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 404) {
          setStatus("missing");
          return null;
        }
        if (!res.ok) throw new Error("load");
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        setGift(data);
        setPhoto(0);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [params.id]);

  React.useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="mx-auto max-w-[1100px] px-6 py-8">
      <Link href="/gifts" className="mb-5 inline-flex text-sm font-semibold text-muted-foreground hover:text-primary">
        بازگشت به کادوهای سه‌بعدی
      </Link>

      {status === "loading" ? <p className="text-sm text-muted-foreground">در حال بارگذاری کادو...</p> : null}

      {status === "error" ? (
        <div className="rounded-2xl border bg-card p-8">
          <p className="mb-4 text-sm text-muted-foreground">کادو بارگذاری نشد. دوباره تلاش کنید.</p>
          <Button type="button" onClick={load}>تلاش دوباره</Button>
        </div>
      ) : null}

      {status === "missing" ? (
        <div className="rounded-2xl border bg-card p-8">
          <p className="mb-4 text-sm text-muted-foreground">این کادو پیدا نشد یا دیگر نمایش داده نمی‌شود.</p>
          <Button asChild><Link href="/gifts">مشاهده کادوها</Link></Button>
        </div>
      ) : null}

      {status === "ready" && gift ? (
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
          <div>
            <div className="flex max-h-[70vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-muted">
              <ProductImage
                src={gift.images[photo]}
                alt={gift.title}
                fit="contain"
                className="max-h-[70vh] w-full"
                iconClassName="h-10 w-10"
              />
            </div>
            {gift.images.length > 1 ? (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {gift.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setPhoto(index)}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border ${photo === index ? "border-primary" : ""}`}
                  >
                    <ProductImage src={image} alt="" className="h-full w-full" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-xs font-bold text-primary">{giftPetLabel(gift.petType)}</div>
            <h1 className="text-[28px] font-extrabold leading-snug text-primary">{gift.title}</h1>
            <div className="text-[26px] font-extrabold">{fmt(gift.price)} تومان</div>
            <p className="whitespace-pre-wrap text-sm leading-8 text-muted-foreground">{gift.description}</p>
            <Button
              type="button"
              className="h-12 w-full text-[15px] font-bold sm:w-auto sm:px-8"
              onClick={() => {
                addToCart(giftCartId(gift.id), 1);
                setAdded(true);
              }}
            >
              افزودن به سبد
            </Button>
            {added ? (
              <p className="text-sm font-semibold text-primary">
                به سبد اضافه شد.{" "}
                <Link href="/cart" className="underline">مشاهده سبد</Link>
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
