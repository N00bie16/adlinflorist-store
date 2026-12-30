import { Product } from "@/types";
import { getApiUrl } from "@/lib/api";

const URL = getApiUrl("products");

const getProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`${URL}/${id}`);

  return res.json();
};

export default getProduct;
