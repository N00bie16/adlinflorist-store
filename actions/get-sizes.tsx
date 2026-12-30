import { Size } from "@/types";
import { getApiUrl } from "@/lib/api";

const getSizes = async (): Promise<Size[]> => {
  const res = await fetch(getApiUrl("sizes"));

  return res.json();
};

export default getSizes;
