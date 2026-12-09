import React, { useMemo, useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { getPhoneColor, PHONE_MODELS } from '../data/phones';
import { PageRoute, PhoneBrand, PhoneModel, PhoneTier } from '../types';
import { PhoneTryOnRenderer } from '../components/PhoneTryOnRenderer';

interface PhoneSelectorPageProps {
  selectedPhone: PhoneModel;
  selectedPhoneColorId: string;
  onSelectPhone: (phoneId: string) => void;
  onSelectPhoneColor: (colorId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const APPLE_GENERATIONS = [17, 16, 15, 14, 13, 12, 11];

export const PhoneSelectorPage: React.FC<PhoneSelectorPageProps> = ({
  selectedPhone,
  selectedPhoneColorId,
  onSelectPhone,
  onSelectPhoneColor,
  onNavigate,
}) => {
  const [brand, setBrand] = useState<PhoneBrand>(selectedPhone.brand);
  const [tierFilter, setTierFilter] = useState<PhoneTier | 'Tất cả'>('Tất cả');
  const [selectedGen, setSelectedGen] = useState<number | 'Tất cả'>('Tất cả');

  const phoneColor = getPhoneColor(selectedPhone, selectedPhoneColorId);

  const filteredModels = useMemo(() => {
    return PHONE_MODELS.filter((m) => {
      if (m.brand !== brand) return false;
      if (brand === 'Apple' && selectedGen !== 'Tất cả' && m.generation !== selectedGen) {
        return false;
      }
      if (tierFilter !== 'Tất cả' && m.tier !== tierFilter) return false;
      return true;
    });
  }, [brand, selectedGen, tierFilter]);

  const cameraDesc: Record<PhoneModel['cameraLayout'], string> = {
    'dual-vertical': 'Cụm 2 camera đặt dọc đặc trưng',
    'dual-diagonal': 'Cụm 2 camera đặt chéo hiện đại',
    'triple-pro': 'Cụm 3 camera Pro kèm cảm biến LiDAR',
    'bar-17-dual': 'Cụm camera ngang thanh mảnh thế hệ 17',
    'bar-17-pro': 'Thanh camera toàn chiều rộng dòng 17 Pro',
    'samsung-vertical': '3 ống kính xếp dọc tối giản',
    'samsung-ultra': 'Cụm 5 cảm biến Ultra chuyên nghiệp',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12">
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#8C64D8]">Bước 1 · Chuẩn bị thiết bị</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] mt-1">
          Chọn dòng điện thoại của bạn
        </h1>
        <p className="text-sm text-[#6B5668] mt-1">
          Hệ thống sẽ tự động căn chỉnh kích thước thân máy, viền và cụm camera tương ứng khi thử ốp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT: LIVE SELECTED PHONE PREVIEW */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <div className="rounded-3xl bg-gradient-to-b from-[#FCEBF2]/65 via-[#FFFDFD] to-[#F2EEFA]/75 border border-[#EFE2EA] p-6 text-center">
            <div className="flex justify-center py-2">
              <PhoneTryOnRenderer
                phone={selectedPhone}
                phoneColor={phoneColor}
                phoneCase={null}
                view="back"
                className="w-[180px] sm:w-[215px] h-auto"
              />
            </div>

            <div className="mt-4">
              <h2 className="text-xl font-semibold text-[#241722]">{selectedPhone.name}</h2>
              <p className="text-xs text-[#6B5668] mt-1">
                {selectedPhone.brand} · Màn hình {selectedPhone.screenSize} ·{' '}
                {cameraDesc[selectedPhone.cameraLayout]}
              </p>
            </div>

            {/* Device Finish Color Selector */}
            <div className="mt-5 pt-4 border-t border-[#EFE2EA] text-left">
              <p className="text-xs font-semibold text-[#241722] mb-2.5">
                Màu máy thực tế: <span className="text-[#D64D80]">{phoneColor.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedPhone.colors.map((c) => {
                  const active = c.id === phoneColor.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectPhoneColor(c.id)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs flex items-center gap-2 transition-all cursor-pointer ${
                        active
                          ? 'border-[#D64D80] bg-white font-semibold text-[#241722]'
                          : 'border-[#EFE2EA] bg-white/70 text-[#6B5668] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: c.backHex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('tryon')}
              className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Thử ốp trên {selectedPhone.name}</span>
            </button>
          </div>
        </div>

        {/* RIGHT: BRAND, GENERATION, TIER & MODEL SELECTION */}
        <div className="lg:col-span-7 space-y-5">
          {/* Brand Switcher */}
          <div className="rounded-3xl bg-white border border-[#EFE2EA] p-5">
            <p className="text-xs font-semibold text-[#6B5668] mb-3">1. Chọn hãng điện thoại</p>
            <div className="grid grid-cols-2 gap-3">
              {(['Apple', 'Samsung'] as PhoneBrand[]).map((b) => {
                const active = brand === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setBrand(b);
                      setSelectedGen('Tất cả');
                      setTierFilter('Tất cả');
                    }}
                    className={`min-h-[48px] px-4 py-3 rounded-2xl border text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                      active
                        ? 'border-[#D64D80] bg-[#FCEBF2] text-[#241722]'
                        : 'border-[#EFE2EA] bg-white text-[#6B5668] hover:bg-[#F2EEFA]/50'
                    }`}
                  >
                    <span>{b === 'Apple' ? 'Apple iPhone' : 'Samsung Galaxy'}</span>
                    <span className="text-xs font-medium text-[#8C64D8]">
                      {b === 'Apple' ? 'iPhone 11 – 17' : 'S24 – S25'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Generation Filter (Apple 11..17) */}
            {brand === 'Apple' && (
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#6B5668] mb-2.5">
                  2. Lọc theo thế hệ (iPhone 11 đến iPhone 17)
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedGen('Tất cả')}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      selectedGen === 'Tất cả'
                        ? 'bg-[#241722] text-white'
                        : 'bg-[#F2EEFA] text-[#6B5668] hover:text-[#241722]'
                    }`}
                  >
                    Tất cả đời máy
                  </button>
                  {APPLE_GENERATIONS.map((gen) => (
                    <button
                      key={gen}
                      type="button"
                      onClick={() => setSelectedGen(gen)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        selectedGen === gen
                          ? 'bg-[#D64D80] text-white'
                          : 'bg-[#FCEBF2]/70 text-[#6B5668] hover:text-[#241722]'
                      }`}
                    >
                      iPhone {gen}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tier Filter */}
            <div className="mt-5">
              <p className="text-xs font-semibold text-[#6B5668] mb-2.5">
                {brand === 'Apple' ? '3. Phiên bản máy' : '2. Phiên bản máy'}
              </p>
              <div className="flex flex-wrap gap-2">
                {(brand === 'Apple'
                  ? (['Tất cả', 'Thường', 'Pro', 'Pro Max'] as const)
                  : (['Tất cả', 'Thường', 'Ultra'] as const)
                ).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      tierFilter === tier
                        ? 'bg-[#8C64D8] text-white'
                        : 'bg-[#F2EEFA] text-[#6B5668] hover:text-[#241722]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Model Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {filteredModels.map((model) => {
              const isSelected = model.id === selectedPhone.id;
              const previewColor = getPhoneColor(model, model.defaultColorId);
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => onSelectPhone(model.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'border-[#D64D80] bg-[#FCEBF2]/65 ring-1 ring-[#D64D80]'
                      : 'border-[#EFE2EA] bg-white hover:border-[#D8B4C6] hover:bg-[#FCEBF2]/20'
                  }`}
                >
                  <div className="w-12 shrink-0 flex justify-center">
                    <PhoneTryOnRenderer
                      phone={model}
                      phoneColor={previewColor}
                      phoneCase={null}
                      view="back"
                      showShadow={false}
                      className="w-11 h-auto"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-sm font-semibold text-[#241722] truncate">{model.name}</p>
                      {isSelected && <Check className="w-4 h-4 text-[#D64D80] shrink-0" />}
                    </div>
                    <p className="text-xs text-[#6B5668] mt-0.5">
                      {model.tier} · {model.screenSize}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
