/**
 * Insert one 3D gift per product photo.
 * Run with: npx tsx scripts/seed-gifts.ts
 */
import fs from "fs";
import path from "path";
import { config as loadEnv } from "dotenv";
import mongoose from "mongoose";
import Gift from "../lib/models/Gift";
import { mongoLookup } from "../lib/mongo-lookup";

loadEnv({ path: path.join(process.cwd(), ".env") });
loadEnv({ path: path.join(process.cwd(), ".env.local"), override: true });

const SOURCE = "C:\\Users\\Shahab\\.cursor\\projects\\d-pet24-github\\assets";
const DEST = path.join(process.cwd(), "public", "uploads", "gifts");

const gifts = [
  {
    file: "3D-18.webp-b56a7b41-105c-4926-ba7d-609efdc98335.jpg",
    name: "yorkie-pair.jpg",
    title: "جاکلیدی یورکشایر",
    petType: "dog",
    price: 285000,
    description: "دو سگ یورکشایر سیاه و کرم، چاپ سه‌بعدی با حلقه فلزی. هدیه کوچک برای کسی که سگ جیبی دارد.",
  },
  {
    file: "3D-16.webp-29252e15-90c7-4534-a7f9-c50df6c49605.jpg",
    name: "parrot-trio.jpg",
    title: "جاکلیدی طوطی سبز",
    petType: "bird",
    price: 320000,
    description: "سه طوطی سبز با نوک زرد و بدن مفصلی. سبک است و به کیف یا دسته کلید وصل می‌شود.",
  },
  {
    file: "3d-8.webp-7bd7bd41-0aa7-4ace-9735-25f6007d62de.jpg",
    name: "accordion-cats.jpg",
    title: "جاکلیدی گربه فنری",
    petType: "cat",
    price: 249000,
    description: "سه گربه جمع‌شو در رنگ مشکی، نارنجی و خاکستری. بدن فنری دارد و با زنجیر فلزی عرضه می‌شود.",
  },
  {
    file: "3D-19.webp-5ace0de5-dea6-4e95-93fb-48dbe28a8615.jpg",
    name: "boston-robe.jpg",
    title: "سگ بوستون با فنجان",
    petType: "dog",
    price: 420000,
    description: "مجسمه رومیزی سگ بوستون تریر با لباس آبی و فنجان قهوه. چاپ سه‌بعدی، مناسب میز کار.",
  },
  {
    file: "3D-17.webp-fa6a38e8-e059-4223-8aa1-bebab295ecef.jpg",
    name: "dino-hoodie.jpg",
    title: "جاکلیدی دایناسور کاپشن‌پوش",
    petType: "other",
    price: 365000,
    description: "دایناسور آبی با هودی صورتی و کفش زرد. جاکلیدی بامزه برای کیف یا سوئیچ.",
  },
  {
    file: "3d-5.webp-b4b452d9-c40a-4663-989e-599b322e5ccb.jpg",
    name: "goose-trio.jpg",
    title: "جاکلیدی غاز سفید",
    petType: "bird",
    price: 275000,
    description: "سه غاز سفید با نوک و پاهای نارنجی. بدن چندتکه است و حلقه فلزی دارد.",
  },
  {
    file: "3d-3.webp-34863186-aaf7-4800-99d6-c03c3d47145a.jpg",
    name: "dragon-trio.jpg",
    title: "جاکلیدی اژدهای کوچک",
    petType: "other",
    price: 345000,
    description: "سه اژدهای سیاه و سفید با چشم‌های رنگی و زنجیر فلزی. جمع‌وجور و سبک.",
  },
  {
    file: "3d-2.webp-c0dc9dcf-da14-45a5-a2f7-c008b3e13dc7.jpg",
    name: "crab-trio.jpg",
    title: "خرچنگ رومیزی",
    petType: "other",
    price: 230000,
    description: "سه خرچنگ زرد، سفید و آبی برای میز یا قفسه. چاپ یک‌تکه با چنگال‌های برجسته.",
  },
  {
    file: "3d-7.webp-0873a806-a72b-45f1-8c69-f428fdf10600.jpg",
    name: "octopus-trio.jpg",
    title: "جاکلیدی اختاپوس",
    petType: "other",
    price: 315000,
    description: "سه اختاپوس زرد، بنفش و سبز با پاهای مفصلی و چشم‌های درشت. حلقه استیل جدا دارد.",
  },
  {
    file: "3d-6.webp-3d29a2e3-1547-4e63-821b-ebf5bb7b0cbd.jpg",
    name: "fox-bunch.jpg",
    title: "جاکلیدی روباه نارنجی",
    petType: "other",
    price: 390000,
    description: "چند روباه نارنجی با گوش سفید و بینی مشکی. مناسب هدیه‌ای که چند نفر با هم تقسیم کنند.",
  },
  {
    file: "3d-4.webp-7b5d9ba3-d6a3-4f21-9af4-7d260ec81454.jpg",
    name: "chameleon-pair.jpg",
    title: "آفتاب‌پرست مفصلی",
    petType: "other",
    price: 335000,
    description: "دو آفتاب‌پرست سبز تیره با دم پیچ‌خورده و چشم‌های درشت. یکی از آن‌ها حلقه جاکلیدی دارد.",
  },
  {
    file: "3D-13.webp-d86d809c-16cb-40a3-a17d-aa43d960109f.jpg",
    name: "white-puppy.jpg",
    title: "جاکلیدی توله سفید",
    petType: "dog",
    price: 265000,
    description: "توله سگ سفید نشسته با بینی مشکی و حلقه استیل. سبک است و به دسته کلید وصل می‌شود.",
  },
  {
    file: "3D-15.webp-f37707ec-7a92-4c5b-bc44-284eb6adab5a.jpg",
    name: "border-collie.jpg",
    title: "جاکلیدی بوردر کالی",
    petType: "dog",
    price: 355000,
    description: "سگ سیاه و سفید با پنجه‌های بالا، چاپ سه‌بعدی و حلقه فلزی. هدیه برای دوست‌داران سگ.",
  },
  {
    file: "3D-14.webp-eee361a4-9518-40cc-9256-f98a7284ed3b.jpg",
    name: "crocodile.jpg",
    title: "جاکلیدی کروکودیل",
    petType: "other",
    price: 280000,
    description: "کروکودیل فیروزه‌ای با دم بلند و بدن مفصلی. رنگی، سبک و مناسب سوئیچ.",
  },
  {
    file: "3D-12.webp-8982f0a9-4693-4a66-985a-ba361ad15d5e.jpg",
    name: "white-kitten.jpg",
    title: "جاکلیدی گربه سفید",
    petType: "cat",
    price: 270000,
    description: "گربه سفید با گوش و کف‌پنجه صورتی و چشم آبی. چاپ سه‌بعدی با حلقه فلزی.",
  },
  {
    file: "3d-10.webp-b01e5976-1f6c-43fe-83ef-b40891188020.jpg",
    name: "gorilla.jpg",
    title: "گوریل مفصلی",
    petType: "other",
    price: 450000,
    description: "گوریل خاکستری خوابیده با دست و پای متحرک. مجسمه رومیزی چاپ سه‌بعدی.",
  },
  {
    file: "3d-1.webp-3816f2ad-1de0-42c1-b73b-9e40bd105225.jpg",
    name: "dachshund-trio.jpg",
    title: "جاکلیدی داشهوند",
    petType: "dog",
    price: 305000,
    description: "سه سگ داشهوند خاکستری و نارنجی با بدن چندتکه و زنجیر فلزی.",
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MONGODB_URI");

  fs.mkdirSync(DEST, { recursive: true });
  for (const gift of gifts) {
    const from = path.join(SOURCE, gift.file);
    if (!fs.existsSync(from)) throw new Error(`Missing photo: ${gift.file}`);
    fs.copyFileSync(from, path.join(DEST, gift.name));
  }

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 20000,
    socketTimeoutMS: 20000,
    family: 4,
    lookup: mongoLookup,
  });

  for (const gift of gifts) {
    const image = `/uploads/gifts/${gift.name}`;
    await Gift.updateOne(
      { images: image },
      {
        $set: {
          title: gift.title,
          description: gift.description,
          price: gift.price,
          images: [image],
          petType: gift.petType,
          active: true,
        },
      },
      { upsert: true }
    );
    console.log(gift.title);
  }

  console.log(`Saved ${gifts.length} gifts`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error instanceof Error ? error.message : error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
