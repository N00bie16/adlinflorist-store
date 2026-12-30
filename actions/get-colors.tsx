import { Color } from "@/types";
import { getApiUrl } from "@/lib/api";

const getColors = async (): Promise<Color[]> => {
  const res = await fetch(getApiUrl("colors"));

  return res.json();
};

export default getColors;
