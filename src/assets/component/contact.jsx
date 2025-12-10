import React from "react";

const Contact = () => {
  return (
    <div className="w-full">
      {/* Banner */}
      <section>
        <img
          src="https://dautaydalat.vn/wp-content/uploads/2025/07/Layer-1.jpg"
          alt="Aso Farm Banner"
          className="w-full h-[300px] object-cover"
        />
      </section>

      {/* Nội dung */}
      <section className="max-w-[1024px] mx-auto text-center text-[20px] py-10">
        <h1 className="font-bold text-4xl mb-4">
          HỢP TÁC XÃ NÔNG NGHIỆP ASO FARM
        </h1>

        <p className="leading-relaxed">
          <b>Trụ sở:</b> Thôn Păng Tiêng, P. LangBiang – Đà Lạt, Lâm Đồng <br />
          <b>Văn phòng:</b> 27/6E Yersin, P. Xuân Hương – Đà Lạt, Lâm Đồng <br />
          Tel: 02633.989.368 | Hotline: 0985.167.169 <br />
          Email: info@dalavi.vn
        </p>

        {/* Bản đồ */}
        <div className="w-full h-[400px] mt-8">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d31227.589578940126!2d108.45144!3d11.943405!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31711322f88319af%3A0x9a6864ceeedc828d!2zRGFMYVZpIC0gxJDhurdjIHPhuqNuIMSQw6AgTOG6oXQ!5e0!3m2!1svi!2sus!4v1764477076618!5m2!1svi!2sus"
            className="w-full h-full rounded-xl"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};

export default Contact;
