import { 
  MembershipTier, 
  Customer, 
  Product, 
  Branch, 
  Staff, 
  Voucher, 
  VoucherStatus, 
  Invoice, 
  Campaign, 
  CampaignStatus,
  InventoryItem,
  StockStatus
} from './types';

export const BRANCHES: Branch[] = [
  { id: 'B1', name: 'Cầu Giấy', address: '123 Cầu Giấy, Hà Nội' },
  { id: 'B2', name: 'Hoàn Kiếm', address: '45 Lý Thường Kiệt, Hà Nội' },
  { id: 'B3', name: 'Đống Đa', address: '88 Láng Hạ, Hà Nội' },
  { id: 'B4', name: 'Thanh Xuân', address: '200 Nguyễn Trãi, Hà Nội' },
  { id: 'B5', name: 'Tây Hồ', address: '10 Xuân Diệu, Hà Nội' },
];

export const CUSTOMERS: Customer[] = [
  {
    id: 'C001',
    name: 'Nguyễn Văn An',
    phone: '0901234567',
    email: 'an.nguyen@email.com',
    gender: 'Nam',
    address: 'Cầu Giấy, Hà Nội',
    tier: MembershipTier.GOLD,
    points: 1250,
    lastVisit: '2026-05-01',
    status: 'Active'
  },
  {
    id: 'C002',
    name: 'Trần Thị Bình',
    phone: '0902345678',
    email: 'binh.tran@email.com',
    gender: 'Nữ',
    address: 'Hoàn Kiếm, Hà Nội',
    tier: MembershipTier.SILVER,
    points: 620,
    lastVisit: '2026-04-20',
    status: 'Active'
  },
  {
    id: 'C003',
    name: 'Lê Hoàng Long',
    phone: '0903456789',
    email: 'long.le@email.com',
    gender: 'Nam',
    address: 'Đống Đa, Hà Nội',
    tier: MembershipTier.BRONZE,
    points: 150,
    lastVisit: '2026-05-04',
    status: 'Active'
  }
];

export const PRODUCTS: Product[] = [
  { id: 'P01', name: 'Espresso', price: 45000, category: 'Coffee' },
  { id: 'P02', name: 'Cà Phê Sữa Đá', price: 35000, category: 'Coffee' },
  { id: 'P03', name: 'Latte', price: 55000, category: 'Coffee' },
  { id: 'P04', name: 'Matcha Latte', price: 60000, category: 'Tea' },
  { id: 'P05', name: 'Trà Đào Cam Sả', price: 50000, category: 'Tea' },
  { id: 'P06', name: 'Bánh Tiramisu', price: 45000, category: 'Cake' },
  { id: 'P07', name: 'Bánh Mì Que', price: 15000, category: 'Snack' },
  { id: 'P08', name: 'Cold Brew', price: 55000, category: 'Coffee' },
];

export const VOUCHERS: Voucher[] = [
  {
    id: 'V001',
    promotionName: 'Ưu đãi Sinh Nhật',
    expirationDate: '2026-05-30',
    status: VoucherStatus.ACTIVE,
    discountValue: 20000,
    discountType: 'fixed'
  },
  {
    id: 'V002',
    promotionName: 'Combo Cuối Tuần',
    expirationDate: '2026-04-30',
    status: VoucherStatus.EXPIRED,
    discountValue: 15,
    discountType: 'percentage'
  },
  {
    id: 'V003',
    promotionName: 'Chào Mừng Thành Viên',
    expirationDate: '2026-06-15',
    status: VoucherStatus.ACTIVE,
    discountValue: 10,
    discountType: 'percentage'
  }
];

export const INVOICES: Invoice[] = [
  { id: 'INV001', branch: 'Cầu Giấy', date: '2026-05-01', amount: 120000, paymentMethod: 'Ví điện tử', pointsEarned: 12 },
  { id: 'INV002', branch: 'Tây Hồ', date: '2026-04-20', amount: 85000, paymentMethod: 'Tiền mặt', pointsEarned: 8 },
  { id: 'INV003', branch: 'Hoàn Kiếm', date: '2026-04-15', amount: 210000, paymentMethod: 'Thẻ', pointsEarned: 21 },
];

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'CP01',
    name: 'Chào Hè 2026',
    description: 'Giảm giá cho khách hàng quay lại trong tháng 5',
    startDate: '2026-05-01',
    endDate: '2026-05-31',
    status: CampaignStatus.ACTIVE,
    issued: 500,
    used: 124
  },
  {
    id: 'CP02',
    name: 'Tri Ân Thành Viên Vàng',
    description: 'Tặng voucher đặc biệt cho hạng thành viên Vàng',
    startDate: '2026-06-01',
    endDate: '2026-06-15',
    status: CampaignStatus.DRAFT,
    issued: 200,
    used: 0
  }
];

export const INVENTORY: InventoryItem[] = [
  { branch: 'Cầu Giấy', product: 'Cà Phê Sữa Đá', stock: 35, minLevel: 20, lastUpdated: '2026-05-05 09:00', status: StockStatus.OK },
  { branch: 'Tây Hồ', product: 'Bánh Tiramisu', stock: 8, minLevel: 15, lastUpdated: '2026-05-05 09:30', status: StockStatus.LOW },
  { branch: 'Đống Đa', product: 'Latte', stock: 18, minLevel: 20, lastUpdated: '2026-05-04 21:00', status: StockStatus.LOW },
  { branch: 'Hoàn Kiếm', product: 'Espresso', stock: 50, minLevel: 25, lastUpdated: '2026-05-05 10:00', status: StockStatus.OK },
];

export const STAFF_PERFORMANCE = [
  { name: 'Lê Thu Ngân', role: 'Thu ngân', orders: 68, revenue: 5450000 },
  { name: 'Phạm Quản Lý', role: 'Quản lý', orders: 24, revenue: 2100000 },
  { name: 'Nguyễn Pha Chế', role: 'Pha chế', orders: 0, revenue: 0 },
];
