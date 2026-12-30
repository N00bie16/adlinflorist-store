import { getApiUrl } from "@/lib/api";
import type { Billboard } from "@/types";

const getBillboards = async (): Promise<Billboard[]> => {
  const res = await fetch(getApiUrl("billboards"), { cache: "no-store" });

  if (!res.ok) {
    return [];
  }

  return res.json();
};

export default getBillboards;
