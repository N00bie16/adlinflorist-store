import { Product } from "@/types";
import qs from "query-string";
import { getApiUrl } from "@/lib/api";

interface Query {
  categoryId?: string;
  colorId?: string;
  sizeId?: string;
  isFeatured?: boolean;
}

const getProducts = async (query: Query): Promise<Product[]> => {
  const url = qs.stringifyUrl({
    url: getApiUrl("products"),
    query: { 
      colorId: query.colorId,
      sizeId: query.sizeId,
      categoryId: query.categoryId,
      isFeatured: query.isFeatured,
    },
  });

  try {
    const res = await fetch(url, { cache: "no-store" });

    if (!res.ok) {
      console.error("[getProducts] API request failed", {
        url,
        status: res.status,
      });
      return [];
    }

    return res.json();
  } catch (error) {
    console.error("[getProducts] API request error", { url, error });
    return [];
  }
};

export default getProducts;
