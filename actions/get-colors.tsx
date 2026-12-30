import { Color } from "@/types";
import { getApiUrl } from "@/lib/api";

const URL = getApiUrl("colors");

const getColors = async (): Promise<Color[]> => {
  const res = await fetch(URL);

  return res.json();
};

export default getColors;
