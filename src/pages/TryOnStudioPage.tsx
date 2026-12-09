import React, { useRef, useState } from 'react';
import {
  Check,
  Columns2,
  Download,
  Eye,
  Heart,
  Layers,
  RotateCw,
  ShoppingBag,
  Smartphone,
  Zap,
} from 'lucide-react';
import { CASE_PRODUCTS, CASE_STYLES, formatVND } from '../data/cases';
import { getPhoneColor, PHONE_MODELS } from '../data/phones';
import { CaseStyle, PageRoute, PhoneCaseProduct, PhoneModel } from '../types';
import { exportTryOnToPng } from '../utils/canvasTryOnExport';
import { PhoneTryOnRenderer } from '../components/PhoneTryOnRenderer';

interface TryOnStudioPageProps {
  selectedPhone: PhoneModel;
  selectedPhoneColorId: string;
  selectedCase: PhoneCaseProduct;
  onSelectPhone: (phoneId: string) => void;
  onSelectPhoneColor: (colorId: string) => void;
  onSelectCase: (caseId: string) => void;
  onAddToCart: (caseId: string, phoneId: string, colorId: string) => void;
  onBuyNow: (caseId: string, phoneId: string, colorId: string) => void;
  onNavigate: (page: PageRoute) => void;
  favoriteCaseIds: string[];
  onToggleFavorite: (caseId: string) => void;
}

