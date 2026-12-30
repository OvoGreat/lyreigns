"use client";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Category = {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
};

let cache: Category[] | null = null;

export function useCategories() {
  const [cats, setCats] = useState<Category[]>(cache ?? []);

  useEffect(() => {
    if (cache) return;
    supabase
      .from("categories")
      .select("id,name,slug,image_url")
      .eq("active", true)
      .order("sort_order")
      .order("name")
      .then(({ data }) => {
        if (data) {
          cache = data;
          setCats(data);
        }
      });
  }, []);

  return cats;
}
