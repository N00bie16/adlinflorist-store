import { Product } from "@/types";
import { getApiUrl } from "@/lib/api";

const getProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`${getApiUrl("products")}/${id}`);

  return res.json();
};

export default getProduct;
