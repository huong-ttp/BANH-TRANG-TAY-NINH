import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="bg-red-600 text-white mt-20">

      <Container>

        <div className="py-16 grid md:grid-cols-3 gap-12">

          {/* INFO */}
          <div>

            <h2 className="text-3xl font-bold mb-5">
              Bánh Tráng Tây Ninh
            </h2>

            <p className="leading-8 text-red-100">
              Chuyên cung cấp bánh tráng, muối tôm Tây Ninh chính gốc,
              thơm ngon và chất lượng.
            </p>

          </div>

          {/* MENU */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Danh mục
            </h3>

            <ul className="space-y-3 text-red-100">
              <li>Trang chủ</li>
              <li>Sản phẩm</li>
              <li>Blog</li>
              <li>Liên hệ</li>
            </ul>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className="text-2xl font-semibold mb-5">
              Liên hệ
            </h3>

            <ul className="space-y-3 text-red-100">
              <li>Facebook</li>
              <li>TikTok</li>
              <li>Shopee</li>
              <li>Zalo</li>
            </ul>

          </div>

        </div>

        <div className="border-t border-red-400 py-6 text-center text-sm text-red-100">
          © 2026 Bánh Tráng Tây Ninh. All rights reserved.
        </div>

      </Container>

    </footer>
  );
}