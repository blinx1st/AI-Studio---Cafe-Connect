import React from 'react';
import { Plus, Megaphone, Ticket, Calendar, Users, BarChart2, Package, Filter, MoreVertical, ExternalLink } from 'lucide-react';
import { CAMPAIGNS, VOUCHERS } from '../constants';
import { StatusBadge } from './StatusBadge';
import { CampaignStatus } from '../types';

export const MarketingScreen: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header with KPI */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 bg-espresso p-6 rounded-2xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-white/10 rounded-lg"><Megaphone className="w-5 h-5" /></div>
          </div>
          <p className="text-white/60 text-sm font-medium">Chiến dịch đang chạy</p>
          <p className="text-3xl font-bold mt-1">12</p>
          <div className="mt-4 flex items-center gap-2 text-xs text-green-400">
            <span className="font-bold">▲ 8%</span> so với tháng trước
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-coffee-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Voucher phát hành</p>
          <p className="text-3xl font-bold mt-1 text-gray-900">4,250</p>
          <div className="mt-4 bg-gray-100 h-2 rounded-full overflow-hidden">
            <div className="bg-caramel h-full w-[65%]"></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-2">Đã dùng: 2,762 (65%)</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-coffee-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Tỷ lệ quy đổi (Con.)</p>
          <p className="text-3xl font-bold mt-1 text-gray-900">18.4%</p>
          <div className="mt-4 flex items-center gap-1 text-xs text-red-500">
            <span className="font-bold">▼ 2.1%</span> mục tiêu tháng
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-coffee-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium">Doanh thu Marketing</p>
          <p className="text-xl font-bold mt-1 text-gray-900">245.8M đ</p>
          <div className="mt-4 flex items-center gap-1 text-xs text-green-600">
            <span className="font-bold">▲ 15.2M</span> từ ưu đãi Vàng
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Campaign Creation Form */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Tạo chiến dịch mới</h3>
              <Plus className="w-5 h-5 text-caramel cursor-pointer" />
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Tên chiến dịch</label>
                <input type="text" placeholder="Ví dụ: Chào Hè Rực Rỡ" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-caramel" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Mô tả</label>
                <textarea rows={3} placeholder="Mô tả nội dung ưu đãi..." className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-caramel resize-none"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Bắt đầu</label>
                  <input type="date" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Kết thúc</label>
                  <input type="date" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none text-sm" />
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-100">
                <label className="block text-sm font-bold text-gray-700 mb-3">Đối tượng mục tiêu</label>
                <div className="grid grid-cols-1 gap-2">
                  {['Tất cả khách hàng', 'Hạng Bạc & Vàng', 'Khách hàng có sinh nhật', 'Khách không ghé > 30 ngày'].map((item) => (
                    <label key={item} className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 accent-caramel" />
                      <span className="text-sm font-medium text-gray-700">{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <label className="block text-sm font-bold text-gray-700 mb-3">Thiết lập Voucher</label>
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <select className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none text-sm font-medium">
                      <option>Phần trăm (%)</option>
                      <option>Số tiền cố định (đ)</option>
                    </select>
                    <input type="number" placeholder="Gtrị" className="w-24 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
                  </div>
                  <input type="number" placeholder="Số lượng phát hành" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none" />
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <button type="button" className="flex-1 px-4 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">Lưu nháp</button>
                <button type="button" className="flex-1 px-4 py-3 bg-caramel text-white rounded-xl font-bold hover:bg-coffee-600 shadow-lg shadow-caramel/20 transition-all">Phát hành</button>
              </div>
            </form>
          </div>
        </div>

        {/* Campaign & Voucher Management */}
        <div className="xl:col-span-2 space-y-6">
          {/* Recent Campaigns */}
          <div className="bg-white rounded-2xl shadow-sm border border-coffee-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-lg">Lịch sử chiến dịch</h3>
              <div className="flex gap-2">
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"><Filter className="w-4 h-4 text-gray-500" /></button>
                <button className="px-4 py-2 text-sm font-medium text-caramel hover:bg-caramel/5 rounded-lg">Xem tất cả</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50">
                  <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                    <th className="px-6 py-4">Tên Chiến dịch</th>
                    <th className="px-6 py-4">Thời gian</th>
                    <th className="px-6 py-4">Trạng thái</th>
                    <th className="px-6 py-4">Hiệu quả</th>
                    <th className="px-6 py-4">Hành động</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {CAMPAIGNS.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900 text-sm">{campaign.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{campaign.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded w-fit">{campaign.startDate}</span>
                          <span className="text-[10px] text-red-600 font-medium bg-red-50 px-1.5 py-0.5 rounded w-fit">{campaign.endDate}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1 w-32">
                          <div className="flex justify-between text-[10px] font-bold">
                            <span>{Math.round((campaign.used / campaign.issued) * 100)}%</span>
                            <span className="text-gray-400">{campaign.used}/{campaign.issued}</span>
                          </div>
                          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="bg-caramel h-full" style={{ width: `${(campaign.used / campaign.issued) * 100}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><MoreVertical className="w-4 h-4 text-gray-400" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vouchers Management Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-coffee-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Ticket className="w-5 h-5 text-gray-400" />
                <h3 className="font-bold text-lg">Quản lý Voucher</h3>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Tìm ID voucher..." className="pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50">
                  <tr className="text-left text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100">
                    <th className="px-6 py-4">Mã Voucher</th>
                    <th className="px-6 py-4">Khách hàng</th>
                    <th className="px-6 py-4">Chiến dịch</th>
                    <th className="px-6 py-4">Hết hạn</th>
                    <th className="px-6 py-4">Trạng thái</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[
                    { id: 'V1023', user: 'Văn An', campaign: 'Chào Hè', expiry: '2026-05-31', status: 'Còn hạn' },
                    { id: 'V1024', user: 'Thị Bình', campaign: 'Chào Hè', expiry: '2026-05-31', status: 'Còn hạn' },
                    { id: 'V1025', user: 'Hoàng Long', campaign: 'Sinh Nhật', expiry: '2026-05-15', status: 'Đã dùng' },
                    { id: 'V1026', user: 'Minh Tuấn', campaign: 'Sinh Nhật', expiry: '2026-04-30', status: 'Hết hạn' }
                  ].map((v) => (
                    <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-mono text-[10px] font-bold text-gray-900">{v.id}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600">{v.user}</td>
                      <td className="px-6 py-4 text-xs font-bold text-gray-400">{v.campaign}</td>
                      <td className="px-6 py-4 text-xs text-gray-500">{v.expiry}</td>
                      <td className="px-6 py-4"><StatusBadge status={v.status} /></td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-caramel"><ExternalLink className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
