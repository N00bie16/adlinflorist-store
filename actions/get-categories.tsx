import { Category } from "@/types";
import { getApiUrl } from "@/lib/api";

const URL = getApiUrl("categories");

const getCategories = async (): Promise<Category[]> => {
  const res = await fetch(URL);

  return res.json();
};

export default getCategories;

