import React, { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
} from 'lucide-react';
import { formatVND, getCaseById } from '../data/cases';
import { getPhoneById, getPhoneColor } from '../data/phones';
import { CartItem, OrderRecord, PageRoute, UserAccount } from '../types';
import { PhoneTryOnRenderer } from '../components/PhoneTryOnRenderer';

interface CartPageProps {
  cart: CartItem[];
  account: UserAccount;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onPlaceOrder: (order: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>) => OrderRecord;
  onNavigate: (page: PageRoute) => void;
  onTryCombination: (caseId: string, phoneId: string, colorId: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  account,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
  onTryCombination,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [customerName, setCustomerName] = useState(account.loggedIn ? account.name : '');
  const [customerPhone, setCustomerPhone] = useState(account.loggedIn ? account.phone : '');
  const [shippingAddress, setShippingAddress] = useState(account.loggedIn ? account.address : '');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Chuyển khoản'>('COD');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = cart.reduce((sum, item) => {
    const product = getCaseById(item.caseId);
    return sum + product.price * item.quantity;
  }, 0);

  const discountAmount = appliedPromo === 'CHARMORRA15' ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const shippingFee = subtotal === 0 || afterDiscount >= 350000 ? 0 : 25000;
  const totalAmount = afterDiscount + shippingFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'CHARMORRA15') {
      setAppliedPromo('CHARMORRA15');
      setPromoError(null);
    } else {
      setPromoError('Mã ưu đãi không hợp lệ. Thử nhập CHARMORRA15 để giảm 15%.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      setFormError('Vui lòng điền đầy đủ họ tên, số điện thoại và địa chỉ nhận hàng.');
      return;
    }

    const orderItems = cart.map((item) => {
      const c = getCaseById(item.caseId);
      const p = getPhoneById(item.phoneId);
      const col = getPhoneColor(p, item.phoneColorId);
      return {
        caseId: c.id,
        caseName: c.name,
        sku: c.sku,
        phoneName: p.name,
        phoneColorName: col.name,
        unitPrice: c.price,
        quantity: item.quantity,
      };
    });

    const created = onPlaceOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: shippingAddress.trim(),
      paymentMethod,
      promoCode: appliedPromo || undefined,
      discountAmount,
      shippingFee,
      totalAmount,
      items: orderItems,
    });

    setConfirmedOrder(created);
    setShowCheckoutForm(false);
    setFormError(null);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-8 pb-28 lg:pb-12">
        <div className="rounded-3xl bg-white border border-[#EFE2EA] p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FCEBF2] text-[#D64D80] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <p className="text-xs font-semibold text-[#8C64D8]">Đặt hàng thành công</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] mt-1">
            Đơn hàng #{confirmedOrder.id} đã được xác nhận
          </h1>
          <p className="text-sm text-[#6B5668] mt-2">
            Charmorra đang chuẩn bị đóng gói sản phẩm và sẽ liên hệ qua số{' '}
            <strong className="text-[#241722]">{confirmedOrder.customerPhone}</strong> trước khi giao.
          </p>

          <div className="mt-6 rounded-2xl bg-[#FDF8FA] border border-[#EFE2EA] p-4 text-left space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B5668]">Người nhận</span>
              <span className="font-semibold text-[#241722]">{confirmedOrder.customerName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#6B5668] shrink-0">Địa chỉ</span>
              <span className="font-medium text-[#241722] text-right">
                {confirmedOrder.shippingAddress}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B5668]">Thanh toán</span>
              <span className="font-semibold text-[#241722]">{confirmedOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EFE2EA]">
              <span className="font-semibold text-[#241722]">Tổng thanh toán</span>
              <span className="font-bold text-[#D64D80] tabular-nums">
                {formatVND(confirmedOrder.totalAmount)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('account');
              }}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#EFE2EA] bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-sm font-semibold cursor-pointer"
            >
              Xem lịch sử đơn hàng
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onNavigate('catalog');
              }}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold cursor-pointer"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12">
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#8C64D8]">Giỏ hàng Charmorra</p>
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] mt-1">
          Sản phẩm đã chọn ({cart.reduce((s, i) => s + i.quantity, 0)})
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#EFE2EA] p-8 sm:p-12 text-center max-w-xl mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-[#FCEBF2] text-[#D64D80] flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-semibold text-[#241722]">Giỏ hàng của bạn đang trống</h2>
          <p className="text-sm text-[#6B5668] mt-1.5">
            Hãy vào phòng thử ốp hoặc thư viện sản phẩm để chọn mẫu ốp vừa ý nhất cho chiếc điện
            thoại của bạn.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => onNavigate('tryon')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Mở phòng thử ốp</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-sm font-semibold cursor-pointer"
            >
              Xem thư viện ốp lưng
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: CART ITEMS */}
          <div className="lg:col-span-7 space-y-3.5">
            {cart.map((item) => {
              const product = getCaseById(item.caseId);
              const phone = getPhoneById(item.phoneId);
              const phoneColor = getPhoneColor(phone, item.phoneColorId);

              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white border border-[#EFE2EA] p-4 sm:p-5 flex gap-4 items-center"
                >
                  <button
                    type="button"
                    onClick={() => onTryCombination(product.id, phone.id, phoneColor.id)}
                    title="Xem lại trong phòng thử ốp"
                    className="w-20 sm:w-24 shrink-0 rounded-2xl bg-gradient-to-b from-[#FCEBF2]/65 to-[#F2EEFA]/65 py-3 px-2 flex justify-center cursor-pointer"
                  >
                    <PhoneTryOnRenderer
                      phone={phone}
                      phoneColor={phoneColor}
                      phoneCase={product}
                      view="back"
                      showShadow={false}
                      className="w-12 sm:w-14 h-auto"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#6B5668]">
                          {product.sku} · {product.style}
                        </p>
                        <h3 className="text-base font-semibold text-[#241722] truncate">
                          {product.name}
                        </h3>
                        <p className="text-xs font-medium text-[#8C64D8] mt-0.5">
                          Dòng máy: {phone.name} ({phoneColor.name})
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Xóa ${product.name}`}
                        className="min-h-[40px] min-w-[40px] rounded-xl text-[#6B5668] hover:text-[#D64D80] hover:bg-[#FCEBF2] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-4">
                      {/* Quantity Steppers */}
                      <div className="inline-flex items-center rounded-xl border border-[#EFE2EA] bg-[#FFFDFD]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label="Giảm số lượng"
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center text-[#241722] hover:bg-[#FCEBF2] rounded-l-xl cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label="Tăng số lượng"
                          className="min-h-[38px] min-w-[38px] flex items-center justify-center text-[#241722] hover:bg-[#FCEBF2] rounded-r-xl cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-base font-bold text-[#D64D80] tabular-nums">
                        {formatVND(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: SUMMARY & CHECKOUT */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-[#241722] mb-4">Tóm tắt đơn hàng</h2>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-[#6B5668] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Mã giảm giá (vd: CHARMORRA15)"
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl border border-[#EFE2EA] text-xs font-medium text-[#241722] focus:outline-none focus:border-[#D64D80]"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  Áp dụng
                </button>
              </form>

              {promoError && <p className="text-xs text-[#D64D80] mb-3">{promoError}</p>}
              {appliedPromo && (
                <div className="mb-3 px-3 py-2 rounded-xl bg-[#FCEBF2] text-xs font-medium text-[#241722] flex items-center justify-between">
                  <span>Đã áp dụng mã {appliedPromo} (-15%)</span>
                  <button
                    type="button"
                    onClick={() => setAppliedPromo(null)}
                    className="text-[#D64D80] font-semibold cursor-pointer"
                  >
                    Bỏ
                  </button>
                </div>
              )}

              <div className="space-y-2.5 text-sm border-t border-[#EFE2EA] pt-4">
                <div className="flex justify-between text-[#6B5668]">
                  <span>Tạm tính</span>
                  <span className="font-medium text-[#241722] tabular-nums">
                    {formatVND(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#D64D80]">
                    <span>Giảm giá ({appliedPromo})</span>
                    <span className="font-semibold tabular-nums">-{formatVND(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6B5668]">
                  <span>Phí vận chuyển</span>
                  <span className="font-medium text-[#241722] tabular-nums">
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                {shippingFee > 0 && (
                  <p className="text-xs text-[#8C64D8]">
                    Mua thêm {formatVND(350000 - afterDiscount)} để được miễn phí vận chuyển.
                  </p>
                )}
                <div className="flex justify-between items-baseline pt-3 border-t border-[#EFE2EA]">
                  <span className="text-base font-semibold text-[#241722]">Tổng thanh toán</span>
                  <span className="text-xl font-bold text-[#D64D80] tabular-nums">
                    {formatVND(totalAmount)}
                  </span>
                </div>
              </div>

              {!showCheckoutForm ? (
                <button
                  type="button"
                  onClick={() => setShowCheckoutForm(true)}
                  className="mt-5 w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Tiến hành đặt hàng
                </button>
              ) : (
                <form onSubmit={handleCheckoutSubmit} className="mt-5 pt-5 border-t border-[#EFE2EA] space-y-3">
                  <h3 className="text-sm font-semibold text-[#241722]">Thông tin giao hàng</h3>

                  <div>
                    <label className="text-xs font-medium text-[#6B5668] block mb-1">
                      Họ và tên người nhận
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nguyễn Ngọc Bảo Trân"
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#6B5668] block mb-1">
                      Số điện thoại
                    </label>
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0901 234 567"
                      className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#6B5668] block mb-1">
                      Địa chỉ nhận hàng
                    </label>
                    <textarea
                      rows={2}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                      className="w-full px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-medium text-[#6B5668] block mb-1.5">
                      Phương thức thanh toán
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['COD', 'Chuyển khoản'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                            paymentMethod === method
                              ? 'border-[#D64D80] bg-[#FCEBF2] text-[#241722]'
                              : 'border-[#EFE2EA] bg-white text-[#6B5668]'
                          }`}
                        >
                          {method === 'COD' ? 'Thanh toán COD' : 'Chuyển khoản nhanh'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {formError && <p className="text-xs text-[#D64D80]">{formError}</p>}

                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowCheckoutForm(false)}
                      className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#EFE2EA] text-xs font-semibold text-[#6B5668] cursor-pointer"
                    >
                      Quay lại
                    </button>
                    <button
                      type="submit"
                      className="flex-1 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold cursor-pointer"
                    >
                      Xác nhận đặt hàng · {formatVND(totalAmount)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
