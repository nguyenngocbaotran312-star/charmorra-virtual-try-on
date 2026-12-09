import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ShoppingBag, Smartphone, Sparkles } from 'lucide-react';
import { CASE_PRODUCTS, CASE_STYLES, STUDIO_IMAGES, formatVND } from '../data/cases';
import { getPhoneColor } from '../data/phones';
import { CaseStyle, PageRoute, PhoneModel } from '../types';
import { PhoneTryOnRenderer } from '../components/PhoneTryOnRenderer';
import { StudioImage } from '../components/StudioImage';

interface HomePageProps {
  selectedPhone: PhoneModel;
  selectedPhoneColorId: string;
  onNavigate: (page: PageRoute) => void;
  onTryCase: (caseId: string) => void;
  onFilterCatalogByStyle: (style: CaseStyle) => void;
  onAddToCart: (caseId: string, phoneId: string, colorId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  selectedPhone,
  selectedPhoneColorId,
  onNavigate,
  onTryCase,
  onFilterCatalogByStyle,
  onAddToCart,
}) => {
  const [copiedPromo, setCopiedPromo] = useState(false);
  const phoneColor = getPhoneColor(selectedPhone, selectedPhoneColorId);
  const bestSellers = CASE_PRODUCTS.filter((c) => c.isBestSeller).slice(0, 6);

  const handleCopyPromo = () => {
    navigator.clipboard?.writeText('CHARMORRA15').catch(() => {});
    setCopiedPromo(true);
    setTimeout(() => setCopiedPromo(false), 2000);
  };

  return (
    <div className="pb-24 lg:pb-12">
      {/* Slim Promotional Banner */}
      <div className="bg-gradient-to-r from-[#FCEBF2] via-[#F5E8FA] to-[#FCEBF2] border-b border-[#EFE2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
          <span className="font-semibold text-[#241722]">
            Ưu đãi BST Pastel Muse: Giảm 15% cho đơn từ 2 ốp
          </span>
          <span className="text-[#6B5668]" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={handleCopyPromo}
            className="inline-flex items-center gap-1.5 font-semibold text-[#D64D80] hover:text-[#BE3B6C] cursor-pointer"
          >
            <span>Mã: CHARMORRA15</span>
            {copiedPromo ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* SECTION 1: HERO CAMPAIGN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch rounded-3xl bg-gradient-to-br from-[#FCEBF2]/75 via-[#FFFDFD] to-[#F2EEFA]/80 border border-[#EFE2EA] overflow-hidden">
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#8C64D8] tracking-wide mb-2">
              Charmorra · Virtual Phone Case Try-On
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#241722] leading-[1.15] text-balance">
              Thử ốp lưng trực tiếp trên chiếc điện thoại của bạn
            </h1>
            <p className="text-sm sm:text-base text-[#6B5668] leading-relaxed mt-4 max-w-xl">
              Chọn đúng dòng máy từ iPhone 11 đến iPhone 17, ướm thử từng mẫu ốp hồng pastel, tím
              oải hương, trong suốt hay Y2K chuẩn tỷ lệ cụm camera trước khi đặt mua.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => onNavigate('tryon')}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Thử ốp ngay</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('phones')}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-white hover:bg-[#F2EEFA] text-[#241722] border border-[#EFE2EA] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-[#8C64D8]" />
                <span>Máy đang chọn: {selectedPhone.name}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6B5668] mt-6 pt-5 border-t border-[#EFE2EA]">
              <span>Khớp 21+ dòng iPhone 11–17</span>
              <span aria-hidden="true">·</span>
              <span>Hỗ trợ sạc MagSafe</span>
              <span aria-hidden="true">·</span>
              <span>Freeship đơn từ 350.000đ</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[320px] lg:min-h-[440px]">
            <StudioImage
              src={STUDIO_IMAGES.hero}
              alt="Bộ sưu tập ốp lưng Charmorra hồng pastel và tím nhạt"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: PRODUCT CATEGORIES (6 STYLES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#241722]">Danh mục phong cách</h2>
            <p className="text-sm text-[#6B5668] mt-1">
              Khám phá 6 dòng thiết kế đặc trưng tại Charmorra
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="text-xs sm:text-sm font-semibold text-[#D64D80] hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Tất cả sản phẩm</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CASE_STYLES.map((cat) => (
            <button
              key={cat.style}
              type="button"
              onClick={() => onFilterCatalogByStyle(cat.style)}
              className="group text-left rounded-2xl bg-white border border-[#EFE2EA] hover:border-[#D64D80] p-4 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-xl border border-black/5 mb-3 transition-transform group-hover:scale-105"
                style={{ backgroundColor: cat.swatchHex }}
              />
              <p className="text-sm font-semibold text-[#241722]">{cat.shortLabel}</p>
              <p className="text-xs text-[#6B5668] mt-1 line-clamp-2">{cat.tagline}</p>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3: BEST-SELLING CASES WITH LIVE SELECTED-PHONE PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#241722]">Mẫu ốp lưng bán chạy</h2>
            <p className="text-sm text-[#6B5668] mt-1">
              Xem trước trực tiếp trên {selectedPhone.name} ({phoneColor.name})
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tryon')}
            className="self-start sm:self-auto min-h-[40px] px-4 py-2 rounded-xl bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            Mở phòng thử ốp
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {bestSellers.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-white border border-[#EFE2EA] p-4 sm:p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(214,77,128,0.08)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onTryCase(item.id)}
                  className="w-full rounded-2xl bg-gradient-to-b from-[#FCEBF2]/55 to-[#F2EEFA]/55 py-5 px-3 flex justify-center cursor-pointer"
                >
                  <PhoneTryOnRenderer
                    phone={selectedPhone}
                    phoneColor={phoneColor}
                    phoneCase={item}
                    view="back"
                    showShadow={false}
                    className="w-[105px] sm:w-[130px] h-auto"
                  />
                </button>

                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs text-[#6B5668]">
                    <span>{item.sku}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.style}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#241722] mt-1 truncate">
                    {item.name}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-sm sm:text-base font-bold text-[#D64D80] tabular-nums">
                      {formatVND(item.price)}
                    </span>
                    {item.originalPrice && (
                      <span className="text-xs text-[#6B5668] line-through tabular-nums">
                        {formatVND(item.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => onTryCase(item.id)}
                  className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Thử mẫu này
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(item.id, selectedPhone.id, phoneColor.id)}
                  aria-label={`Thêm ${item.name} vào giỏ hàng`}
                  className="min-h-[42px] min-w-[42px] rounded-xl border border-[#EFE2EA] bg-[#FCEBF2]/60 hover:bg-[#FCEBF2] text-[#241722] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D64D80]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 4: EDITORIAL COLLECTION LOOKBOOK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div
            onClick={() => onFilterCatalogByStyle('Ốp màu hồng pastel')}
            className="group rounded-3xl overflow-hidden border border-[#EFE2EA] bg-white cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <StudioImage
                src={STUDIO_IMAGES.pastelSilicone}
                alt="Bộ sưu tập ốp silicone hồng phấn và tím oải hương"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <h3 className="text-base font-semibold text-[#241722]">Silicone Pastel Lì Mịn</h3>
              <p className="text-xs text-[#6B5668] mt-1">Chống bám bụi · Lót nhung bảo vệ lưng máy</p>
            </div>
          </div>

          <div
            onClick={() => onFilterCatalogByStyle('Ốp họa tiết dễ thương')}
            className="group rounded-3xl overflow-hidden border border-[#EFE2EA] bg-white cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <StudioImage
                src={STUDIO_IMAGES.cutePastel}
                alt="Bộ sưu tập ốp họa tiết nơ ruy băng dễ thương"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <h3 className="text-base font-semibold text-[#241722]">Họa Tiết Coquette & Cute</h3>
              <p className="text-xs text-[#6B5668] mt-1">In UV nổi sắc nét · Không phai màu</p>
            </div>
          </div>

          <div
            onClick={() => onFilterCatalogByStyle('Ốp thời trang Y2K')}
            className="group rounded-3xl overflow-hidden border border-[#EFE2EA] bg-white cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <StudioImage
                src={STUDIO_IMAGES.y2kCharm}
                alt="Bộ sưu tập ốp thời trang Y2K ánh bạc"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4">
              <h3 className="text-base font-semibold text-[#241722]">Y2K Ánh Bạc & Iridescent</h3>
              <p className="text-xs text-[#6B5668] mt-1">Hiệu ứng phản quang nổi bật mọi góc nhìn</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
