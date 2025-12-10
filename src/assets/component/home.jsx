import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="w-full text-[20px]">
      <section>
        {/* ================================================================== */}
        {/* 1. BANNER TRANG CHỦ */}
        {/* ================================================================== */}
        <img
          src="https://dautaydalat.vn/wp-content/uploads/2025/07/Thumbnail-Video-Slide.webp"
          alt="banner"
          className="w-full h-auto"
        />

        {/* ================================================================== */}
        {/* 2. KHỐI 4 ICON GÍA TRỊ NỔI BẬT */}
        {/* ================================================================== */}
        <div className="bg-green-700 p-14 mx-auto mt-10 rounded-2xl min-w-[400px] max-w-[1424px] w-full flex justify-center items-center">
          <div className="max-w-[1200px]  mx-auto flex justify-between text-white text-center">
            {/* Icon 1 */}
            <div className="flex flex-col items-center w-1/4 px-4">
              <img src="/farm.svg" className="w-20 h-20 mb-3" />
              <div className="font-bold text-lg">Vùng Trồng Lý Tưởng</div>
              <p className="mt-1 leading-relaxed">
                Dâu tây được trồng từ Đà Lạt nơi cho ra những trái dâu ngọt
                ngào, tươi mọng.
              </p>
            </div>

            {/* Icon 2 */}
            <div className="flex flex-col items-center w-1/4 px-4">
              <img src="/box.svg" className="w-20 h-20 mb-3" />
              <div className="font-bold text-lg">Đóng Gói Chuẩn Sạch</div>
              <p className="mt-1 leading-relaxed">
                Quy trình đóng gói nghiêm ngặt tại Aso Farm đảm bảo dâu tây luôn
                tươi ngon, nguyên vẹn.
              </p>
            </div>

            {/* Icon 3 */}
            <div className="flex flex-col items-center w-1/4 px-4">
              <img src="/delivery.svg" className="w-20 h-20 mb-3" />
              <div className="font-bold text-lg">Vận Chuyển Tối Ưu</div>
              <p className="mt-1 leading-relaxed">
                Hệ thống vận chuyển lạnh chuyên nghiệp, giữ trọn độ tươi dù bạn
                ở bất cứ đâu.
              </p>
            </div>

            {/* Icon 4 */}
            <div className="flex flex-col items-center w-1/4 px-4">
              <img src="/award.svg" className="w-20 h-20 mb-3" />
              <div className="font-bold text-lg">Uy Tín Hàng Đầu</div>
              <p className="mt-1 leading-relaxed">
                Cam kết đặt chất lượng và sự hài lòng của đối tác lên hàng đầu.
              </p>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* 3. KHỐI “HÀNH TRÌNH” – ẢNH TRÁI, TEXT GIỮA, ẢNH PHẢI */}
        {/* ================================================================== */}
        <div className="flex items-center justify-center gap-10 mt-10">
          {/* Ảnh trái */}
          <img
            src="https://dautaydalat.vn/wp-content/uploads/2025/07/hinh-chi-men-768x1081.webp"
            className="w-60 rounded-2xl -rotate-12"
            alt="Dâu tây trái"
          />

          {/* Nội dung trung tâm */}
          <div className="max-w-[600px] text-center px-4">
            <p className="font-bold text-5xl text-red-600">HÀNH TRÌNH</p>

            <p className="text-2xl font-semibold mb-4 text-green-700">
              Vị Ngọt của dâu tây từ Aso Farm
            </p>

            <p className="leading-relaxed text-gray-700 max-w-[500px] mx-auto text-center font-medium">
              Dâu tây được canh tác đạt chuẩn, cho năng suất cao. Quy trình hái
              dâu, phân loại và đóng gói chuyên nghiệp giúp đảm bảo sản phẩm đến
              được với hầu hết các tỉnh thành tại Việt Nam. Aso Farm cung cấp số
              lượng lớn Dâu tây Đà Lạt mỗi ngày, đáp ứng đầy đủ mọi nhu cầu của
              quý đối tác. Các sản phẩm từ dâu tây của Aso Farm rất đa dạng: Dâu
              tây tươi, Dâu tây đông lạnh, Dâu tây sấy, Dâu tây lắc, Mứt dâu
              tây, Nước cốt dâu tây, Chậu dâu tây, Ngó dâu F1…
            </p>

            {/* Button điều hướng */}
            <Link to="/gioi-thieu">
              <button className="mt-10 mb-15 bg-green-700 text-white py-2 px-10 rounded-3xl flex items-center gap-2 mx-auto">
                Khám phá ngay
                <span className="text-4xl text-yellow-500">&raquo;</span>
              </button>
            </Link>
          </div>

          {/* Ảnh phải */}
          <img
            src="https://dautaydalat.vn/wp-content/uploads/2025/07/strawberry-disposable-eco-plate-woman-hands-green-wall@2x.webp"
            className="w-[240px] max-w-full h-auto rounded-2xl rotate-12"
            alt="Dâu tây phải"
          />
        </div>

        {/* ================================================================== */}
        {/* 4. ẢNH CHIA SECTION */}
        {/* ================================================================== */}
        <div className="w-full h-full">
          <img
            src="https://dautaydalat.vn/wp-content/uploads/2025/07/bg-dau-tay-2048x262.webp"
            alt="Dải ngăn cách"
            className="w-full h-auto"
          />
        </div>

        {/* ================================================================== */}
        {/* 5. KHỐI SẢN PHẨM */}
        {/* ================================================================== */}
        <div className="max-w-[1024px] mx-auto mt-14 text-center px-4">
          <p className="text-red-700 font-bold text-5xl">SẢN PHẨM</p>

          <p className="uppercase font-bold text-2xl text-green-700 mt-4.5">
            Kết tinh kỳ diệu từ dâu tây
          </p>

          <div className="flex mt-14.5">
            {/* Nội dung trái */}
            <div className="w-3/5 text-left">
              <p>Dâu tây tươi</p>

              <p className="text-4xl font-bold text-red-700 uppercase">
                Dâu Tây
              </p>

              <p className="text-2xl font-bold uppercase text-green-700 mb-2.5">
                Giống Nhật Bản
              </p>

              <p className="text-[22px] text-justify font-medium">
                Dâu tây Đà Lạt giống Nhật Bản được trồng trong môi trường nhà
                kính sạch, an toàn. Dâu tây giống nhật bản cho quả đỏ, n-mọng
                nước, hương thơm mùi kẹo ngọt vad có vị ngọt thanh đậm đà, khác
                với tất cả các loại dâu tây khác đang được trồng tại Đà Lạt và
                vùng lân cận hiện nay. Sản phẩm được Aso Farm cung cấp mỗi ngày.
                <br /> <br />
                <b className="text-red-700 text-[25px]">
                  Giá bán lẻ: 120.000đ
                </b>{" "}
                <br />{" "}
                <b className="text-green-700">
                  Trọng lượng{" "}
                  <span className="text-red-700 text-[25px]">250gr</span>
                </b>
              </p>
              <br />
              <div>
                <button className="bg-green-700  rounded-4xl px-15 py-3 text-3xl text-white">
                  Xem thêm
                  <span className="text-green-700  font-bold bg-amber-500 rounded-[50%] ml-5">
                    {" "}
                    &gt;{" "}
                  </span>
                </button>
              </div>
            </div>

            {/* Ảnh phải */}
            <div className="w-2/5 flex items-center justify-end">
              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/Dau-Tay-Nhat-250gr@2x.webp"
                alt="Dâu tây Nhật"
                className="w-[280px] h-auto"
              />
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* 6. KHỐI “SẢN PHẨM ĐẶC BIỆT */}
        {/* ================================================================== */}
        <div className="relative w-full mt-10 ">
          {/* Ảnh */}
          <img
            src="https://dautaydalat.vn/wp-content/uploads/2025/07/panoramic-shot-fresh-ripe-strawberries-white-bowl-with-cloth-copy@2x-2048x973.webp"
            alt=""
            className="w-full max-h-[1024px] min-h-[800px] object-cover"
          />

          {/* Chữ đè lên ảnh */}
          <div className="absolute inset-0 flex flex-col items-center text-white text-center top-5">
            <p className="uppercase text-red-600 text-5xl font-bold">
              Đặc biệt
            </p>
            <p className="uppercase text-green-700 text-2xl font-bold mt-3">
              Những sản phẩm độc đáo tại áo farm
            </p>
          </div>
          <div className="absolute inset-30  top-45 flex items-stretch justify-center gap-30 text-center">
            {/* ITEM 1 */}
            <div className="bg-red-700 text-white rounded-[10px] w-[400px] min-h-[600px] min-w-[300px] flex flex-col p-4">
              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/hoa-dau-tay-768x911.webp"
                className="w-full h-auto  object-cover rounded-md"
              />
              <p className="font-bold mt-3">HOA DÂU TÂY</p>
              <p className="mt-2 flex-grow">
                Có loài hoa nào tuyệt vời hơn thế: vừa đẹp lại không lãng phí vì
                sau khi ngắm, người nhận có thể thưởng thức những trái dâu tây
                tươi ngon …
              </p>
            </div>

            {/* ITEM 2 */}
            <div className="bg-red-700 text-white rounded-[10px] w-[400px] min-h-[600px] min-w-[300px] flex flex-col p-4">
              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/chau-dau-tay-768x802.webp"
                className="w-full h-auto  object-cover rounded-md"
              />
              <p className="font-bold mt-3">CHẬU DÂU TÂY</p>
              <p className="mt-2 flex-grow">
                Tại Aso Farm chúng tôi sẽ giúp bạn sở hữu ngay một chậu dâu tây
                sẽ làm cho ban công hay nơi làm việc của bạn trở nên đáng yêu
                hơn. Chăm …
              </p>
            </div>

            {/* ITEM 3 */}
            <div className="bg-red-700 text-white rounded-[10px] min-h-[600px] min-w-[300px] w-[400px] flex flex-col p-4">
              <img
                src="https://dautaydalat.vn/wp-content/uploads/2025/07/dautaylacDaLaVi.png"
                className="w-full h-auto object-cover rounded-md"
              />
              <p className="font-bold uppercase mt-3">XE DÂU TÂY LẮC</p>
              <p className="mt-2 flex-grow">
                Món ăn vặt để lại nhiều vương vấn trong lòng mỗi du khách khi
                rời xa Đà Lạt: dâu tây lắc! Được hòa quyện với muối DaLaVi, tạo
                nên vị chua chua …
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
