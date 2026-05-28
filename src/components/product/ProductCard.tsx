import Image from "next/image";
import Link from "next/link";

import Button from "@/components/ui/Button";

type Props = {
  id: string;
  title: string;
  price: string;
  image: string;
};

export default function ProductCard({
  id,
  title,
  price,
  image,
}: Props) {
  return (

    <Link href={`/products/${id}`}>

      <div
        className="
          bg-white
          rounded-3xl
          overflow-hidden
          shadow-md
          hover:shadow-2xl
          transition
          duration-300
          group
          cursor-pointer
        "
      >

        {/* IMAGE */}
        <div className="overflow-hidden">

          <Image
            src={image}
            alt={title}
            width={600}
            height={600}
            className="
              w-full
              h-72
              object-cover
              group-hover:scale-105
              transition
              duration-500
            "
          />

        </div>

        {/* CONTENT */}
        <div className="p-6">

          <h3 className="text-2xl font-bold mb-3">

            {title}

          </h3>

          <p className="text-red-600 text-xl font-semibold mb-5">

            {price}

          </p>

          <Button>
            Xem chi tiết
          </Button>

        </div>

      </div>

    </Link>
  );
}