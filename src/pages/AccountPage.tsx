import React, { useState } from 'react';
import { Heart, LogOut, Package, Sparkles, User } from 'lucide-react';
import { formatVND, getCaseById } from '../data/cases';
import { getPhoneById, PHONE_MODELS } from '../data/phones';
import { OrderRecord, UserAccount } from '../types';

interface AccountPageProps {
  account: UserAccount;
  orders: OrderRecord[];
  favoriteCaseIds: string[];
  onSaveAccount: (next: UserAccount) => void;
  onLogout: () => void;
  onTryCase: (caseId: string) => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  account,
  orders,
  favoriteCaseIds,
  onSaveAccount,
  onLogout,
  onTryCase,
}) => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [nameInput, setNameInput] = useState(account.name || '');
  const [emailInput, setEmailInput] = useState(account.email || '');
  const [phoneInput, setPhoneInput] = useState(account.phone || '');
  const [addressInput, setAddressInput] = useState(account.address || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim() || !passwordInput.trim()) {
      setAuthError('Vui lòng nhập email và mật khẩu.');
      return;
    }
    if (authMode === 'register' && !nameInput.trim()) {
      setAuthError('Vui lòng nhập họ tên để tạo tài khoản.');
      return;
    }

    onSaveAccount({
      name: nameInput.trim() || 'Bảo Trân',
      email: emailInput.trim(),
      phone: phoneInput.trim() || '0908 112 233',
      address: addressInput.trim() || 'Quận 1, TP. Hồ Chí Minh',
      favoritePhoneId: account.favoritePhoneId || 'iphone-16-pro',
      loggedIn: true,
    });
    setAuthError(null);
  };

  const handleDemoLogin = () => {
    onSaveAccount({
      name: 'Nguyễn Ngọc Bảo Trân',
      email: 'baotran@charmorra.vn',
      phone: '0908 312 889',
      address: '128 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM',
      favoritePhoneId: account.favoritePhoneId || 'iphone-16-pro',
      loggedIn: true,
    });
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAccount({
      ...account,
      name: nameInput.trim() || account.name,
      phone: phoneInput.trim() || account.phone,
      address: addressInput.trim() || account.address,
    });
    setProfileSavedMsg('Đã cập nhật thông tin tài khoản');
    setTimeout(() => setProfileSavedMsg(null), 2200);
  };

  if (!account.loggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 pt-8 pb-28 lg:pb-12">
        <div className="rounded-3xl bg-white border border-[#EFE2EA] p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#FCEBF2] text-[#D64D80] flex items-center justify-center mx-auto mb-3">
              <User className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-semibold text-[#241722]">Tài khoản Charmorra</h1>
            <p className="text-xs text-[#6B5668] mt-1">
              Lưu dòng máy yêu thích, mẫu ốp đã thử và theo dõi lịch sử đơn hàng
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F2EEFA] mb-5">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError(null);
              }}
              className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                authMode === 'login' ? 'bg-white text-[#241722] shadow-xs' : 'text-[#6B5668]'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError(null);
              }}
              className={`min-h-[38px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                authMode === 'register' ? 'bg-white text-[#241722] shadow-xs' : 'text-[#6B5668]'
              }`}
            >
              Đăng ký
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3.5">
            {authMode === 'register' && (
              <div>
                <label className="text-xs font-medium text-[#6B5668] block mb-1">Họ và tên</label>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Nguyễn Ngọc Bảo Trân"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">Email</label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="email@cuaban.com"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
              />
            </div>

            {authMode === 'register' && (
              <div>
                <label className="text-xs font-medium text-[#6B5668] block mb-1">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="0908 112 233"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">Mật khẩu</label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
              />
            </div>

            {authError && <p className="text-xs text-[#D64D80]">{authError}</p>}

            <button
              type="submit"
              className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {authMode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-[#EFE2EA] text-center">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#F2EEFA] hover:bg-[#E4DBF7] text-[#241722] text-xs font-semibold cursor-pointer"
            >
              Đăng nhập nhanh bằng tài khoản mẫu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-28 lg:pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-semibold text-[#8C64D8]">Thành viên Charmorra</p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#241722] mt-1">
            Xin chào, {account.name}
          </h1>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="self-start sm:self-auto min-h-[42px] px-4 py-2 rounded-xl border border-[#EFE2EA] bg-white hover:bg-[#FCEBF2] text-xs font-semibold text-[#6B5668] hover:text-[#241722] inline-flex items-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Đăng xuất</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* LEFT: CUSTOMER PROFILE INFO */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-[#241722] mb-4">Thông tin khách hàng</h2>
          <form onSubmit={handleProfileSave} className="space-y-3.5">
            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">Họ và tên</label>
              <input
                type="text"
                value={nameInput || account.name}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">Email</label>
              <input
                type="email"
                value={account.email}
                disabled
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] bg-[#FDF8FA] text-sm text-[#6B5668]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">Số điện thoại</label>
              <input
                type="tel"
                value={phoneInput || account.phone}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">
                Địa chỉ giao hàng mặc định
              </label>
              <textarea
                rows={2}
                value={addressInput || account.address}
                onChange={(e) => setAddressInput(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm focus:outline-none focus:border-[#D64D80]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-[#6B5668] block mb-1">
                Dòng điện thoại đang sử dụng
              </label>
              <select
                value={account.favoritePhoneId}
                onChange={(e) =>
                  onSaveAccount({ ...account, favoritePhoneId: e.target.value })
                }
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#EFE2EA] text-sm bg-white focus:outline-none focus:border-[#D64D80]"
              >
                {PHONE_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.screenSize})
                  </option>
                ))}
              </select>
            </div>

            {profileSavedMsg && (
              <p className="text-xs font-semibold text-[#8C64D8]">{profileSavedMsg}</p>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#241722] hover:bg-[#3A2737] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Lưu thay đổi
            </button>
          </form>
        </div>

        {/* RIGHT: ORDER HISTORY & SAVED FAVORITES */}
        <div className="lg:col-span-7 space-y-6">
          {/* Favorites */}
          <div className="rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-[#241722] flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#D64D80]" />
                <span>Mẫu ốp yêu thích ({favoriteCaseIds.length})</span>
              </h2>
            </div>

            {favoriteCaseIds.length === 0 ? (
              <p className="text-sm text-[#6B5668]">
                Bạn chưa lưu mẫu ốp nào. Nhấn biểu tượng trái tim trong Phòng thử ốp để lưu lại.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {favoriteCaseIds.map((cId) => {
                  const c = getCaseById(cId);
                  return (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-[#EFE2EA] p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#241722] truncate">{c.name}</p>
                        <p className="text-xs text-[#D64D80] font-semibold tabular-nums">
                          {formatVND(c.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onTryCase(c.id)}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FCEBF2] hover:bg-[#F8D8E6] text-[#241722] text-xs font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#D64D80]" />
                        <span>Thử lại</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Order History */}
          <div className="rounded-3xl bg-white border border-[#EFE2EA] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[#241722] flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-[#8C64D8]" />
              <span>Lịch sử đơn hàng ({orders.length})</span>
            </h2>

            {orders.length === 0 ? (
              <p className="text-sm text-[#6B5668]">Bạn chưa có đơn hàng nào tại Charmorra.</p>
            ) : (
              <div className="space-y-3.5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-[#EFE2EA] bg-[#FDF8FA]/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFE2EA]">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold text-[#241722]">#{order.id}</span>
                        <span className="text-[#6B5668]" aria-hidden="true">·</span>
                        <span className="text-[#6B5668]">{order.createdAt}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#8C64D8]">{order.status}</span>
                    </div>

                    <div className="mt-3 space-y-2">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${order.id}-${idx}`}
                          className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-[#241722] truncate">
                              {item.caseName} × {item.quantity}
                            </p>
                            <p className="text-xs text-[#6B5668]">
                              {item.phoneName} ({item.phoneColorName})
                            </p>
                          </div>
                          <span className="font-semibold text-[#241722] tabular-nums shrink-0">
                            {formatVND(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#EFE2EA] flex items-center justify-between text-sm">
                      <span className="text-xs text-[#6B5668]">
                        {order.paymentMethod} · Máy mặc định:{' '}
                        {getPhoneById(account.favoritePhoneId).name}
                      </span>
                      <span className="font-bold text-[#D64D80] tabular-nums">
                        {formatVND(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
