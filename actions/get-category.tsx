import { Category } from "@/types";
import { getApiUrl } from "@/lib/api";

const URL = getApiUrl("categories");

const getCategory = async (id: string): Promise<Category> => {
  const res = await fetch(`${URL}/${id}`);

  return res.json();
};

export default getCategory;
