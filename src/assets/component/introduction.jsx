export default function Introduction() {
  return (
    <section className="text-[20px] text-justify">
      {/* Banner */}
      <div className="relative w-full h-[300px]">
        <img
          src="https://dautaydalat.vn/wp-content/uploads/2025/07/Layer-1.jpg"
          alt="Banner"
          className="w-full h-full object-cover"
        />

        {/* Chữ trên banner */}
        <span className="absolute top-[23%] left-1/2 -translate-x-1/2 font-mono text-white font-semibold text-4xl">
          Trang chủ »
        </span>

        <span className="absolute top-[34%] left-1/2 -translate-x-1/2 text-white font-bold text-6xl">
          GIỚI THIỆU
        </span>
      </div>

      {/* Nội dung */}
      <div className="p-6 max-w-[1024px] mx-auto">
        <p>
          <b className="text-green-700">Dâu tây</b> (tên khoa học là Fragaria)
          xuất xứ từ châu Mỹ, sau này được các nhà làm vườn châu Âu nghiên cứu,
          lai tạo và được trồng rộng rãi từ nửa cuối thế kỷ 18. Thập niên 40 của
          thế kỷ 20, người Pháp đưa dâu tây tới Đà Lạt. Khí hậu, thổ nhưỡng tại
          thành phố cao nguyên này cho chất lượng cũng như mùi vị trái dâu rất
          đặc biệt, loại cây ăn quả này được xem là đặc sản cao cấp của xứ sở
          ngàn thông và thương hiệu dâu tây Đà Lạt được nhiều người biết tới từ
          đây.
        </p>

        <br />

        <img
          src="https://dautaydalat.vn/wp-content/uploads/2015/06/dau-tay-da-lat-.jpg"
          alt="Dâu tây Đà Lạt"
          className="w-full rounded-lg"
        />

        <h3 className="text-center italic my-2">
          <b>Dâu tây Đà Lạt</b> – đặc sản từ xứ sở sương mù
        </h3>

        <p>
          Đà Lạt hiện có hàng trăm hecta đất trồng dâu tây, cung cấp số lượng
          lớn cho thị trường trong và ngoài nước. Sản phẩm trứ danh một vùng này
          ngày càng được nhiều du khách và nhà đầu tư quan tâm hơn những năm gần
          đây. Tuy nhiên, không phải lúc nào các nhà vườn cũng “thuận buồm xuôi
          gió” do những tác động của thời tiết, giá cả cạnh tranh và chi phí đầu
          tư ban đầu. Điều này làm ảnh hưởng không nhỏ đến hoạt động đầu ra của
          sản phẩm. Trong khi khách hàng vẫn tìm kiếm sản phẩm dâu tây được
          trồng tại Đà Lạt với mong muốn được thưởng thức đúng hương vị đặc
          trưng của nó. <br /> <br />
          Hiểu được những khó khăn đó. Tháng 06/2015, nông trại dâu tây cùng
          chuyên trang DautayDaLat.vn đã chính thức ra đời:
        </p>

        <br />

        <ul className="list-disc pl-10 font-medium">
          <li>
            Với khách hàng, việc tìm và mua đúng sản phẩm Dâu tây Đà Lạt sẽ trở
            nên đơn giản và an tâm hơn.
          </li>
          <li>
            Với cộng đồng những người trồng dâu… “siêu thị dâu tây” giúp ổn định
            đầu ra.
          </li>
        </ul>

        <br />

        <img
          src="https://haycafe.vn/wp-content/uploads/2022/03/Hinh-anh-qua-dau-tay-ve.jpg"
          alt="Giỏ dâu tây"
          className="w-full rounded-lg"
        />

        <p className="italic text-center my-2">
          Giỏ dâu tây – <b>Đà Lạt</b>
        </p>

        {/* Đoạn kết */}
        <div className="mt-6">
          <p>
            DautayDaLat.vn mong muốn đón nhận được nhiều tình cảm yêu mến của
            khách hàng, sự quan tâm hợp tác của cộng đồng những người trồng dâu
            và những đóng góp quý báu để nông trại ngày càng phát triển hơn
            <br /> <br />
            Mọi đóng góp xin gửi về:
            <span className="text-green-600"> info@dalavi.vn</span>
          </p>

          <p className="font-bold mt-4">Trân trọng,</p>

          <p className="text-right italic">Đà Lạt, ngày 21 tháng 06 năm 2015</p>
        </div>
      </div>
    </section>
  );
}
