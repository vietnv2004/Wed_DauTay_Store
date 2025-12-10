import React from "react";

export default function Footer() {
  return (
    <footer className="w-full text-[20px] mt-10">
      {/* BANNER + BOX */}
      <section className="relative w-full h-[700px]">
        {/* background image */}
        <img
          src="https://dautaydalat.vn/wp-content/uploads/2025/07/Layer-1.jpg"
          className="w-full h-full object-cover"
          alt="bg"
        />

        {/* WHITE INFO BOX (centered, on top) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-2">
          <div className="bg-white w-[1100px] min-h-[300px] rounded-xl shadow-md flex gap-6 px-6 py-6">
            <div className="w-1/4 flex items-center">
              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/AsoFarm_Logo_260x60px.svg"
                alt="logo"
                className="max-w-[220px]"
              />
            </div>

            <div className="w-3/4 flex flex-col justify-center">
              <h3 className="text-green-800 font-bold text-3xl mb-3">
                HTX NÔNG NGHIỆP ASO FARM
              </h3>

              <div className="text-[20px]">
                <p>
                  <strong>Trụ sở:</strong> Thôn Păng Tiêng, P. LangBiang - Đà
                  Lạt, Lâm Đồng
                </p>
                <p>
                  <strong>Cửa hàng:</strong> 27/6E Yersin, P. Xuân Hương - Đà
                  Lạt, Lâm Đồng
                </p>
              </div>

              <div className="mt-4 flex gap-8">
                <div className="flex flex-col">
                  <a href="mailto:info@dalavi.vn" className="font-bold">
                    info@dalavi.vn
                  </a>
                  <a href="tel:0914.107.107" className="font-bold">
                    0914.107.107
                  </a>
                </div>

                <div className="flex flex-col">
                  <span className="font-bold text-red-700">HOTLINE:</span>
                  <a href="tel:0914.107.107" className="font-bold">
                    0914.107.107
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FOUR COLUMNS (centered, equal height) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[47%] w-[90%] max-w-[1200px]">
          {/* use grid so columns align perfectly and stretch */}
          <div className="grid grid-cols-4 gap-10 items-stretch text-white">
            {/* Column 1 - with green card */}
            <div className="bg-green-900 rounded-md p-6 flex flex-col h-full">
              <h4 className="font-bold ">THỜI GIAN LÀM VIỆC</h4>

              <div className="text-[15px] leading-relaxed flex-1">
                <p className="mb-2">
                  <strong>07:30 - 21:00</strong> (Thứ 2 - Thứ 7)
                </p>
                <p className="mb-2">
                  <strong>07:30 - 21:30</strong> (Chủ Nhật)
                </p>
                <p className="text-sm opacity-90">
                  * Ngoài khung giờ trên, Quý khách vui lòng liên hệ
                  0914.107.107 để được hỗ trợ.
                </p>
              </div>

              {/* map iframe */}
              <div className="mt-4">
                <iframe
                  title="map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.2350628781323!2d108.438!3d11.942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zRGFMYVZpIC0gxJDhuqFjIHPhuqNuIMSQw6AgTMOodA!5e0!3m2!1svi!2s!4v1700000000000"
                  className="w-full h-36 rounded-md border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 2 - info links */}
            <div className="flex flex-col gap-2 h-full">
              <h4 className="font-bold mb-1">THÔNG TIN CHUNG</h4>
              <nav className="flex flex-col gap-2 mt-1 text-[15px]">
                <a href="" className="hover:underline">
                  Về chúng tôi
                </a>
                <a href="" className="hover:underline">
                  Sản phẩm
                </a>
                <a href="" className="hover:underline">
                  Tìm cộng sự
                </a>
                <a href="" className="hover:underline">
                  Tin tức
                </a>
                <a href="" className="hover:underline">
                  Liên hệ
                </a>
              </nav>
            </div>

            {/* Column 3 - useful */}
            <div className="flex flex-col gap-2 h-full">
              <h4 className="font-bold mb-1">THÔNG TIN HỮU ÍCH</h4>
              <nav className="flex flex-col gap-2 mt-1 text-[15px]">
                <a href="" className="hover:underline">
                  Hướng dẫn thanh toán
                </a>
                <a href="" className="hover:underline">
                  Chính sách chung
                </a>
                <a href="" className="hover:underline">
                  Dành cho đại lý
                </a>
                <a href="" className="hover:underline">
                  Đặc sản Đà Lạt
                </a>
                <a href="" className="hover:underline">
                  Nông sản Đà Lạt
                </a>
              </nav>

              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/dathongbao.png"
                alt="đã thông báo"
                className="w-40 mt-auto"
              />
            </div>

            {/* Column 4 - fanpage */}
            <div className="flex flex-col gap-2 h-full">
              <h4 className="font-bold mb-1">FANPAGE</h4>

              <div className="mt-1">
                <iframe
                  title="fb-page"
                  src="https://www.facebook.com/plugins/page.php?href=https://www.facebook.com/Dalavi.vn/&tabs=timeline&width=320&height=250&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true"
                  width="100%"
                  height="250"
                  style={{
                    border: "none",
                    overflow: "hidden",
                    borderRadius: 8,
                  }}
                  scrolling="no"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COPYRIGHT */}
      <p className="flex items-center justify-center bg-green-900 text-white h-[50px] text-center mt-6">
        Copyright © 2025. Bản quyền thuộc về dautaydalat.vn | Aso Farm
      </p>
    </footer>
  );
}
