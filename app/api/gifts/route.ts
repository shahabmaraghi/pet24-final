import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import Gift from "@/lib/models/Gift";
import { requireAdmin } from "@/lib/api-helpers";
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

function readGift(body: Record<string, unknown>) {
  const title = String(body.title || "").trim();
  const description = String(body.description || "").trim();
  const price = parsePrice(body.price);
  const petType = String(body.petType || "");
  const images = cleanImages(body.images);
  if (title.length < 2) return { error: "نام کادو را وارد کنید." };
  if (!isGiftPetType(petType)) return { error: "حیوان را انتخاب کنید." };
  if (!Number.isFinite(price) || price <= 0) return { error: "قیمت باید بیشتر از صفر باشد." };
  if (description.length < 10) return { error: "توضیح را حداقل در یک جمله بنویسید." };
  if (images.length === 0) return { error: "حداقل یک تصویر لازم است." };
  return {
    value: {
      title,
      description,
      price: Math.round(price),
      petType,
      images,
      active: body.active !== false,
    },
  };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const petType = searchParams.get("pet") || "";
  const includeInactive = searchParams.get("all") === "true";
  if (includeInactive) {
    const { error } = await requireAdmin();
    if (error) return error;
  }
  try {
    await dbConnect();
    const filter: Record<string, unknown> = {};
    if (!includeInactive) filter.active = { $ne: false };
    if (petType && isGiftPetType(petType)) filter.petType = petType;
    const items = await Gift.find(filter).sort({ createdAt: -1 });
    return NextResponse.json(items.map(serializeGift));
  } catch (err) {
    console.error("GET /api/gifts failed", err);
    return NextResponse.json({ error: "فهرست کادوها بارگذاری نشد." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { error } = await requireAdmin();
  if (error) return error;
  try {
    const body = await req.json().catch(() => ({}));
    const parsed = readGift(body);
    if (parsed.error || !parsed.value) return NextResponse.json({ error: parsed.error }, { status: 400 });
    await dbConnect();
    const gift = await Gift.create(parsed.value);
    return NextResponse.json(serializeGift(gift), { status: 201 });
  } catch (err) {
    console.error("POST /api/gifts failed", err);
    return NextResponse.json({ error: "ثبت کادو انجام نشد. دوباره تلاش کنید." }, { status: 500 });
  }
}
