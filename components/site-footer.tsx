"use client";
import Link from "next/link";
import { ArrowUp, Instagram, Linkedin, Send, Twitter } from "lucide-react";
import { PawLogo } from "@/components/paw-logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#1f1c17] px-6 pt-11 text-[#c9c3b2]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-9">
        <div className="max-w-[300px]">
          <div className="mb-3 flex items-center gap-2.5">
            <PawLogo size={34} />
            <span className="text-lg font-extrabold text-white">Pet24</span>
          </div>
          <div className="text-[13px] leading-relaxed">
            فروشگاه آنلاین لوازم و غذای حیوانات خانگی با ارسال سریع به سراسر ایران.
          </div>
          <div className="mt-4.5 flex gap-2.5">
            {[
              { Icon: Twitter, label: "توییتر" },
              { Icon: Linkedin, label: "لینکدین" },
              { Icon: Send, label: "تلگرام" },
              { Icon: Instagram, label: "اینستاگرام" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#2b271f] text-[#c9c3b2] hover:bg-[#3a352c] hover:text-white"
              >
                <Icon className="h-[15px] w-[15px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-9">
          <nav aria-label="دسترسی سریع فوتر" className="flex flex-col gap-2.5 text-[13px]">
            <div className="mb-0.5 font-bold text-white">دسترسی سریع</div>
            <Link href="/#brands" className="text-[#c9c3b2] hover:text-white">برندها</Link>
            <Link href="/pets" className="text-[#c9c3b2] hover:text-white">پروفایل حیوانات</Link>
            <Link href="/gifts" className="text-[#c9c3b2] hover:text-white">کادوی سه‌بعدی</Link>
            <Link href="/rehoming" className="text-[#c9c3b2] hover:text-white">واگذاری</Link>
            <Link href="/vets" className="text-[#c9c3b2] hover:text-white">دامپزشکان</Link>
            <Link href="/login?next=/vet" className="text-[#c9c3b2] hover:text-white">ورود پنل دامپزشک</Link>
            <Link href="/register/vet" className="text-[#c9c3b2] hover:text-white">ثبت‌نام دامپزشک</Link>
            <Link href="/discounts" className="text-[#c9c3b2] hover:text-white">تخفیف‌ها</Link>
            <Link href="/about" className="text-[#c9c3b2] hover:text-white">درباره ما</Link>
            <Link href="/blog" className="text-[#c9c3b2] hover:text-white">بلاگ</Link>
            <Link href="/account" className="text-[#c9c3b2] hover:text-white">حساب کاربری من</Link>
            <Link href="/admin" className="text-[#c9c3b2] hover:text-white">پنل مدیریت</Link>
          </nav>
          <nav aria-label="پشتیبانی" className="flex flex-col gap-2.5 text-[13px]">
            <div className="mb-0.5 font-bold text-white">پشتیبانی</div>
            <a href="#" className="text-[#c9c3b2] hover:text-white">تماس با ما</a>
            <a href="#" className="text-[#c9c3b2] hover:text-white">حریم خصوصی</a>
            <a href="#" className="text-[#c9c3b2] hover:text-white">قوانین و مقررات</a>
          </nav>
        </div>
      </div>

      <div className="relative mx-auto mt-8 max-w-[1280px] border-t border-[#3a352c]">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="absolute right-1/2 top-0 flex h-11 w-11 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-[#3a352c] bg-[#1f1c17] text-[#c9c3b2] hover:border-[#4a4536] hover:text-white"
          aria-label="بازگشت به بالا"
        >
          <ArrowUp className="h-[15px] w-[15px]" aria-hidden="true" />
        </button>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3.5 py-5.5 text-[12.5px] text-[#8a8471]">
        <div>تهران، خیابان ولیعصر، پلاک ۱۲</div>
        <div>پشتیبانی: ۰۲۱-۹۱۰۰۰۰۰۰ (پاسخگویی همه روزه ۹ تا ۲۱)</div>
        <div>info@pet24.ir</div>
      </div>
      <div className="mx-auto max-w-[1280px] border-t border-[#3a352c] py-4 text-xs text-[#8a8471]">
        © ۱۴۰۵ Pet24 — تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}
