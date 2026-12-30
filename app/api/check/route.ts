import { supabase } from "@/lib/supabase";

export async function GET() {
  const cats = await supabase.from("categories").select("name,active");
  const prods = await supabase.from("products").select("name,active");

  return Response.json({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    keyStart: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.slice(0, 12),
    categories: { count: cats.data?.length, error: cats.error },
    products: { count: prods.data?.length, error: prods.error },
  });
}