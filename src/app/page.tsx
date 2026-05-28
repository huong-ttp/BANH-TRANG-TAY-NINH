import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

import ProductCard from "@/components/product/ProductCard";

import { products } from "@/data/products";

type Props = {
  params: {
    id: string;
  };
};

export default function ProductDetailPage({
  params,
}: Props) {

  const product = products.find(
    (item) => item.id === params.id
  );

  if (!product) {
    return (
      <div className="py-20 text-center text-3xl font-bold">
        Không tìm thấy sản phẩm
      </div>
    );
  }

  const relatedProducts = products.filter(
    (item) => item.id !== product.id
  );

  return (
    <section className="py-16 bg-white">

      <Container>

        {/* BREADCRUMB */}
        <div className="mb-10 text-sm text-gray-500 flex gap-2">

          <Link href="/">
            Trang chủ
          </Link>

          <span>/</span>

          <span className="text-red-600">
            {product.title}
          </span>

        </div>

        {/* TOP CONTENT */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <div>

            {/* MAIN IMAGE */}
            <Image
              src={product.image}
              alt={product.title}
              width={1200}
              height={1200}
              className="
                w-full
                h-[500px]
                object-cover
                rounded-3xl
                shadow-xl
                mb-6
              "
            />

            {/* GALLERY */}
            <div className="grid grid-cols-3 gap-4">

              {product.gallery?.map((image, index) => (

                <Image
                  key={index}
                  src={image}
                  alt={product.title}
                  width={400}
                  height={400}
                  className="
                    h-32
                    w-full
                    object-cover
                    rounded-2xl
                    cursor-pointer
                    hover:scale-105
                    transition
                  "
                />

              ))}

            </div>

          </div>

          {/* RIGHT */}
          <div>

            {/* BADGE */}
            <div className="inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full font-medium mb-5">

              {product.badge}

            </div>

            {/* TITLE */}
            <h1 className="text-5xl font-bold mb-6 leading-tight">

              {product.title}

            </h1>

            {/* PRICE */}
            <p className="text-4xl text-red-600 font-bold mb-8">

              {product.price}

            </p>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-lg leading-8 mb-10">

              {product.description}

            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mb-12">

              <a
                href={product.shopee}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button>
                  Mua trên Shopee
                </Button>
              </a>

              <a
                href={product.tiktok}
                target="_blank"
                rel="noopener noreferrer"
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
              </a>

            </div>

            {/* FEATURES */}
            <div className="space-y-4 text-gray-700">

              <div>
                ✔ Chính gốc Tây Ninh
              </div>

              <div>
                ✔ Đóng gói kỹ càng
              </div>

              <div>
                ✔ Giao hàng toàn quốc
              </div>

              <div>
                ✔ Hương vị chuẩn truyền thống
              </div>

            </div>

          </div>

        </div>

        {/* RELATED PRODUCTS */}
        <div className="mt-32">

          <div className="mb-14 text-center">

            <p className="text-red-600 font-semibold mb-3">
              Có thể bạn thích
            </p>

            <h2 className="text-5xl font-bold">
              Sản phẩm liên quan
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {relatedProducts.map((item) => (

              <ProductCard
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                image={item.image}
              />

            ))}

          </div>

        </div>

      </Container>

    </section>
  );
}