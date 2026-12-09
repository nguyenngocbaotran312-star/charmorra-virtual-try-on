import { useEffect, useState } from 'react';
import {
  Grid,
  Home,
  ShoppingBag,
  Smartphone,
  Sparkles,
  User,
} from 'lucide-react';
import { CASE_PRODUCTS, getCaseById } from './data/cases';
import { getPhoneById } from './data/phones';
import { AccountPage } from './pages/AccountPage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { HomePage } from './pages/HomePage';
import { PhoneSelectorPage } from './pages/PhoneSelectorPage';
import { TryOnStudioPage } from './pages/TryOnStudioPage';
import {
  CartItem,
  CaseStyle,
  OrderRecord,
  PageRoute,
  UserAccount,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'CM-202612',
    createdAt: '05/12/2026',
    customerName: 'Nguyễn Ngọc Bảo Trân',
    customerPhone: '0908 312 889',
    shippingAddress: '128 Nguyễn Huệ, Quận 1, TP.HCM',
    paymentMethod: 'COD',
    discountAmount: 0,
    shippingFee: 0,
    totalAmount: 630000,
    status: 'Đang giao hàng',
    items: [
      {
        caseId: 'cm-cute-coquette-bow',
        caseName: 'Coquette Ribbon Bow',
        sku: 'CM-CUT-07',
        phoneName: 'iPhone 16 Pro',
        phoneColorName: 'Titan Hồng Phấn',
        unitPrice: 340000,
        quantity: 1,
      },
      {
        caseId: 'cm-clear-crystal',
        caseName: 'Crystal Aura MagSafe',
        sku: 'CM-CLR-01',
        phoneName: 'iPhone 16 Pro',
        phoneColorName: 'Titan Trắng',
        unitPrice: 290000,
        quantity: 1,
      },
    ],
  },
];

