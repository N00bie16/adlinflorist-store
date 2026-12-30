import getProducts from "@/actions/get-products";
import getBillboards from "@/actions/get-billboards";
import ProductList from "@/components/product-list";
import Billboard from "@/components/ui/billboard";
import Container from "@/components/ui/container";

export const revalidate = 0;

const HomePage = async () => {
  const products = await getProducts({ isFeatured: true });
  const billboards = await getBillboards();
  const billboard = billboards[0] ?? null;

  return (
    <Container>
      <div className="space-y-10 pb-10">
        {billboard ? (
          <Billboard data={billboard} />
        ) : (
          <div
            role="alert"
            className="mx-4 mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 sm:mx-6 lg:mx-8"
          >
            Belum ada billboard. Tambahkan billboard di CMS admin agar tampil di
            halaman utama.
          </div>
        )}
        <div className="flex flex-col gap-y-8 px-4 sm:px-6 lg:px-8">
          <ProductList title="Featured Products" items={products} />
        </div>
      </div>
    </Container>
  );
};

export default HomePage;
