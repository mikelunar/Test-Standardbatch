import { getSupabase } from "@/lib/supabase/server";
import type { Product, ProductRow } from "@/lib/types";

/** Facebook page used for every "order" call-to-action. */
export const FACEBOOK_URL = "https://www.facebook.com/standardbatchcoffee";

/**
 * Built-in product catalogue. Used as a fallback when Supabase is not
 * configured (or a query fails) so the site always renders.
 */
export const STATIC_PRODUCTS: Product[] = [
  {
    number: "01",
    roast: "Dark Roast",
    name: "Arabica & Robusta",
    tagline: "เข้มเต็มรสชาติ ปลุกความสดชื่นขั้นสุด",
    tags: ["Dark Chocolate", "Nutty", "Full Mouthfeel"],
    description:
      "คอกาแฟสายดาร์กที่ชอบความเข้มข้น ดื่มเป็นกาแฟนมก็เข้ากันได้อย่างลงตัว บอดี้แน่นเต็มอิ่มทุกจิบ",
    image: "/uploads/bag-01.png",
    accent: "#c4362a",
    accentTo: "#e05545",
    tagText: "#e89080",
  },
  {
    number: "02",
    roast: "Medium Roast",
    name: "Arabica 100% Washed",
    tagline: "กลมกล่อม ลงตัว ดื่มง่ายได้ทุกวัน",
    tags: ["Nutty", "Brown Sugar", "Milk Chocolate", "Balance"],
    description:
      "วันสบาย ๆ ที่ต้องการความผ่อนคลาย รสชาติบาลานซ์ดีเยี่ยม หอมกลิ่นถั่วและช็อกโกแลตนม ตบท้ายด้วยความหวานละมุน",
    image: "/uploads/bag-02.png",
    accent: "#d96b25",
    accentTo: "#f08545",
    tagText: "#f0a565",
  },
  {
    number: "03",
    roast: "Medium to Dark",
    name: "Arabica 100% Washed",
    tagline: "เข้มข้น นุ่มลึก มิติที่น่าหลงใหล",
    tags: ["Dark Chocolate", "Nutty", "Brown Sugar", "Full Body"],
    description:
      "ชอบบอดี้แน่นแต่ยังคงความหวานปลาย รสสัมผัสดาร์กช็อกโกแลตและถั่วที่เด่นชัด ดื่มซ้ำได้ไม่มีเบื่อ",
    image: "/uploads/bag-03.png",
    accent: "#8b5229",
    accentTo: "#aa6a3a",
    tagText: "#c89565",
  },
  {
    number: "04",
    roast: "Medium Light",
    name: "Arabica 100% Dry",
    tagline: "สดชื่น มีชีวิตชีวา สายสเปเชียลตี้ต้องลอง",
    tags: ["Tropical", "Dried Fruit", "Chocolate"],
    description:
      "ชอบความฉ่ำเบา ๆ ของผลไม้เมืองร้อนและผลไม้อบแห้ง ผสานความหวานช็อกโกแลตลงตัว สดชื่นมีชีวิตชีวาตลอดวัน",
    image: "/uploads/bag-04.png",
    accent: "#6b46a0",
    accentTo: "#8b62c0",
    tagText: "#a882e0",
  },
];

function rowToProduct(row: ProductRow): Product {
  return {
    number: row.number,
    roast: row.roast,
    name: row.name,
    tagline: row.tagline,
    tags: row.tags ?? [],
    description: row.description,
    image: row.image,
    accent: row.accent,
    accentTo: row.accent_to,
    tagText: row.tag_text,
  };
}

/**
 * Fetches products from Supabase, falling back to the static catalogue when
 * Supabase is not configured or the query returns nothing / errors.
 */
export async function getProducts(): Promise<Product[]> {
  const supabase = getSupabase();
  if (!supabase) return STATIC_PRODUCTS;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) {
    if (error) console.error("Supabase products query failed:", error.message);
    return STATIC_PRODUCTS;
  }

  return (data as ProductRow[]).map(rowToProduct);
}
