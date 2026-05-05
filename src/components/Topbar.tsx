import React from 'react';
import { Search, Bell, MapPin, ChevronDown } from 'lucide-react';
import { BRANCHES } from '../constants';

export const Topbar: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm sticky top-0 z-10">
      <div className="flex items-center gap-8 flex-1">
        <div className="relative w-96">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Tìm kiếm khách hàng, mã đơn..." 
            className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
          />
        </div>

        <div className="flex items-center bg-cream-card/50 border border-cream-border rounded-lg px-3 py-1.5 shadow-sm">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider mr-2">Chi nhánh:</span>
          <select className="bg-transparent text-sm font-bold text-espresso-dark focus:outline-none cursor-pointer">
            <option>Cầu Giấy</option>
            <option>Hoàn Kiếm</option>
            <option>Đống Đa</option>
            <option>Thanh Xuân</option>
            <option>Tây Hồ</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-all relative group">
          <Bell className="w-5 h-5 group-hover:text-primary transition-colors" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
        </button>
        
        <div className="h-8 w-px bg-gray-200 mx-2"></div>
        <span className="text-xs font-bold text-gray-500 font-mono tracking-tight">14:20 | 25/10/2023</span>
      </div>
    </header>
  );
};
