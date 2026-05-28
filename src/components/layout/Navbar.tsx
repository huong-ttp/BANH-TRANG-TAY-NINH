import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function Navbar() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <Container>

        <nav className="h-20 flex items-center justify-between">

          {/* LOGO */}
          <div className="text-3xl font-bold text-red-600">
            Bánh Tráng Tây Ninh
          </div>

          {/* MENU */}
          <ul className="hidden md:flex items-center gap-10 font-medium text-gray-700">

            <li className="hover:text-red-600 cursor-pointer transition">
              Trang chủ
            </li>

            <li className="hover:text-red-600 cursor-pointer transition">
              Sản phẩm
            </li>

            <li className="hover:text-red-600 cursor-pointer transition">
              Blog
            </li>

            <li className="hover:text-red-600 cursor-pointer transition">
              Liên hệ
            </li>

          </ul>

          {/* BUTTON */}
          <Button>
            Mua ngay
          </Button>

        </nav>

      </Container>
    </header>
  );
}