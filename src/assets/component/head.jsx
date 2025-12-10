import React from "react";
import { Link } from "react-router-dom";

export default function Head({ onOpenLogin }) {
  return (
    <header className="w-full bg-white shadow">
      <div className="w-full h-6 bg-red-600"></div>

      <nav
        className="
          mx-auto px-4 py-4 
          text-[20px] font-semibold text-black 
          flex items-center justify-center gap-8
        "
      >
        <Link to="/" className="hover:text-red-600">
          TRANG CHỦ
        </Link>
        <Link to="/gia-si" className="hover:text-red-600">
          GIÁ SỈ
        </Link>
        <Link to="/san-pham" className="hover:text-red-600">
          SẢN PHẨM
        </Link>
        <Link to="/tin-tuc" className="hover:text-red-600">
          TIN TỨC
        </Link>

        <Link to="/" className="mx-4">
          <img
            src="https://dautaydalat.vn/wp-content/uploads/2025/07/AsoFarm_Logo_260x60px.svg"
            alt=""
            className="w-40 object-contain"
          />
        </Link>

        <Link to="/gioi-thieu" className="hover:text-red-600">
          GIỚI THIỆU
        </Link>
        <Link to="/lien-he" className="hover:text-red-600">
          LIÊN HỆ
        </Link>

        {/* Icon Tài khoản → mở Login Popup */}
        <div onClick={onOpenLogin} className="cursor-point">
          <img
            src="https://media.istockphoto.com/id/1332100919/vi/vec-to/bi%E1%BB%83u-t%C6%B0%E1%BB%A3ng-ng%C6%B0%E1%BB%9Di-%C4%91%C3%A0n-%C3%B4ng-bi%E1%BB%83u-t%C6%B0%E1%BB%A3ng-m%C3%A0u-%C4%91en-bi%E1%BB%83u-t%C6%B0%E1%BB%A3ng-ng%C6%B0%E1%BB%9Di.jpg?s=612x612&w=0&k=20&c=VRD7t-EMMVKEUDH2_ClAkfV4vIz3TXkKUJBXmGT5bNg="
            alt=""
            className="w-[30px]"
          />
        </div>

        {/* Icon giỏ hàng - tạm chưa xử lý */}
        <Link>
          <img
            src="https://static.vecteezy.com/system/resources/previews/026/328/553/original/cart-icon-symbol-design-illustration-vector.jpg"
            alt=""
            className="w-[40px]"
          />
        </Link>
      </nav>
    </header>
  );
}
