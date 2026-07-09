import PageLayout from "@/components/layouts/PageLayout";
import ProductDetail from "@/components/content/ProductDetail";

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <PageLayout>
      <ProductDetail productId={params.id} />
    </PageLayout>
  );
}