const DEFAULT_ACCOUNT: UserAccount = {
  name: 'Nguyễn Ngọc Bảo Trân',
  email: 'baotran@charmorra.vn',
  phone: '0908 312 889',
  address: '128 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM',
  favoritePhoneId: 'iphone-16-pro',
  loggedIn: false,
};

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');

  const [selectedPhoneId, setSelectedPhoneId] = useState<string>(() =>
    readStorage('charmorra_phone_id', 'iphone-16-pro')
  );
  const [selectedPhoneColorId, setSelectedPhoneColorId] = useState<string>(() =>
    readStorage('charmorra_phone_color_id', 'rose-titanium')
  );
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() =>
    readStorage('charmorra_case_id', CASE_PRODUCTS[6].id)
  );
  const [catalogStyleFilter, setCatalogStyleFilter] = useState<CaseStyle | 'Tất cả'>('Tất cả');

  const [cart, setCart] = useState<CartItem[]>(() => readStorage('charmorra_cart', []));
  const [account, setAccount] = useState<UserAccount>(() =>
    readStorage('charmorra_account', DEFAULT_ACCOUNT)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage('charmorra_orders', DEFAULT_ORDERS)
  );
  const [favoriteCaseIds, setFavoriteCaseIds] = useState<string[]>(() =>
    readStorage('charmorra_favorites', ['cm-cute-coquette-bow', 'cm-y2k-chrome-star'])
  );

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('charmorra_phone_id', JSON.stringify(selectedPhoneId));
  }, [selectedPhoneId]);

  useEffect(() => {
    localStorage.setItem('charmorra_phone_color_id', JSON.stringify(selectedPhoneColorId));
  }, [selectedPhoneColorId]);

  useEffect(() => {
    localStorage.setItem('charmorra_case_id', JSON.stringify(selectedCaseId));
  }, [selectedCaseId]);

  useEffect(() => {
    localStorage.setItem('charmorra_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('charmorra_account', JSON.stringify(account));
  }, [account]);

  useEffect(() => {
    localStorage.setItem('charmorra_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('charmorra_favorites', JSON.stringify(favoriteCaseIds));
  }, [favoriteCaseIds]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const selectedPhone = getPhoneById(selectedPhoneId);
  const selectedCase = getCaseById(selectedCaseId);
  const totalCartItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  const navigateTo = (next: PageRoute) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPhone = (phoneId: string) => {
    const phone = getPhoneById(phoneId);
    setSelectedPhoneId(phone.id);
    const hasCurrentColor = phone.colors.some((c) => c.id === selectedPhoneColorId);
    if (!hasCurrentColor) {
      setSelectedPhoneColorId(phone.defaultColorId);
    }
    showToast(`Đã chọn ${phone.name}`);
  };

  const handleTryCase = (caseId: string) => {
    setSelectedCaseId(caseId);
    navigateTo('tryon');
  };

  const handleTryCombination = (caseId: string, phoneId: string, colorId: string) => {
    setSelectedCaseId(caseId);
    setSelectedPhoneId(phoneId);
    setSelectedPhoneColorId(colorId);
    navigateTo('tryon');
  };

  const handleAddToCart = (caseId: string, phoneId: string, colorId: string) => {
    const c = getCaseById(caseId);
    const p = getPhoneById(phoneId);
    const itemKey = `${caseId}__${phoneId}__${colorId}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemKey);
      if (existing) {
        return prev.map((i) => (i.id === itemKey ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { id: itemKey, caseId, phoneId, phoneColorId: colorId, quantity: 1 }];
    });
    showToast(`Đã thêm ${c.name} (${p.name}) vào giỏ hàng`);
  };

  const handleBuyNow = (caseId: string, phoneId: string, colorId: string) => {
    handleAddToCart(caseId, phoneId, colorId);
    navigateTo('cart');
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handlePlaceOrder = (
    orderData: Omit<OrderRecord, 'id' | 'createdAt' | 'status'>
  ): OrderRecord => {
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;
    const newOrder: OrderRecord = {
      ...orderData,
      id: `CM-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: dateStr,
      status: 'Đã xác nhận',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleToggleFavorite = (caseId: string) => {
    setFavoriteCaseIds((prev) =>
      prev.includes(caseId) ? prev.filter((id) => id !== caseId) : [...prev, caseId]
    );
  };

  const handleFilterCatalogByStyle = (style: CaseStyle) => {
    setCatalogStyleFilter(style);
    navigateTo('catalog');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFD] text-[#241722]">
      {/* DESKTOP TOP BAR (3-Zone Contract) */}
      <header className="hidden lg:block sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#EFE2EA]">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-editorial text-2xl font-bold tracking-tight text-[#241722] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Charmorra
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="flex items-center gap-7 text-sm font-medium text-[#6B5668]">
            {[
              { id: 'home', label: 'Trang chủ' },
              { id: 'phones', label: 'Chọn điện thoại' },
              { id: 'tryon', label: 'Thử ốp' },
              { id: 'catalog', label: 'Sản phẩm' },
              { id: 'account', label: 'Tài khoản' },
            ].map((nav) => {
              const active = page === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => {
                    if (nav.id === 'catalog') setCatalogStyleFilter('Tất cả');
                    navigateTo(nav.id as PageRoute);
                  }}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 cursor-pointer ${
                    active
                      ? 'text-[#D64D80] border-[#D64D80] font-semibold'
                      : 'border-transparent hover:text-[#241722]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('cart')}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#D64D80] hover:bg-[#BE3B6C] text-white text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Giỏ hàng ({totalCartItems})</span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE COMPACT TOP BAR (48px) */}
      <header className="lg:hidden sticky top-0 z-40 h-12 bg-white/92 backdrop-blur-md border-b border-[#EFE2EA] px-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigateTo('home')}
          className="font-editorial text-xl font-bold text-[#241722] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Charmorra
        </button>

        <button
          type="button"
          onClick={() => navigateTo('phones')}
          className="min-h-[36px] px-3 py-1 rounded-xl bg-[#F2EEFA] text-[#241722] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#8C64D8]" />
          <span className="max-w-[135px] truncate">{selectedPhone.name}</span>
        </button>
      </header>

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            selectedPhone={selectedPhone}
            selectedPhoneColorId={selectedPhoneColorId}
            onNavigate={navigateTo}
            onTryCase={handleTryCase}
            onFilterCatalogByStyle={handleFilterCatalogByStyle}
            onAddToCart={handleAddToCart}
          />
        )}

        {page === 'phones' && (
          <PhoneSelectorPage
            selectedPhone={selectedPhone}
            selectedPhoneColorId={selectedPhoneColorId}
            onSelectPhone={handleSelectPhone}
            onSelectPhoneColor={setSelectedPhoneColorId}
            onNavigate={navigateTo}
          />
        )}

        {page === 'catalog' && (
          <CatalogPage
            key={catalogStyleFilter}
            selectedPhone={selectedPhone}
            selectedPhoneColorId={selectedPhoneColorId}
            initialStyleFilter={catalogStyleFilter}
            onTryCase={handleTryCase}
            onAddToCart={handleAddToCart}
          />
        )}

        {page === 'tryon' && (
          <TryOnStudioPage
            selectedPhone={selectedPhone}
            selectedPhoneColorId={selectedPhoneColorId}
            selectedCase={selectedCase}
            onSelectPhone={handleSelectPhone}
            onSelectPhoneColor={setSelectedPhoneColorId}
            onSelectCase={setSelectedCaseId}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onNavigate={navigateTo}
            favoriteCaseIds={favoriteCaseIds}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {page === 'cart' && (
          <CartPage
            cart={cart}
            account={account}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={navigateTo}
            onTryCombination={handleTryCombination}
          />
        )}

        {page === 'account' && (
          <AccountPage
            account={account}
            orders={orders}
            favoriteCaseIds={favoriteCaseIds}
            onSaveAccount={setAccount}
            onLogout={() => setAccount((prev) => ({ ...prev, loggedIn: false }))}
            onTryCase={handleTryCase}
          />
        )}
      </main>

      {/* DESKTOP FOOTER */}
      <footer className="hidden lg:block border-t border-[#EFE2EA] bg-[#FDF8FA] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B5668]">
          <div className="flex items-center gap-3">
            <span className="font-editorial text-base font-semibold text-[#241722]">Charmorra</span>
            <span aria-hidden="true">·</span>
            <span>Ốp lưng thiết kế & Phòng thử ốp trực tuyến</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigateTo('phones')}
              className="hover:text-[#241722] cursor-pointer"
            >
              Chọn dòng máy
            </button>
            <button
              type="button"
              onClick={() => navigateTo('tryon')}
              className="hover:text-[#241722] cursor-pointer"
            >
              Phòng thử ốp
            </button>
            <button
              type="button"
              onClick={() => navigateTo('catalog')}
              className="hover:text-[#241722] cursor-pointer"
            >
              Thư viện sản phẩm
            </button>
            <span>© 2026 Charmorra</span>
          </div>
        </div>
      </footer>

      {/* TOAST FEEDBACK */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#241722] text-white text-xs font-semibold shadow-lg whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      {/* MOBILE FIXED BOTTOM NAVIGATION BAR (5 TABS: Trang chủ, Thử ốp, Sản phẩm, Giỏ hàng, Tài khoản) */}
      <nav
        aria-label="Điều hướng chính"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EFE2EA] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-[60px]">
          {[
            { id: 'home', label: 'Trang chủ', icon: Home },
            { id: 'tryon', label: 'Thử ốp', icon: Sparkles },
            { id: 'catalog', label: 'Sản phẩm', icon: Grid },
            { id: 'cart', label: 'Giỏ hàng', icon: ShoppingBag, badge: totalCartItems },
            { id: 'account', label: 'Tài khoản', icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = page === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (tab.id === 'catalog') setCatalogStyleFilter('Tất cả');
                  navigateTo(tab.id as PageRoute);
                }}
                className={`relative h-full flex flex-col items-center justify-center transition-colors cursor-pointer ${
                  active ? 'text-[#D64D80]' : 'text-[#6B5668]'
                }`}
              >
                <div className="relative">
                  <Icon className="w-[21px] h-[21px]" strokeWidth={active ? 2.2 : 1.75} />
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D64D80] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className={`text-[10px] mt-1 tracking-tight whitespace-nowrap ${active ? 'font-semibold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
