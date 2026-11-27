"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProductImage } from "@/components/product-image";
import { fmt } from "@/lib/data";
import { GIFT_PET_TYPES, giftPetLabel, type GiftPetType, type StoreGift } from "@/lib/store-gift";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  petType: "dog" as GiftPetType,
  images: [] as string[],
  active: true,
};

export function AdminGifts() {
  const [gifts, setGifts] = React.useState<StoreGift[]>([]);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading");
  const [form, setForm] = React.useState(emptyForm);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState("");
  const [error, setError] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  const load = React.useCallback(() => {
    setStatus("loading");
    fetch("/api/gifts?all=true", { cache: "no-store" })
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
    load();
  }, [load]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  }

  async function uploadImages(files: FileList | null) {
    if (!files?.length) return;
    setUploading(true);
    setError("");
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const body = new FormData();
        body.set("file", file);
        body.set("folder", "gifts");
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "آپلود تصویر انجام نشد.");
        urls.push(String(data.url || ""));
      }
      setForm((current) => ({ ...current, images: [...current.images, ...urls.filter(Boolean)].slice(0, 8) }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "آپلود تصویر انجام نشد.");
    } finally {
      setUploading(false);
    }
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = {
        title: form.title,
        description: form.description,
        price: Number(form.price),
        petType: form.petType,
        images: form.images,
        active: form.active,
      };
      const res = await fetch(editingId ? `/api/gifts/${editingId}` : "/api/gifts", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "ذخیره کادو انجام نشد.");
      setMessage(editingId ? "تغییرها ذخیره شد." : "کادو ساخته شد و در فروشگاه دیده می‌شود.");
      resetForm();
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "ذخیره کادو انجام نشد.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(gift: StoreGift) {
    if (!window.confirm(`«${gift.title}» حذف شود؟`)) return;
    setError("");
    const res = await fetch(`/api/gifts/${gift.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "حذف کادو انجام نشد.");
      return;
    }
    if (editingId === gift.id) resetForm();
    load();
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <div>
        <h1 className="text-[26px] font-extrabold text-primary">کادوی سه‌بعدی</h1>
        <p className="mt-1 text-sm text-muted-foreground">یک کادو با تصویر، توضیح، قیمت و نوع حیوان بسازید.</p>
      </div>

      <form onSubmit={save} className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
        <h2 className="text-base font-extrabold text-primary">{editingId ? "ویرایش کادو" : "کادوی جدید"}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="gift-title">نام کادو</Label>
            <Input id="gift-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="مثلاً مجسمه سگ نشسته" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="gift-pet">حیوان</Label>
            <select
              id="gift-pet"
              value={form.petType}
              onChange={(e) => setForm({ ...form, petType: e.target.value as GiftPetType })}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              {GIFT_PET_TYPES.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex max-w-xs flex-col gap-1.5">
          <Label htmlFor="gift-price">قیمت (تومان)</Label>
          <Input id="gift-price" inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="۲۵۰۰۰۰" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="gift-desc">توضیح</Label>
          <Textarea id="gift-desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="اندازه، جنس چاپ و مناسب چه حیوانی است." />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="gift-images">تصاویر</Label>
          <Input id="gift-images" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple disabled={uploading} onChange={(e) => uploadImages(e.target.files)} />
          {uploading ? <p className="text-xs text-muted-foreground">در حال آپلود تصویر...</p> : null}
          {form.images.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {form.images.map((image) => (
                <div key={image} className="relative">
                  <ProductImage src={image} alt="" className="h-16 w-16 rounded-xl" />
                  <button
                    type="button"
                    className="absolute -left-1 -top-1 rounded-full bg-destructive px-1.5 text-[11px] text-white"
                    onClick={() => setForm({ ...form, images: form.images.filter((item) => item !== image) })}
                  >
                    حذف
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} />
          در فروشگاه نمایش داده شود
        </label>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        {message ? <p className="text-sm font-semibold text-primary">{message}</p> : null}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={saving || uploading} className="font-bold">
            {saving ? "در حال ذخیره..." : editingId ? "ذخیره تغییرات" : "ساخت کادو"}
          </Button>
          {editingId ? (
            <Button type="button" variant="outline" onClick={resetForm}>انصراف</Button>
          ) : null}
        </div>
      </form>

      <section className="flex flex-col gap-3">
        <h2 className="text-base font-extrabold text-primary">کادوهای ثبت‌شده</h2>
        {status === "loading" ? <p className="text-sm text-muted-foreground">در حال بارگذاری...</p> : null}
        {status === "error" ? (
          <div>
            <p className="mb-3 text-sm text-destructive">فهرست بارگذاری نشد.</p>
            <Button type="button" variant="outline" onClick={load}>تلاش دوباره</Button>
          </div>
        ) : null}
        {status === "ready" && gifts.length === 0 ? <p className="text-sm text-muted-foreground">هنوز کادویی نساخته‌اید.</p> : null}
        <div className="grid gap-3">
          {gifts.map((gift) => (
            <div key={gift.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-3 sm:flex-row sm:items-center">
              <ProductImage src={gift.images[0]} alt="" className="h-16 w-full rounded-xl sm:w-16" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold">{gift.title}</div>
                <div className="text-[13px] text-muted-foreground">
                  {giftPetLabel(gift.petType)} · {fmt(gift.price)} تومان · {gift.active ? "فعال" : "مخفی"}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingId(gift.id);
                    setForm({
                      title: gift.title,
                      description: gift.description,
                      price: String(gift.price),
                      petType: gift.petType,
                      images: gift.images,
                      active: gift.active,
                    });
                    setMessage("");
                    setError("");
                  }}
                >
                  ویرایش
                </Button>
                <Button type="button" variant="outline" size="sm" className="text-destructive" onClick={() => remove(gift)}>
                  حذف
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
