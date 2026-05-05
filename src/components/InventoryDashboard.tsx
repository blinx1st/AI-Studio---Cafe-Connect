import React from 'react';
import { StatCard } from './StatCard';
import { 
  TrendingUp, 
  ShoppingBag, 
  UserPlus, 
  Users, 
  Ticket, 
  Package, 
  AlertTriangle,
  ArrowUpRight,
  Filter,
  Calendar,
  MoreHorizontal
} from 'lucide-react';
import { INVENTORY, STAFF_PERFORMANCE } from '../constants';
import { StatusBadge } from './StatusBadge';

export const DashboardScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-coffee-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-coffee-50 border border-coffee-200 rounded-lg">
            <Filter className="w-4 h-4 text-caramel" />
            <select className="bg-transparent text-sm font-bold outline-none">
              <option>Toàn chi nhánh</option>
              <option>Cầu Giấy</option>
              <option>Hoàn Kiếm</option>
              <option>Đống Đa</option>
              <option>Thanh Xuân</option>
              <option>Tây Hồ</option>
            </select>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-coffee-50 border border-coffee-200 rounded-lg">
            <Calendar className="w-4 h-4 text-caramel" />
            <span className="text-sm font-bold">01/05/2026 - 05/05/2026</span>
          </div>
        </div>
        <button className="px-4 py-2 bg-espresso text-white rounded-lg text-sm font-bold shadow-lg shadow-espresso/10">Xuất báo cáo</button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard title="Doanh thu hôm nay" value="18,500,000đ" icon={TrendingUp} trend={{ value: '12%', isUp: true }} color="orange" />
        <StatCard title="Tổng số đơn hàng" value="245" icon={ShoppingBag} trend={{ value: '5%', isUp: true }} color="blue" />
        <StatCard title="Khách hàng mới" value="38" icon={UserPlus} trend={{ value: '18%', isUp: true }} color="green" />
        <StatCard title="Khách quay lại" value="126" icon={Users} trend={{ value: '2%', isUp: false }} color="purple" />
        <StatCard title="Tỷ lệ mã giảm giá" value="31%" icon={Ticket} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-coffee-100 shadow-sm h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-black text-espresso">Xu hướng doanh thu</h3>
              <p className="text-xs text-gray-400 font-medium">Thống kê theo 5 ngày gần nhất</p>
            </div>
            <div className="flex gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                <span className="w-2.5 h-2.5 rounded-full bg-caramel"></span> Doanh thu
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                <span className="w-2.5 h-2.5 rounded-full bg-coffee-200"></span> Trung bình
              </span>
            </div>
          </div>
          
          <div className="flex-1 flex items-end gap-4 px-4 pb-8 border-b border-gray-100">
            {[65, 80, 45, 95, 75].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                <div className="w-full bg-coffee-50 rounded-lg relative h-full flex flex-col justify-end overflow-hidden">
                  <div 
                    className="w-full bg-caramel rounded-t-lg transition-all duration-1000 group-hover:bg-espresso" 
                    style={{ height: `${val}%` }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 bg-espresso text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {val * 200},000đ
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-gray-400">0{i+1}/05</span>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-3 gap-8 mt-6">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Đỉnh điểm</p>
              <p className="text-lg font-black text-espresso mt-1">19.2M đ</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trung bình đơn</p>
              <p className="text-lg font-black text-espresso mt-1">75,500đ</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tăng trưởng</p>
              <p className="text-lg font-black text-green-600 mt-1">+14.2%</p>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white p-6 rounded-3xl border border-coffee-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-espresso">Bán chạy nhất</h3>
            <button className="p-2 hover:bg-gray-50 rounded-lg"><MoreHorizontal className="w-4 h-4 text-gray-400" /></button>
          </div>
          
          <div className="space-y-4 flex-1">
            {[
              { name: 'Cà Phê Sữa Đá', sales: 180, growth: 12, revenue: '6.3M' },
              { name: 'Latte', sales: 96, growth: 5, revenue: '5.2M' },
              { name: 'Bánh Tiramisu', sales: 72, growth: -3, revenue: '3.2M' },
              { name: 'Matcha Latte', sales: 54, growth: 18, revenue: '3.2M' },
              { name: 'Trà Đào Cam Sả', sales: 48, growth: 2, revenue: '2.4M' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-coffee-50 flex items-center justify-center font-black text-caramel transition-colors group-hover:bg-caramel group-hover:text-white">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">{item.name}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{item.sales} đơn hàng</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-espresso">{item.revenue}đ</p>
                  <p className={`text-[10px] font-bold ${item.growth >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {item.growth >= 0 ? '+' : ''}{item.growth}%
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 py-3 border border-gray-100 rounded-xl text-sm font-bold text-caramel hover:bg-caramel/5 transition-colors">
            Xem báo cáo chi tiết
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inventory Table */}
        <div className="bg-white rounded-3xl border border-coffee-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-black text-espresso flex items-center gap-2">
              <Package className="w-5 h-5 text-caramel" />
              Tồn kho chi nhánh
            </h3>
            <button className="text-xs font-bold text-caramel uppercase tracking-widest hover:underline">Chi tiết</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50">
                <tr className="text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <th className="px-6 py-3">Chi nhánh</th>
                  <th className="px-6 py-3">Sản phẩm</th>
                  <th className="px-6 py-3">Tồn kho</th>
                  <th className="px-6 py-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {INVENTORY.map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-xs font-bold text-gray-900">{item.branch}</td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-600">{item.product}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-black ${item.status !== 'OK' ? 'text-red-500' : 'text-espresso'}`}>{item.stock}</span>
                        <span className="text-[10px] text-gray-400 font-medium">/ {item.minLevel}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={item.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Performance */}
        <div className="bg-white rounded-3xl border border-coffee-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-lg font-black text-espresso flex items-center gap-2">
              <Users className="w-5 h-5 text-caramel" />
              Hiệu suất nhân viên
            </h3>
            <button className="bg-coffee-50 p-2 rounded-lg"><MoreHorizontal className="w-4 h-4 text-gray-400" /></button>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              {STAFF_PERFORMANCE.map((staff, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-coffee-100 flex items-center justify-center font-black text-coffee-600 uppercase text-xs">
                    {staff.name.split(' ').pop()?.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-sm font-bold text-gray-900">{staff.name}</p>
                      <p className="text-xs font-black text-espresso">{staff.revenue.toLocaleString()}đ</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${i === 0 ? 'bg-green-500' : i === 1 ? 'bg-blue-500' : 'bg-gray-300'}`}
                          style={{ width: `${Math.min(100, (staff.orders / 80) * 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-black text-gray-400">{staff.orders} đơn</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
