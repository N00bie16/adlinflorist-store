import { Category } from "@/types";
import { getApiUrl } from "@/lib/api";

const getCategory = async (id: string): Promise<Category> => {
  const res = await fetch(`${getApiUrl("categories")}/${id}`);

  return res.json();
};

export default getCategory;
