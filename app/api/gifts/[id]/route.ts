import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Gift from "@/lib/models/Gift";
import { requireAdmin, getSession } from "@/lib/api-helpers";
import { isGiftPetType, serializeGift } from "@/lib/store-gift";

function parsePrice(value: unknown) {
  const digits = String(value ?? "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[^\d]/g, "");
  return digits ? Number(digits) : Number.NaN;
}

function cleanImages(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map(String).map((item) => item.trim()).filter(Boolean).slice(0, 8);
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    await dbConnect();
    const gift = await Gift.findById(id);
    if (!gift) return NextResponse.json({ error: "این کادو پیدا نشد." }, { status: 404 });
    if (gift.active === false) {
      const session = await getSession();
      if (session?.user?.role !== "admin") {
        return NextResponse.json({ error: "این کادو پیدا نشد." }, { status: 404 });
      }
    }
    return NextResponse.json(serializeGift(gift));
  } catch (err) {
    console.error("GET /api/gifts/[id] failed", err);
    return NextResponse.json({ error: "کادو بارگذاری نشد." }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  try {
    const body = await req.json().catch(() => ({}));
    const title = String(body.title || "").trim();
    const description = String(body.description || "").trim();
    const price = parsePrice(body.price);
    const petType = String(body.petType || "");
    const images = cleanImages(body.images);
    if (title.length < 2) return NextResponse.json({ error: "نام کادو را وارد کنید." }, { status: 400 });
    if (!isGiftPetType(petType)) return NextResponse.json({ error: "حیوان را انتخاب کنید." }, { status: 400 });
    if (!Number.isFinite(price) || price <= 0) return NextResponse.json({ error: "قیمت باید بیشتر از صفر باشد." }, { status: 400 });
    if (description.length < 10) return NextResponse.json({ error: "توضیح را حداقل در یک جمله بنویسید." }, { status: 400 });
    if (images.length === 0) return NextResponse.json({ error: "حداقل یک تصویر لازم است." }, { status: 400 });
    await dbConnect();
    const gift = await Gift.findByIdAndUpdate(
      id,
      { title, description, price: Math.round(price), petType, images, active: body.active !== false },
      { new: true }
    );
    if (!gift) return NextResponse.json({ error: "این کادو پیدا نشد." }, { status: 404 });
    return NextResponse.json(serializeGift(gift));
  } catch (err) {
    console.error("PATCH /api/gifts/[id] failed", err);
    return NextResponse.json({ error: "ذخیره کادو انجام نشد. دوباره تلاش کنید." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  try {
    await dbConnect();
    const gift = await Gift.findByIdAndDelete(id);
    if (!gift) return NextResponse.json({ error: "این کادو پیدا نشد." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/gifts/[id] failed", err);
    return NextResponse.json({ error: "حذف کادو انجام نشد." }, { status: 500 });
  }
}
