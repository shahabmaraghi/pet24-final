"use client";

import * as React from "react";
import { useStoreProducts } from "@/lib/use-store-products";
import { parseGiftCartId, type StoreGift } from "@/lib/store-gift";

export type CartLineProduct = {
  id: string;
  name: string;
  price: number;
  images: string[];
};

export function useCartLineProducts() {
  const products = useStoreProducts();
  const [gifts, setGifts] = React.useState<StoreGift[]>([]);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/gifts", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!cancelled) setGifts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setGifts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return React.useCallback(
    (productId: string): CartLineProduct | undefined => {
      const giftId = parseGiftCartId(String(productId));
      if (giftId) {
        const gift = gifts.find((item) => item.id === giftId);
        if (!gift) return undefined;
        return { id: String(productId), name: gift.title, price: gift.price, images: gift.images };
      }
      const product = products.find((item) => String(item.id) === String(productId));
      if (!product) return undefined;
      return {
        id: String(product.id),
        name: product.name,
        price: product.price,
        images: product.images || [],
      };
    },
    [gifts, products]
  );
}
