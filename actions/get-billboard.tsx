import { getApiUrl } from "@/lib/api";
import type { Billboard } from "@/types";

const getBillboard = async (id: string): Promise<Billboard | null> => {
  const res = await fetch(`${getApiUrl("billboards")}/${id}`);

  if (!res.ok) {
    return null;
  }

  return res.json();
};

export default getBillboard;
