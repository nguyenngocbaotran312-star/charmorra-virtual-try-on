export type PageRoute = 'home' | 'phones' | 'catalog' | 'tryon' | 'cart' | 'account';

export type PhoneBrand = 'Apple' | 'Samsung';

export type PhoneTier = 'Thường' | 'Pro' | 'Pro Max' | 'Ultra';

export type CameraLayout =
  | 'dual-vertical'
  | 'dual-diagonal'
  | 'triple-pro'
  | 'bar-17-dual'
  | 'bar-17-pro'
  | 'samsung-vertical'
  | 'samsung-ultra';

export type FrontCutout = 'notch-wide' | 'notch-narrow' | 'dynamic-island' | 'punch-hole';

export interface PhoneColorOption {
  id: string;
  name: string;
  backHex: string;
  frameHex: string;
  cameraIslandHex: string;
  logoHex: string;
}

export interface PhoneModel {
  id: string;
  brand: PhoneBrand;
  series: string; // e.g., "iPhone 16", "iPhone 17", "Galaxy S25"
  generation: number; // 11..17 for Apple, 24..25 for Samsung
  name: string; // e.g., "iPhone 16 Pro Max"
  tier: PhoneTier;
  screenSize: string; // e.g., "6.9 inch"
  widthRatio: number; // relative SVG width baseline (around 240-264)
  heightRatio: number; // relative SVG height baseline (around 490-544)
  cornerRadius: number;
  cameraLayout: CameraLayout;
  cameraIslandScale: number; // scale relative to body
  frontCutout: FrontCutout;
  defaultColorId: string;
  colors: PhoneColorOption[];
}

export type CaseStyle =
  | 'Ốp trong suốt'
  | 'Ốp màu hồng pastel'
  | 'Ốp tím pastel'
  | 'Ốp họa tiết dễ thương'
  | 'Ốp phong cách tối giản'
  | 'Ốp thời trang Y2K';

export type CaseColorFamily =
  | 'Trong suốt'
  | 'Hồng pastel'
  | 'Tím nhạt'
  | 'Trắng kem'
  | 'Bạc Y2K'
  | 'Đen khói';

export type CasePatternId =
  | 'crystal-clear'
  | 'frosted-aurora'
  | 'silicone-matte'
  | 'coquette-bows'
  | 'strawberry-milk'
  | 'cloud-tulip'
  | 'lavender-butterfly'
  | 'y2k-chrome-star'
  | 'y2k-cyber-heart'
  | 'minimal-ribbed'
  | 'minimal-pearl-frame'
  | 'teddy-daisy'
  | 'lilac-gradient'
  | 'rose-quartz-marble';

export interface CaseVisualConfig {
  baseFill: string;
  secondaryFill: string;
  backOpacity: number; // 0.14 for clear, 0.96 for opaque silicone
  bumperColor: string;
  bumperOpacity: number;
  cameraBezelColor: string;
  magsafeRingColor: string | null;
  patternId: CasePatternId;
  finish: 'glossy' | 'matte' | 'frosted' | 'iridescent';
  accentTextColor: string;
}

export interface PhoneCaseProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  style: CaseStyle;
  colorFamily: CaseColorFamily;
  price: number;
  originalPrice?: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  material: string;
  protectionRating: string;
  magsafe: boolean;
  compatibleSeries: string[]; // e.g. ["iPhone 11", ..., "iPhone 17"]
  description: string;
  studioImage: string;
  visual: CaseVisualConfig;
}

export interface CartItem {
  id: string; // unique key: `${caseId}__${phoneId}__${phoneColorId}`
  caseId: string;
  phoneId: string;
  phoneColorId: string;
  quantity: number;
}

export interface UserAccount {
  name: string;
  email: string;
  phone: string;
  address: string;
  favoritePhoneId: string;
  loggedIn: boolean;
}

export interface OrderItemSnapshot {
  caseId: string;
  caseName: string;
  sku: string;
  phoneName: string;
  phoneColorName: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  shippingAddress: string;
  paymentMethod: 'COD' | 'Chuyển khoản';
  promoCode?: string;
  discountAmount: number;
  shippingFee: number;
  totalAmount: number;
  status: 'Đã xác nhận' | 'Đang đóng gói' | 'Đang giao hàng';
  items: OrderItemSnapshot[];
}
