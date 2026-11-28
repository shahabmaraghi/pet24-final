import Link from "next/link";
import { Truck, ShieldCheck, BadgeCheck, Calendar, CalendarCheck, User as UserIcon, ChevronLeft, Stethoscope, Gift, PawPrint, HeartHandshake } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import { FeaturedProductsCarousel } from "@/components/featured-products-carousel";
import { HomeBrandsCarousel } from "@/components/home-brands-carousel";
import { CategoryIcon } from "@/components/category-icon";
import { getStoreCategories } from "@/lib/get-store-categories";
import { getStoreBrands } from "@/lib/get-store-brands";
import { getStoreProducts } from "@/lib/get-store-products";
import { getStoreBlogPosts } from "@/lib/get-store-blog";
import { getStoreSlides } from "@/lib/get-store-slides";
import { getStoreFaqs } from "@/lib/get-store-faq";
import { HomeFaq } from "@/components/home-faq";
import { HomeAccountCta } from "@/components/home-account-cta";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "pet24 - پلتفرم جامع pet" },
  description: "فروشگاه آنلاین غذا، دارو، اسباب‌بازی و لوازم حیوانات خانگی با ارسال سریع در سراسر ایران.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [categories, brands, featured, discounted, blogPosts, slides, faqs] = await Promise.all([
    getStoreCategories().catch(() => []),
    getStoreBrands().catch(() => []),
    getStoreProducts({ featured: true }).catch(() => []),
    getStoreProducts({ discounted: true }).catch(() => []),
    getStoreBlogPosts(8).catch(() => []),
    getStoreSlides().catch(() => []),
    getStoreFaqs().catch(() => []),
  ]);
  const [main, ...rest] = blogPosts;
  const side = [...rest.filter((post) => post.coverImage), ...rest.filter((post) => !post.coverImage)].slice(0, 2);

  return (
    <>
      <HeroSlider initialSlides={slides} />

      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16">
      <section id="categories" className="scroll-mt-[var(--header-offset)]">
        <div className="mb-5">
          <p className="mb-1 text-[12px] font-bold text-primary">فروشگاه</p>
          <h2 className="section-title">از کجا شروع کنید</h2>
          <p className="section-lead">دسته‌بندی را انتخاب کنید؛ غذا، دارو، بهداشت و اسباب‌بازی اینجاست.</p>
        </div>
        <ul className="mb-6 grid gap-3 sm:grid-cols-3">
          {[
            { Icon: Truck, title: "ارسال سریع", text: "تحویل ۱ تا ۳ روز کاری در سراسر ایران" },
            { Icon: ShieldCheck, title: "پرداخت امن", text: "پرداخت آنلاین از درگاه معتبر بانکی" },
            { Icon: BadgeCheck, title: "ضمانت اصالت", text: "کالای اصل، با امکان بازگشت وجه" },
          ].map(({ Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3 rounded-2xl border border-border/80 bg-card px-4 py-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary" aria-hidden="true">
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-extrabold leading-6 text-foreground">{title}</span>
                <span className="mt-0.5 block text-[13px] leading-6 text-muted-foreground">{text}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="rounded-2xl border border-border/80 bg-card px-3 py-5 text-center shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-md)] motion-reduce:transform-none"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl sm:h-[52px] sm:w-[52px]" style={{ background: cat.tint }} aria-hidden="true">
                <CategoryIcon id={cat.id} size={24} />
              </div>
              <div className="text-[13px] font-bold leading-snug sm:text-sm">{cat.name}</div>
            </Link>
          ))}
          <Link
            href="/gifts"
            className="rounded-2xl border border-border/80 bg-card px-3 py-5 text-center shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-md)] motion-reduce:transform-none"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary sm:h-[52px] sm:w-[52px]" aria-hidden="true">
              <Gift size={24} strokeWidth={1.7} />
            </div>
            <div className="text-[13px] font-bold leading-snug sm:text-sm">کادوی سه‌بعدی</div>
          </Link>
        </div>
      </section>

      <section className="mt-12 border-t border-border/70 pt-12 sm:mt-16 sm:pt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">پرفروش‌ترین‌ها</h2>
            <p className="section-lead">انتخاب‌هایی که بیشتر از بقیه خریده شده‌اند.</p>
          </div>
        </div>
        <FeaturedProductsCarousel products={featured} emptyMessage="محصول پرفروشی برای نمایش وجود ندارد." />
      </section>

      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="section-title">تخفیف‌های این هفته</h2>
            <p className="section-lead">همان کالاها، با قیمت پایین‌تر.</p>
          </div>
          <Link href="/discounts" className="inline-flex min-h-11 items-center gap-1 text-[13px] font-bold text-[var(--sale)]">
            همه تخفیف‌ها
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <FeaturedProductsCarousel products={discounted} emptyMessage="در حال حاضر محصول تخفیف‌داری وجود ندارد." />
      </section>

      <section className="mt-12 sm:mt-16" aria-labelledby="home-care-heading">
        <div className="mb-6">
          <p className="mb-1 text-[12px] font-bold text-primary">مراقبت</p>
          <h2 id="home-care-heading" className="section-title">کنار خرید، این‌ها هم هست</h2>
          <p className="section-lead">نوبت دامپزشک، شناسنامه حیوان و آگهی واگذاری.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          <Link href="/vets" className="group relative flex min-h-[16rem] flex-col justify-between overflow-hidden rounded-[28px] bg-[#16342c] p-6 text-[#f3faf6] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none sm:p-8 lg:col-span-3 lg:min-h-[22rem]">
            <img src="/vet-care.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <span className="absolute inset-0 bg-[linear-gradient(to_left,#0f2922_6%,rgba(15,41,34,0.88)_42%,rgba(15,41,34,0.28)_100%)]" aria-hidden="true" />
            <span className="relative z-10 flex gap-2" aria-hidden="true">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Stethoscope className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <CalendarCheck className="h-6 w-6" strokeWidth={1.7} />
              </span>
            </span>
            <span className="relative z-10">
              <span className="block text-2xl font-extrabold sm:text-3xl">نوبت دامپزشک</span>
              <span className="mt-3 block max-w-md text-[14px] leading-7 text-[#e7f3ee]">کلینیک شهر خود را پیدا کنید، آدرس و شماره را ببینید و برای حیوان‌تان نوبت بگیرید.</span>
              <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-bold">
                رزرو نوبت
                <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
              </span>
            </span>
          </Link>
          <div className="grid gap-4 lg:col-span-2">
            <Link href="/pets" className="group flex min-h-36 flex-col justify-between rounded-[28px] border border-border/80 bg-card p-5 shadow-[var(--shadow-sm)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none sm:p-6">
              <PawPrint className="h-6 w-6 text-primary" strokeWidth={1.7} aria-hidden="true" />
              <span>
                <span className="mt-4 block text-lg font-extrabold">شناسنامه حیوانات</span>
                <span className="mt-1 block text-[13px] leading-6 text-muted-foreground">پروفایل، نژاد و شهر. جزئیات پزشکی فقط برای صاحب حیوان.</span>
              </span>
            </Link>
            <Link href="/rehoming" className="group flex min-h-36 flex-col justify-between rounded-[28px] border border-[#e7d3c2] bg-[#fff6ee] p-5 text-[#3b2418] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none sm:p-6">
              <HeartHandshake className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
              <span>
                <span className="mt-4 block text-lg font-extrabold">واگذاری</span>
                <span className="mt-1 block text-[13px] leading-6 text-[#6b5346]">آگهی‌های تأییدشده برای پیدا کردن خانه تازه.</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {brands.length > 0 && (
      <section id="brands" className="mt-12 scroll-mt-[var(--header-offset)] sm:mt-16">
        <div className="mb-6">
          <h2 className="section-title">برندها</h2>
          <p className="section-lead">برندهای معتبر غذا و لوازم حیوانات خانگی</p>
        </div>
        <HomeBrandsCarousel brands={brands} />
      </section>
      )}

      <div className="mt-12 sm:mt-16">
        <HomeAccountCta />
      </div>

      {main && (
      <section className="relative mt-4 min-h-[340px] overflow-hidden rounded-3xl sm:min-h-[420px]" aria-labelledby="home-blog-heading">
        {main.coverImage ? (
          <img src={main.coverImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#3f6f52_0px,#3f6f52_40px,#375f47_40px,#375f47_80px)]" aria-hidden="true" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/60 to-black/90" aria-hidden="true" />
        <div className="relative grid gap-6 p-6 sm:p-9 md:grid-cols-[1.3fr_1fr]">
          <div className="self-end">
            <span className="mb-3.5 inline-block rounded-full border border-white/30 bg-white/15 px-5 py-2 text-sm font-bold text-white">مجله Pet24</span>
            <Link href={`/blog/${main.id}`} className="block rounded-xl">
              <div className="mb-2 text-xs font-bold text-[#a8e6bb]">{main.category}</div>
              <h2 id="home-blog-heading" className="mb-2.5 text-xl font-extrabold leading-relaxed text-white sm:text-[26px]">{main.title}</h2>
              <p className="mb-2.5 hidden max-w-[520px] text-sm leading-loose text-[#e4e1d6] sm:block">{main.excerpt}</p>
              <div className="flex items-center gap-3.5 text-xs text-[#c9c3b2]">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" aria-hidden="true" />{main.date}</span>
                <span className="flex items-center gap-1.5"><UserIcon className="h-3.5 w-3.5" aria-hidden="true" />{main.author}</span>
              </div>
            </Link>
          </div>
          <div className="flex flex-col gap-3 self-end">
            {side.map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.id}`}
                className="flex overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                {p.coverImage ? (
                  <img src={p.coverImage} alt="" className="h-[88px] w-[110px] shrink-0 object-cover" />
                ) : (
                  <div className="h-[88px] w-[110px] shrink-0 bg-white/10" aria-hidden="true" />
                )}
                <div className="min-w-0 p-3.5">
                  <div className="mb-1 text-[11px] font-bold text-[#a8e6bb]">{p.category}</div>
                  <div className="line-clamp-2 text-[13px] font-bold leading-relaxed text-white">{p.title}</div>
                </div>
              </Link>
            ))}
            <Link href="/blog" className="flex min-h-11 items-center justify-center gap-1.5 rounded-2xl bg-white px-4 py-3.5 text-[13px] font-bold text-primary">
              مشاهده همه مطالب
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      )}

      <div className="mt-12 sm:mt-16">
        <HomeFaq items={faqs} />
      </div>
      </div>
    </>
  );
}
