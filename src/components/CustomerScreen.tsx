import React from 'react';
import { Search, Filter, Phone, Mail, MapPin, User, ChevronRight, Edit, Send, ShoppingCart, Calendar, CreditCard, Gift } from 'lucide-react';
import { CUSTOMERS, VOUCHERS, INVOICES } from '../constants';
import { StatusBadge } from './StatusBadge';

export const CustomerScreen: React.FC = () => {
  const [selectedCustomer, setSelectedCustomer] = React.useState(CUSTOMERS[0]);

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
        <h2 className="text-xl font-bold mb-4">Tra cứu hồ sơ khách hàng</h2>
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm theo Số điện thoại, Tên hoặc Email..." 
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-caramel/20 outline-none"
            />
          </div>
          <button className="bg-espresso text-white px-6 py-3 rounded-xl hover:bg-coffee-900 transition-colors flex items-center gap-2 font-medium">
            <Search className="w-4 h-4" />
            Tìm kiếm
          </button>
        </div>
        
        <div className="flex gap-6 mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500 font-medium whitespace-nowrap">Bộ lọc:</span>
            <select className="bg-coffee-50 border border-coffee-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
              <option>Hạng thành viên</option>
              <option>Vàng</option>
              <option>Bạc</option>
              <option>Đồng</option>
            </select>
            <select className="bg-coffee-50 border border-coffee-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
              <option>Chi nhánh</option>
              <option>Cầu Giấy</option>
              <option>Hoàn Kiếm</option>
              <option>Tây Hồ</option>
            </select>
            <select className="bg-coffee-50 border border-coffee-200 rounded-lg px-3 py-1.5 text-sm font-medium outline-none">
              <option>Trạng thái Voucher</option>
              <option>Còn hạn</option>
              <option>Đã sử dụng</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Results List */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-coffee-100 overflow-hidden flex flex-col h-[700px]">
          <div className="p-4 border-b border-gray-100 bg-gray-50/50">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Kết quả tìm kiếm ({CUSTOMERS.length})</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {CUSTOMERS.map((customer) => (
              <button
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className={`w-full text-left p-4 border-b border-gray-50 transition-colors flex items-center justify-between group ${
                  selectedCustomer?.id === customer.id ? 'bg-coffee-50' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    customer.tier === 'Vàng' ? 'bg-yellow-100 text-yellow-700' : 
                    customer.tier === 'Bạc' ? 'bg-gray-100 text-gray-600' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {customer.name.split(' ').pop()?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{customer.name}</p>
                    <p className="text-xs text-gray-500">{customer.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={customer.tier} />
                  <p className="text-[10px] text-gray-400 mt-1">{customer.id}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Customer Detail */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-coffee-100 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full blur-3xl opacity-10 ${
              selectedCustomer.tier === 'Vàng' ? 'bg-yellow-400' : 'bg-gray-400'
            }`}></div>
            
            <div className="flex flex-col md:flex-row gap-8 items-start relative">
              <div className="w-24 h-24 rounded-2xl bg-espresso flex items-center justify-center text-cream text-3xl font-bold shadow-xl">
                {selectedCustomer.name.split(' ').pop()?.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedCustomer.name}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-600">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="px-4 py-2 bg-espresso text-white rounded-lg hover:bg-gray-900 transition-colors text-sm font-medium flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      Lên đơn POS
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><Phone className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Số điện thoại</p><p className="text-sm font-semibold">{selectedCustomer.phone}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><Mail className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Email</p><p className="text-sm font-semibold">{selectedCustomer.email}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-50 rounded-lg text-green-600"><Gift className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Điểm tích lũy</p><p className="text-sm font-semibold text-green-600">{selectedCustomer.points.toLocaleString()} điểm</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><User className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Giới tính</p><p className="text-sm font-semibold">{selectedCustomer.gender}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-50 rounded-lg text-red-600"><MapPin className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Địa chỉ</p><p className="text-sm font-semibold truncate max-w-[150px]">{selectedCustomer.address}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-50 rounded-lg text-yellow-600"><Calendar className="w-4 h-4" /></div>
                    <div><p className="text-xs text-gray-400 font-medium">Lần cuối ghé</p><p className="text-sm font-semibold">{selectedCustomer.lastVisit}</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* History & Vouchers Tabs */}
          <div className="bg-white rounded-2xl shadow-sm border border-coffee-100 overflow-hidden">
            <div className="flex border-b border-gray-100">
              <button className="px-6 py-4 text-sm font-bold border-b-2 border-caramel text-caramel">Lịch sử giao dịch</button>
              <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-700">Voucher & Ưu đãi</button>
            </div>
            
            <div className="p-6">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                    <th className="pb-4">Mã Hóa đơn</th>
                    <th className="pb-4">Chi nhánh</th>
                    <th className="pb-4">Ngày mua</th>
                    <th className="pb-4">Tổng tiền</th>
                    <th className="pb-4">Điểm nhận</th>
                    <th className="pb-4 text-right">Chi tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {INVOICES.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 font-mono text-xs">{invoice.id}</td>
                      <td className="py-4 text-sm font-medium">{invoice.branch}</td>
                      <td className="py-4 text-sm text-gray-500">{invoice.date}</td>
                      <td className="py-4 text-sm font-bold">{invoice.amount.toLocaleString()}đ</td>
                      <td className="py-4 text-sm text-green-600">+{invoice.pointsEarned}</td>
                      <td className="py-4 text-right"><button className="text-caramel hover:underline"><ChevronRight className="w-4 h-4" /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Voucher List Section */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-bold text-lg">Danh sách Voucher khả dụng</h4>
              <button className="text-sm font-medium text-caramel hover:underline">Gửi ưu đãi mới</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {VOUCHERS.map((v) => (
                <div key={v.id} className="border border-coffee-100 rounded-xl p-4 flex items-center gap-4 group hover:border-caramel/30 transition-colors">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${v.status === 'Còn hạn' ? 'bg-orange-50 text-orange-600' : 'bg-gray-100 text-gray-400'}`}>
                    <Ticket className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{v.promotionName}</p>
                    <p className="text-xs text-gray-500">Hết hạn: {v.expirationDate}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={v.status} />
                    {v.status === 'Còn hạn' && (
                      <button className="text-xs font-bold text-caramel hover:underline">Áp dụng</button>
                    )}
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
