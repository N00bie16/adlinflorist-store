const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
const storeId = process.env.NEXT_PUBLIC_STORE_ID?.trim();

export const getApiUrl = (resource: string) => {
  if (!apiUrl || !storeId) {
    throw new Error(
      "NEXT_PUBLIC_API_URL and NEXT_PUBLIC_STORE_ID must be configured."
    );
  }

  return `${apiUrl}/${storeId}/${resource}`;
};