export const TryOnStudioPage: React.FC<TryOnStudioPageProps> = ({
  selectedPhone,
  selectedPhoneColorId,
  selectedCase,
  onSelectPhone,
  onSelectPhoneColor,
  onSelectCase,
  onAddToCart,
  onBuyNow,
  onNavigate,
  favoriteCaseIds,
  onToggleFavorite,
}) => {
  const [viewAngle, setViewAngle] = useState<'back' | 'front'>('back');
  const [showBarePhone, setShowBarePhone] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([
    selectedCase.id,
    CASE_PRODUCTS.find((c) => c.id !== selectedCase.id)?.id || CASE_PRODUCTS[1].id,
  ]);
  const [styleFilter, setStyleFilter] = useState<CaseStyle | 'Tất cả'>('Tất cả');
  const [quickPhoneSheetOpen, setQuickPhoneSheetOpen] = useState(false);
  const [savingImage, setSavingImage] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const stageSvgRef = useRef<SVGSVGElement | null>(null);
  const pickerSectionRef = useRef<HTMLDivElement | null>(null);

  const phoneColor = getPhoneColor(selectedPhone, selectedPhoneColorId);
  const isFav = favoriteCaseIds.includes(selectedCase.id);

  const filteredCases =
    styleFilter === 'Tất cả'
      ? CASE_PRODUCTS
      : CASE_PRODUCTS.filter((c) => c.style === styleFilter);

  const handleCasePick = (caseId: string) => {
    setShowBarePhone(false);
    if (compareMode) {
      setCompareIds((prev) => {
        if (prev.includes(caseId)) {
          return prev.length > 1 ? prev.filter((id) => id !== caseId) : prev;
        }
        const next = [...prev, caseId];
        return next.length > 3 ? next.slice(next.length - 3) : next;
      });
    }
    onSelectCase(caseId);
  };

  const handleSaveSnapshot = async () => {
    setSavingImage(true);
    const ok = await exportTryOnToPng(
      stageSvgRef.current,
      `charmorra-${selectedPhone.id}-${selectedCase.sku.toLowerCase()}.png`,
      selectedCase.name,
      `${selectedPhone.name} (${phoneColor.name}) · ${formatVND(selectedCase.price)}`
    );
    setSavingImage(false);
    setSaveFeedback(ok ? 'Đã lưu ảnh thử ốp vào thiết bị' : 'Không thể xuất ảnh, vui lòng thử lại');
    setTimeout(() => setSaveFeedback(null), 2600);
  };

  const scrollToCasePicker = () => {
    pickerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-28 lg:pb-12">
      {/* Compact Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-medium text-[#8C64D8]">Phòng thử ốp trực tuyến</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] tracking-tight">
            {selectedPhone.name} · {selectedCase.name}
          </h1>
        </div>

        {/* Studio Mode Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setQuickPhoneSheetOpen(true)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#8C64D8]" />
            <span>Đổi dòng máy</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !compareMode;
              setCompareMode(next);
              if (next && !compareIds.includes(selectedCase.id)) {
                setCompareIds([selectedCase.id, compareIds[0] || CASE_PRODUCTS[1].id]);
              }
            }}
            className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              compareMode
                ? 'bg-[#241722] text-white border-[#241722]'
                : 'bg-white text-[#241722] border-[#EFE2EA] hover:bg-[#FCEBF2]'
            }`}
          >
            <Columns2 className="w-4 h-4" />
            <span>{compareMode ? 'Thoát so sánh' : 'So sánh mẫu'}</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Interactive Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT COLUMN: LIVE TRY-ON STAGE */}
        <div className="lg:col-span-6 xl:col-span-6 lg:sticky lg:top-20">
          <div className="rounded-3xl bg-gradient-to-b from-[#FCEBF2]/65 via-[#FFFDFD] to-[#F2EEFA]/70 border border-[#EFE2EA] p-4 sm:p-6">
            {/* Top Stage Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              {/* View Angle Segmented Control */}
              <div className="inline-flex items-center p-1 rounded-xl bg-white/90 border border-[#EFE2EA]">
                <button
                  type="button"
                  onClick={() => setViewAngle('back')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewAngle === 'back'
                      ? 'bg-[#D64D80] text-white'
                      : 'text-[#6B5668] hover:text-[#241722]'
                  }`}
                >
                  Mặt sau
                </button>
                <button
                  type="button"
                  onClick={() => setViewAngle('front')}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewAngle === 'front'
                      ? 'bg-[#D64D80] text-white'
                      : 'text-[#6B5668] hover:text-[#241722]'
                  }`}
                >
                  Mặt trước
                </button>
              </div>

              <div className="flex items-center gap-2">
                {!compareMode && (
                  <button
                    type="button"
                    onClick={() => setShowBarePhone(!showBarePhone)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      showBarePhone
                        ? 'bg-[#241722] text-white border-[#241722]'
                        : 'bg-white text-[#241722] border-[#EFE2EA] hover:bg-[#F2EEFA]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{showBarePhone ? 'Lắp lại ốp' : 'Xem máy trần'}</span>
                  </button>
                )}

                {!compareMode && (
                  <button
                    type="button"
                    onClick={handleSaveSnapshot}
                    disabled={savingImage}
                    title="Tải ảnh thử ốp PNG"
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white text-[#241722] border border-[#EFE2EA] hover:bg-[#FCEBF2] text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D64D80]" />
                    <span className="hidden sm:inline">{savingImage ? 'Đang lưu...' : 'Lưu ảnh'}</span>
                  </button>
                )}
              </div>
            </div>

            {saveFeedback && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-[#241722] text-white text-xs font-medium text-center">
                {saveFeedback}
              </div>
            )}

            {/* PHONE + CASE CANVAS STAGE */}
            {compareMode ? (
              <div>
                <p className="text-xs text-[#6B5668] text-center mb-3">
                  Đang so sánh {compareIds.length} mẫu trên {selectedPhone.name} · Chọn thêm tối đa 3 mẫu bên dưới
                </p>
                <div
                  className={`grid gap-3 items-end justify-items-center py-2 ${
                    compareIds.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                  }`}
                >
                  {compareIds.map((cId) => {
                    const cItem = CASE_PRODUCTS.find((c) => c.id === cId) || selectedCase;
                    const isPrimary = cItem.id === selectedCase.id;
                    return (
                      <div
                        key={cItem.id}
                        onClick={() => onSelectCase(cItem.id)}
                        className={`w-full rounded-2xl p-2.5 transition-all cursor-pointer border ${
                          isPrimary
                            ? 'bg-white border-[#D64D80] shadow-sm'
                            : 'bg-white/70 border-[#EFE2EA] hover:bg-white'
                        }`}
                      >
                        <div className="flex justify-center">
                          <PhoneTryOnRenderer
                            phone={selectedPhone}
                            phoneColor={phoneColor}
                            phoneCase={cItem}
                            view={viewAngle}
                            className="w-full max-w-[140px] sm:max-w-[165px] h-auto"
                          />
                        </div>
                        <div className="mt-2 text-center">
                          <p className="text-xs font-semibold text-[#241722] truncate">{cItem.name}</p>
                          <p className="text-xs font-semibold text-[#D64D80] tabular-nums">
                            {formatVND(cItem.price)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="relative flex flex-col items-center justify-center py-3 sm:py-5">
                <div className="w-full max-w-[235px] sm:max-w-[265px] transition-transform duration-200">
                  <PhoneTryOnRenderer
                    svgRef={stageSvgRef}
                    phone={selectedPhone}
                    phoneColor={phoneColor}
                    phoneCase={showBarePhone ? null : selectedCase}
                    view={viewAngle}
                    className="w-full h-auto drop-shadow-[0_18px_28px_rgba(36,23,34,0.10)]"
                  />
                </div>

                {/* Live Fit Metadata Strip */}
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#6B5668]">
                  <span>{selectedPhone.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedPhone.screenSize}</span>
                  <span aria-hidden="true">·</span>
                  <span>Màu máy: {phoneColor.name}</span>
                  {selectedCase.magsafe && !showBarePhone && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8C64D8] font-medium">Khớp MagSafe</span>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Phone Color Switcher inside Studio */}
            <div className="mt-4 pt-4 border-t border-[#EFE2EA]">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold text-[#241722]">
                  Màu thân máy ({phoneColor.name})
                </span>
                <span className="text-xs text-[#6B5668]">Thử độ xuyên thấu của ốp</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {selectedPhone.colors.map((color) => {
                  const active = color.id === phoneColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => onSelectPhoneColor(color.id)}
                      title={color.name}
                      aria-label={`Chọn màu máy ${color.name}`}
                      className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border flex items-center gap-2 text-xs transition-all cursor-pointer ${
                        active
                          ? 'border-[#D64D80] bg-white font-semibold text-[#241722] shadow-xs'
                          : 'border-[#EFE2EA] bg-white/60 text-[#6B5668] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: color.backHex }}
                      />
                      <span className="whitespace-nowrap">{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: CASE DETAILS, ACTIONS & LIVE CASE LIBRARY PICKER */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6">
          {/* Active Case Summary & Purchase Actions */}
          <div className="rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B5668]">
                  <span>{selectedCase.sku}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCase.style}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#241722] mt-1">
                  {selectedCase.name}
                </h2>
                <p className="text-sm text-[#6B5668] mt-1">{selectedCase.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(selectedCase.id)}
                aria-label={isFav ? 'Bỏ yêu thích' : 'Lưu vào yêu thích'}
                className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  isFav
                    ? 'bg-[#FCEBF2] border-[#D64D80] text-[#D64D80]'
                    : 'bg-white border-[#EFE2EA] text-[#6B5668] hover:text-[#D64D80]'
                }`}
              >
                <Heart className="w-5 h-5" fill={isFav ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl font-bold text-[#D64D80] tabular-nums">
                {formatVND(selectedCase.price)}
              </span>
              {selectedCase.originalPrice && (
                <span className="text-sm text-[#6B5668] line-through tabular-nums">
                  {formatVND(selectedCase.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#6B5668] leading-relaxed mt-3">{selectedCase.description}</p>

            {/* Technical specs */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#EFE2EA] text-xs">
              <div>
                <span className="text-[#6B5668] block">Chất liệu</span>
                <span className="font-semibold text-[#241722] mt-0.5 block">{selectedCase.material}</span>
              </div>
              <div>
                <span className="text-[#6B5668] block">Bảo vệ & MagSafe</span>
                <span className="font-semibold text-[#241722] mt-0.5 block">
                  {selectedCase.protectionRating} · {selectedCase.magsafe ? 'Có MagSafe' : 'Không MagSafe'}
                </span>
              </div>
            </div>

            {/* Required Primary Studio Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-5">
              <button
                type="button"
                onClick={scrollToCasePicker}
                className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#EFE2EA] bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <RotateCw className="w-4 h-4 text-[#8C64D8]" />
                <span>Chọn mẫu khác</span>
              </button>

              <button
                type="button"
                onClick={() => onAddToCart(selectedCase.id, selectedPhone.id, phoneColor.id)}
                className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D64D80] bg-[#FCEBF2] hover:bg-[#F8D8E6] text-[#241722] text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#D64D80]" />
                <span>Thêm vào giỏ hàng</span>
              </button>

              <button
                type="button"
                onClick={() => onBuyNow(selectedCase.id, selectedPhone.id, phoneColor.id)}
                className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>Đặt mua</span>
              </button>
            </div>
          </div>

          {/* LIVE CASE PICKER LIBRARY */}
          <div ref={pickerSectionRef} className="rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-[#241722]">
                  {compareMode ? 'Chọn 2–3 mẫu để so sánh' : 'Thử nhanh các mẫu ốp Charmorra'}
                </h3>
                <p className="text-xs text-[#6B5668]">
                  Nhấn vào từng mẫu để ghép trực tiếp lên {selectedPhone.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="text-xs font-semibold text-[#D64D80] hover:underline whitespace-nowrap cursor-pointer"
              >
                Xem toàn bộ thư viện
              </button>
            </div>

            {/* Style Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-4">
              <button
                type="button"
                onClick={() => setStyleFilter('Tất cả')}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  styleFilter === 'Tất cả'
                    ? 'bg-[#241722] text-white'
                    : 'bg-[#F2EEFA] text-[#6B5668] hover:text-[#241722]'
                }`}
              >
                Tất cả ({CASE_PRODUCTS.length})
              </button>
              {CASE_STYLES.map((item) => (
                <button
                  key={item.style}
                  type="button"
                  onClick={() => setStyleFilter(item.style)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    styleFilter === item.style
                      ? 'bg-[#D64D80] text-white'
                      : 'bg-[#FCEBF2]/70 text-[#6B5668] hover:text-[#241722]'
                  }`}
                >
                  {item.shortLabel}
                </button>
              ))}
            </div>

            {/* Case Thumbnail Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredCases.map((item) => {
                const isSelected = compareMode
                  ? compareIds.includes(item.id)
                  : item.id === selectedCase.id && !showBarePhone;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCasePick(item.id)}
                    className={`group text-left rounded-2xl p-3 border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'border-[#D64D80] bg-[#FCEBF2]/55 ring-1 ring-[#D64D80]'
                        : 'border-[#EFE2EA] bg-[#FFFDFD] hover:border-[#D8B4C6] hover:bg-[#FCEBF2]/25'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#D64D80] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      </span>
                    )}
                    <div className="flex justify-center py-1">
                      <PhoneTryOnRenderer
                        phone={selectedPhone}
                        phoneColor={phoneColor}
                        phoneCase={item}
                        view="back"
                        showShadow={false}
                        className="w-[74px] h-auto transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-2">
                      <p className="text-xs font-semibold text-[#241722] truncate">{item.name}</p>
                      <div className="flex items-center justify-between gap-1 mt-0.5">
                        <span className="text-xs font-semibold text-[#D64D80] tabular-nums">
                          {formatVND(item.price)}
                        </span>
                        <span className="text-[11px] text-[#6B5668] flex items-center gap-0.5">
                          <Eye className="w-3 h-3" /> Thử
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Phone Switcher Modal / Bottom Sheet */}
      {quickPhoneSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setQuickPhoneSheetOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl max-h-[82vh] flex flex-col overflow-hidden border border-[#EFE2EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1.5 bg-[#E4D5DF] rounded-full mx-auto mt-3 sm:hidden" />
            <div className="px-5 py-4 border-b border-[#EFE2EA] flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#241722]">Chọn nhanh dòng điện thoại</h3>
                <p className="text-xs text-[#6B5668]">Tỷ lệ khung và cụm camera sẽ tự động khớp</p>
              </div>
              <button
                type="button"
                onClick={() => setQuickPhoneSheetOpen(false)}
                className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#6B5668] hover:bg-[#FCEBF2] cursor-pointer"
              >
                Đóng
              </button>
            </div>
            <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PHONE_MODELS.map((p) => {
                const active = p.id === selectedPhone.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onSelectPhone(p.id);
                      setQuickPhoneSheetOpen(false);
                    }}
                    className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D64D80] bg-[#FCEBF2] text-[#241722]'
                        : 'border-[#EFE2EA] bg-white hover:bg-[#F2EEFA]/60 text-[#241722]'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{p.name}</p>
                      <p className="text-xs text-[#6B5668]">
                        {p.brand} · {p.screenSize}
                      </p>
                    </div>
                    {active && <Check className="w-4 h-4 text-[#D64D80] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
