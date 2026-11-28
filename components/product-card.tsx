"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Product, getCategory, fmt, isProductAvailable } from "@/lib/data";
import { useCart } from "@/lib/cart-store";
import { StarRating } from "@/components/star-rating";
import { baseRating, baseCount } from "@/lib/reviews-store";
import { ProductImage } from "@/components/product-image";
import { ProductBrandMark } from "@/components/product-brand";
import { brandPath } from "@/lib/store-brand";

export function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.categoryId);
  const { addToCart } = useCart();
  const router = useRouter();
  const image = product.images?.[0];
  const available = isProductAvailable(product);
  const rating = baseRating(product.id);
  const reviewCount = baseCount(product.id);

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[var(--shadow-sm)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-md)] focus-visible:border-primary motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div className="relative overflow-hidden bg-muted/40">
        <ProductImage
          src={image}
          alt={product.name}
          className="h-40 w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none sm:h-44"
          iconClassName="h-8 w-8"
        />
        {available && product.badge ? (
          <Badge className="absolute end-2.5 top-2.5 bg-[#c17d2f] text-white hover:bg-[#c17d2f]">
            {product.badge}
          </Badge>
        ) : null}
        {!available ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2.5 pt-8">
            <span className="text-[11px] font-bold text-white">ناموجود</span>
          </div>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 truncate text-[11px] font-bold tracking-wide text-primary/85">
            {cat?.name ?? ""}
          </div>
          {product.brand ? (
            <span
              role="link"
              tabIndex={0}
              aria-label={`برند ${product.brand.nameFa || product.brand.name}`}
              className="shrink-0 rounded-md"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                router.push(brandPath(product.brand!.id));
              }}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                e.stopPropagation();
                router.push(brandPath(product.brand!.id));
              }}
            >
              <ProductBrandMark brand={product.brand} size="md" />
            </span>
          ) : null}
        </div>
        <div className="line-clamp-2 text-[13px] font-bold leading-6 text-foreground sm:text-sm">
          {product.name}
        </div>
        <div className="flex items-center gap-1.5" aria-label={`امتیاز ${rating} از ۵، ${reviewCount} نظر`}>
          <StarRating rating={rating} size={13} />
          <span className="text-[11px] text-muted-foreground">({reviewCount.toLocaleString("fa-IR")})</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          {available ? (
            <>
              <div className="min-w-0">
                <div className="text-[15px] font-extrabold leading-tight text-primary sm:text-base">
                  {fmt(product.price)}
                  <span className="ms-1 text-[11px] font-bold text-muted-foreground">تومان</span>
                </div>
                {product.oldPrice ? (
                  <div className="text-[11px] text-muted-foreground line-through">
                    {fmt(product.oldPrice)} تومان
                  </div>
                ) : null}
              </div>
              <Button
                size="sm"
                className="h-11 min-w-11 shrink-0 px-3.5 text-xs font-bold"
                aria-label={`افزودن ${product.name} به سبد`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart(product.id, 1);
                }}
              >
                افزودن
              </Button>
            </>
          ) : (
            <Badge className="bg-destructive text-white hover:bg-destructive">ناموجود</Badge>
          )}
        </div>
      </div>
    </Link>
  );
}
