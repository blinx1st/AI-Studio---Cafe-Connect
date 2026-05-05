/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { CustomerScreen } from './components/CustomerScreen';
import { MarketingScreen } from './components/MarketingScreen';
import { POSScreen } from './components/POSOrderScreen';
import { DashboardScreen } from './components/InventoryDashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = React.useState('dashboard');

  const renderScreen = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardScreen key="dashboard" />;
      case 'customers':
        return <CustomerScreen key="customers" />;
      case 'pos':
        return <POSScreen key="pos" />;
      case 'campaigns':
      case 'vouchers':
        return <MarketingScreen key="marketing" />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-12 bg-white rounded-3xl border border-dashed border-gray-200">
            <div className="w-20 h-20 bg-coffee-50 rounded-full flex items-center justify-center mb-6">
              <span className="text-4xl">☕</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Đang phát triển</h2>
            <p className="text-gray-500 max-w-sm mx-auto">Màn hình này hiện đang được hoàn thiện và sẽ sớm ra mắt trong bản cập nhật tới của Café Connect CRM.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-cream-bg text-espresso-dark font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <header className="flex items-end justify-between border-b border-cream-border pb-4">
              <div>
                <h2 className="text-2xl font-black text-espresso-dark uppercase tracking-tight">
                  {activeTab === 'dashboard' ? 'Bảng tin Tổng Quan' : 
                   activeTab === 'customers' ? 'Quản lý Khách hàng' : 
                   activeTab === 'pos' ? 'Điểm bán hàng (POS)' : 
                   activeTab === 'campaigns' ? 'Chiến dịch Marketing' :
                   activeTab === 'vouchers' ? 'Quản lý Voucher' : 'Chi tiết'}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <p className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Hệ thống HN-SERVER-01 đang hoạt động</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest leading-none">Bản cập nhật v2.4</p>
                <p className="text-xs text-gray-400 mt-1 font-mono">Build: #{Math.floor(Math.random() * 10000)}</p>
              </div>
            </header>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        <footer className="h-8 bg-cream-card border-t border-cream-border px-6 flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-6">
            <span>Kết nối POS: ONLINE</span>
            <span>Cơ sở dữ liệu: HN-SYNC-COMPLETED</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
              5 Chi nhánh ổn định
            </span>
            <span className="flex items-center text-red-500 font-black">
              <span className="w-2 h-2 rounded-full bg-red-500 mr-2 animate-pulse"></span>
              2 Cảnh báo kho
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
