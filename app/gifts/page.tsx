import type { Metadata } from "next";
import { GiftCatalog } from "@/components/gift-catalog";

export const metadata: Metadata = {
  title: "کادوی سه‌بعدی",
  description: "هدیه‌ها و مجسمه‌های سه‌بعدی برای سگ، گربه و حیوان‌های دیگر",
};

export default function GiftsPage() {
  return <GiftCatalog />;
}
