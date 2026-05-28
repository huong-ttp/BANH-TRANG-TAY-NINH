import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="bg-orange-50 py-24">

      <Container>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <p className="text-red-600 font-semibold mb-4 text-lg">
              Đặc sản Tây Ninh chính gốc
            </p>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Bánh Tráng
              <span className="text-red-600">
                {" "}Tây Ninh
              </span>
              <br />
              Thơm Ngon Chuẩn Vị
            </h1>

            <p className="text-gray-600 text-lg leading-8 mb-10 max-w-xl">
              Chuyên cung cấp bánh tráng, muối tôm và đồ ăn vặt
              Tây Ninh chất lượng cao, giao hàng toàn quốc.
            </p>

            <div className="flex flex-wrap gap-4">

              <Button>
                Mua ngay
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
                Xem sản phẩm
              </button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="flex justify-center">

            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop"
              alt="Bánh tráng Tây Ninh"
              className="
                w-full
                max-w-xl
                h-[500px]
                object-cover
                rounded-3xl
                shadow-2xl
              "
            />

          </div>

        </div>

      </Container>

    </section>
  );
}