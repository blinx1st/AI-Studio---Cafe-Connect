export enum MembershipTier {
  BRONZE = "Đồng",
  SILVER = "Bạc",
  GOLD = "Vàng",
  PLATINUM = "Bạch kim"
}

export enum VoucherStatus {
  ACTIVE = "Còn hạn",
  REDEEMED = "Đã dùng",
  EXPIRED = "Hết hạn",
  CANCELLED = "Đã hủy"
}

export enum CampaignStatus {
  DRAFT = "Bản nháp",
  ACTIVE = "Đang chạy",
  COMPLETED = "Hoàn thành",
  CANCELLED = "Đã hủy"
}

export enum OrderStatus {
  PENDING = "Chờ xử lý",
  PAID = "Đã thanh toán",
  CANCELLED = "Đã hủy"
}

export enum StockStatus {
  OK = "Bình thường",
  LOW = "Sắp hết hàng",
  OUT = "Hết hàng"
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  gender: string;
  address: string;
  tier: MembershipTier;
  points: number;
  lastVisit: string;
  status: 'Active' | 'Inactive';
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  branchId: string;
}

export interface Voucher {
  id: string;
  promotionName: string;
  expirationDate: string;
  status: VoucherStatus;
  discountValue: number;
  discountType: 'percentage' | 'fixed';
}

export interface Invoice {
  id: string;
  branch: string;
  date: string;
  amount: number;
  paymentMethod: string;
  pointsEarned: number;
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: CampaignStatus;
  issued: number;
  used: number;
}

export interface InventoryItem {
  branch: string;
  product: string;
  stock: number;
  minLevel: number;
  lastUpdated: string;
  status: StockStatus;
}
