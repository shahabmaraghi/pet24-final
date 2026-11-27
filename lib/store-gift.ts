import { PET_SPECIES, type PetSpecies } from "@/lib/store-pet";

export const GIFT_CART_PREFIX = "gift:";

export const GIFT_PET_TYPES = PET_SPECIES;

export type GiftPetType = PetSpecies;

export type StoreGift = {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  petType: GiftPetType;
  active: boolean;
};

export function giftPetLabel(petType: string) {
  return GIFT_PET_TYPES.find((item) => item.id === petType)?.label || "سایر";
}

export function isGiftPetType(value: string): value is GiftPetType {
  return GIFT_PET_TYPES.some((item) => item.id === value);
}

export function giftCartId(id: string) {
  return `${GIFT_CART_PREFIX}${id}`;
}

export function parseGiftCartId(id: string) {
  return id.startsWith(GIFT_CART_PREFIX) ? id.slice(GIFT_CART_PREFIX.length) : null;
}

export function serializeGift(doc: {
  _id?: unknown;
  title?: string;
  description?: string;
  price?: number;
  images?: string[];
  petType?: string;
  active?: boolean;
}): StoreGift {
  const rawPet = String(doc.petType || "");
  const petType: GiftPetType = isGiftPetType(rawPet) ? rawPet : "other";
  return {
    id: String(doc._id || ""),
    title: String(doc.title || ""),
    description: String(doc.description || ""),
    price: Number(doc.price) || 0,
    images: Array.isArray(doc.images) ? doc.images.map(String).filter(Boolean) : [],
    petType,
    active: doc.active !== false,
  };
}
