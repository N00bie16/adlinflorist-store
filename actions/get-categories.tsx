import { Category } from "@/types";
import { getApiUrl } from "@/lib/api";

const getCategories = async (): Promise<Category[]> => {
  const res = await fetch(getApiUrl("categories"));

  return res.json();
};

export default getCategories;

