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
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border bg-card transition-transform hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative">
        <ProductImage src={image} alt={product.name} className="h-44 w-full" iconClassName="h-8 w-8" />
        {available && product.badge ? (
          <Badge className="absolute right-2.5 top-2.5 bg-[#c17d2f] text-white hover:bg-[#c17d2f]">{product.badge}</Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3.5">
        <div className="flex h-[52px] items-center justify-between gap-2 overflow-hidden">
          <div className="min-w-0 text-xs font-bold text-primary">{cat?.name ?? ""}</div>
          {product.brand ? (
            <span
              role="link"
              tabIndex={0}
              className="shrink-0 cursor-pointer"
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
        <div className="line-clamp-2 h-12 text-sm font-bold leading-6">{product.name}</div>
        <div className="flex items-center gap-1.5">
          <StarRating rating={baseRating(product.id)} size={13} />
          <span className="text-[11px] text-muted-foreground">({baseCount(product.id)})</span>
        </div>
        <div className="mt-auto flex h-12 items-end justify-between gap-2">
          {available ? (
            <>
              <div>
                <div className="text-[15px] font-extrabold text-primary">{fmt(product.price)} تومان</div>
                {product.oldPrice && <div className="text-xs text-muted-foreground line-through">{fmt(product.oldPrice)} تومان</div>}
              </div>
              <Button
                size="sm"
                className="h-8 px-3.5 text-xs"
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
