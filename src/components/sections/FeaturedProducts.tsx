import Container from "@/components/ui/Container";
import ProductCard from "@/components/product/ProductCard";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-white">

      <Container>

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-red-600 font-semibold mb-3">
            Sản phẩm nổi bật
          </p>

          <h2 className="text-5xl font-bold">
            Best Seller
          </h2>

        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

  {products.map((product) => (
    <ProductCard
      key={product.id}
      id={product.id}
      title={product.title}
      price={product.price}
      image={product.image}
    />
  ))}

</div>

      </Container>

    </section>
  );
}