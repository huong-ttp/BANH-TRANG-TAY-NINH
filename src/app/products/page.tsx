import Container from "@/components/ui/Container";

import ProductCard from "@/components/product/ProductCard";

import { products } from "@/data/products";

export default function ProductsPage() {
  return (

    <section className="py-20 bg-gray-50 min-h-screen">

      <Container>

        {/* PAGE HEADER */}
        <div className="mb-16 text-center">

          <p className="text-red-600 font-semibold mb-3">
            Danh mục sản phẩm
          </p>

          <h1 className="text-5xl font-bold mb-5">
            Tất Cả Sản Phẩm
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto leading-8">
            Chuyên cung cấp bánh tráng, muối tôm
            và đặc sản Tây Ninh chính gốc.
          </p>

        </div>

        {/* SEARCH + FILTER */}
        <div className="flex flex-col lg:flex-row gap-5 justify-between mb-12">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Tìm sản phẩm..."
            className="
              w-full
              lg:max-w-md
              px-5
              py-4
              rounded-2xl
              border
              border-gray-200
              outline-none
              focus:border-red-500
            "
          />

          {/* FILTER */}
          <select
            className="
              px-5
              py-4
              rounded-2xl
              border
              border-gray-200
              outline-none
              focus:border-red-500
            "
          >
            <option>Tất cả</option>
            <option>Bánh tráng</option>
            <option>Muối tôm</option>
            <option>Combo</option>
          </select>

        </div>

        {/* PRODUCTS GRID */}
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