import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  Ticket, 
  Megaphone, 
  Coffee, 
  Warehouse, 
  UserRound, 
  BarChart3, 
  Settings,
  Coffee as LogoIcon
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'pos', label: 'Bán hàng (POS)', icon: ShoppingBag },
    { id: 'customers', label: 'Khách hàng', icon: Users },
    { id: 'vouchers', label: 'Voucher / Khuyến mãi', icon: Ticket },
    { id: 'campaigns', label: 'Chiến dịch', icon: Megaphone },
    { id: 'products', label: 'Sản phẩm', icon: Coffee },
    { id: 'inventory', label: 'Kho hàng', icon: Warehouse },
    { id: 'staff', label: 'Nhân viên', icon: UserRound },
    { id: 'reports', label: 'Báo cáo doanh thu', icon: BarChart3 },
    { id: 'settings', label: 'Cài đặt', icon: Settings },
  ];

  return (
    <div className="w-64 bg-espresso-dark text-cream-card h-screen flex flex-col shrink-0">
      <div className="p-6 border-b border-espresso-medium">
        <h1 className="font-display font-bold text-xl tracking-tight text-primary">CAFÉ CONNECT</h1>
        <p className="text-[10px] opacity-60 uppercase tracking-widest mt-1">Hanoi Coffee Chain</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-6 py-2 text-[10px] font-bold opacity-40 uppercase tracking-widest mb-2">Hệ thống</div>
        <div className="space-y-px">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-6 py-3 transition-colors text-sm font-medium ${
                activeTab === item.id 
                  ? 'bg-espresso-medium text-primary border-r-4 border-primary' 
                  : 'hover:bg-espresso-medium/50 text-cream-card/70 hover:text-cream-card'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-espresso-medium">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-espresso-dark font-bold text-xs uppercase shadow-sm">
            LTN
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">Lê Thu Ngân</p>
            <p className="text-[10px] opacity-60 uppercase font-semibold">Thu ngân chính</p>
          </div>
        </div>
      </div>
    </div>
  );
};
