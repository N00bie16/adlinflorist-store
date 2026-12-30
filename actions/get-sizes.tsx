import { Size } from "@/types";
import { getApiUrl } from "@/lib/api";

const URL = getApiUrl("sizes");

const getSizes = async (): Promise<Size[]> => {
  const res = await fetch(URL);

  return res.json();
};

export default getSizes;
