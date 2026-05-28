import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { products } from "@/data/products";

type Props = {
  params: {
    id: string;
  };
};

export default function ProductDetailPage({ params }: Props) {

  const product = products.find(
  (item) => item.id === params.id
);
if (!product) {
  return <div>Không tìm thấy sản phẩm</div>;
}

  return (
    <section className="py-24 bg-white">

      <Container>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* IMAGE */}
          <div>

            <img
              src={product.image}
              alt={product.title}
              className="
                w-full
                rounded-3xl
                shadow-2xl
                object-cover
              "
            />

          </div>

          {/* CONTENT */}
          <div>

            <p className="text-red-600 font-semibold mb-4">
              Sản phẩm Tây Ninh
            </p>

            <h1 className="text-5xl font-bold mb-6">
              {product.title}
            </h1>

            <p className="text-3xl text-red-600 font-bold mb-8">
              {product.price}
            </p>

            <p className="text-gray-600 leading-8 text-lg mb-10">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-4">

              <Button>
                Mua trên Shopee
              </Button>

              <button
                className="
                  border-2
                  border-red-600
                  text-red-600
                  px-6
                  py-3
                  rounded-xl
                  font-medium
                  hover:bg-red-600
                  hover:text-white
                  transition
                "
              >
                TikTok Shop
              </button>

            </div>

            {/* TEST ID */}
            <p className="mt-10 text-sm text-gray-400">
              Product ID: {params.id}
            </p>

          </div>

        </div>

      </Container>

    </section>
  );
}