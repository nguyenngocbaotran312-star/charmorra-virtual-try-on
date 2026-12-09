import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { CASE_PRODUCTS, CASE_STYLES, formatVND } from '../data/cases';
import { getPhoneColor, PHONE_SERIES_LIST } from '../data/phones';
import { CaseColorFamily, CaseStyle, PhoneModel } from '../types';
import { PhoneTryOnRenderer } from '../components/PhoneTryOnRenderer';

interface CatalogPageProps {
  selectedPhone: PhoneModel;
  selectedPhoneColorId: string;
  initialStyleFilter: CaseStyle | 'Tất cả';
  onTryCase: (caseId: string) => void;
  onAddToCart: (caseId: string, phoneId: string, colorId: string) => void;
}

const COLOR_FILTERS: (CaseColorFamily | 'Tất cả')[] = [
  'Tất cả',
  'Trong suốt',
  'Hồng pastel',
  'Tím nhạt',
  'Trắng kem',
  'Bạc Y2K',
  'Đen khói',
];

export const CatalogPage: React.FC<CatalogPageProps> = ({
  selectedPhone,
  selectedPhoneColorId,
  initialStyleFilter,
  onTryCase,
  onAddToCart,
}) => {
  const [styleFilter, setStyleFilter] = useState<CaseStyle | 'Tất cả'>(initialStyleFilter);
  const [colorFilter, setColorFilter] = useState<CaseColorFamily | 'Tất cả'>('Tất cả');
  const [seriesFilter, setSeriesFilter] = useState<string>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  const phoneColor = getPhoneColor(selectedPhone, selectedPhoneColorId);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CASE_PRODUCTS.filter((item) => {
      if (styleFilter !== 'Tất cả' && item.style !== styleFilter) return false;
      if (colorFilter !== 'Tất cả' && item.colorFamily !== colorFilter) return false;
      if (seriesFilter !== 'Tất cả' && !item.compatibleSeries.includes(seriesFilter)) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.sku.toLowerCase().includes(q) &&
        !item.style.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [styleFilter, colorFilter, seriesFilter, searchQuery]);

  const hasActiveFilters =
    styleFilter !== 'Tất cả' ||
    colorFilter !== 'Tất cả' ||
    seriesFilter !== 'Tất cả' ||
    searchQuery.trim() !== '';

  const clearFilters = () => {
    setStyleFilter('Tất cả');
    setColorFilter('Tất cả');
    setSeriesFilter('Tất cả');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold text-[#8C64D8]">
            Thư viện {CASE_PRODUCTS.length} mẫu thiết kế Charmorra
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] mt-1">
            Bộ sưu tập ốp lưng
          </h1>
          <p className="text-sm text-[#6B5668] mt-1">
            Hình ảnh xem trước đang hiển thị theo máy {selectedPhone.name}. Nhấn “Thử mẫu này” để vào
            phòng thử.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6B5668] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm tên mẫu hoặc mã SP..."
            className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl bg-white border border-[#EFE2EA] text-sm text-[#241722] placeholder:text-[#6B5668]/70 focus:outline-none focus:border-[#D64D80]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B5668] hover:text-[#241722] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-3xl bg-white border border-[#EFE2EA] p-4 sm:p-5 mb-6 space-y-4">
        {/* Style Filter */}
        <div>
          <span className="text-xs font-semibold text-[#6B5668] block mb-2">Kiểu dáng</span>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={() => setStyleFilter('Tất cả')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                styleFilter === 'Tất cả'
                  ? 'bg-[#241722] text-white'
                  : 'bg-[#F2EEFA] text-[#6B5668] hover:text-[#241722]'
              }`}
            >
              Tất cả
            </button>
            {CASE_STYLES.map((s) => (
              <button
                key={s.style}
                type="button"
                onClick={() => setStyleFilter(s.style)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  styleFilter === s.style
                    ? 'bg-[#D64D80] text-white'
                    : 'bg-[#FCEBF2]/70 text-[#6B5668] hover:text-[#241722]'
                }`}
              >
                {s.style}
              </button>
            ))}
          </div>
        </div>

        {/* Color & Phone Series Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-[#EFE2EA]">
          <div className="md:col-span-8">
            <span className="text-xs font-semibold text-[#6B5668] block mb-2">Màu sắc</span>
            <div className="flex flex-wrap gap-1.5">
              {COLOR_FILTERS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColorFilter(c)}
                  className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    colorFilter === c
                      ? 'bg-[#8C64D8] text-white border-[#8C64D8]'
                      : 'bg-white text-[#6B5668] border-[#EFE2EA] hover:bg-[#F2EEFA]/60'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="series-filter"
              className="text-xs font-semibold text-[#6B5668] block mb-2"
            >
              Dòng điện thoại tương thích
            </label>
            <select
              id="series-filter"
              value={seriesFilter}
              onChange={(e) => setSeriesFilter(e.target.value)}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#EFE2EA] text-xs font-semibold text-[#241722] focus:outline-none focus:border-[#D64D80]"
            >
              <option value="Tất cả">Tất cả dòng máy (iPhone 11–17 & Galaxy)</option>
              {PHONE_SERIES_LIST.map((series) => (
                <option key={series} value={series}>
                  {series}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="flex items-center justify-between pt-2 text-xs">
            <span className="text-[#6B5668]">
              Hiển thị <strong className="text-[#241722]">{filteredProducts.length}</strong> mẫu phù hợp
            </span>
            <button
              type="button"
              onClick={clearFilters}
              className="font-semibold text-[#D64D80] hover:underline cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#EFE2EA] p-10 text-center">
          <p className="text-base font-semibold text-[#241722]">Không tìm thấy mẫu ốp phù hợp</p>
          <p className="text-sm text-[#6B5668] mt-1">
            Hãy thử thay đổi bộ lọc màu sắc hoặc kiểu dáng khác.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 min-h-[44px] px-5 py-2 rounded-xl bg-[#D64D80] text-white text-sm font-semibold cursor-pointer"
          >
            Xem toàn bộ 14 mẫu ốp
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-3xl bg-white border border-[#EFE2EA] p-4 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(36,23,34,0.06)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onTryCase(product.id)}
                  className="w-full rounded-2xl bg-gradient-to-b from-[#FCEBF2]/60 to-[#F2EEFA]/60 py-5 px-3 flex justify-center cursor-pointer relative"
                >
                  <PhoneTryOnRenderer
                    phone={selectedPhone}
                    phoneColor={phoneColor}
                    phoneCase={product}
                    view="back"
                    showShadow={false}
                    className="w-[100px] sm:w-[120px] h-auto"
                  />
                </button>

                <div className="mt-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#6B5668]">
                    <span>{product.sku}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{product.colorFamily}</span>
                  </div>
                  <h2 className="text-sm sm:text-base font-semibold text-[#241722] mt-1 truncate">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#6B5668] mt-0.5 line-clamp-1">{product.subtitle}</p>

                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-sm sm:text-base font-bold text-[#D64D80] tabular-nums">
                      {formatVND(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-[#6B5668] line-through tabular-nums">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => onTryCase(product.id)}
                  className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Thử mẫu này</span>
                </button>

                <button
                  type="button"
                  onClick={() => onAddToCart(product.id, selectedPhone.id, phoneColor.id)}
                  aria-label={`Thêm ${product.name} vào giỏ hàng`}
                  className="min-h-[42px] min-w-[42px] rounded-xl border border-[#EFE2EA] bg-[#F2EEFA]/70 hover:bg-[#E4DBF7] text-[#241722] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#8C64D8]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
