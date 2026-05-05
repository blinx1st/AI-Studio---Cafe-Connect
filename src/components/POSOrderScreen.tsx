import React from 'react';
import { Search, ShoppingCart, User, Ticket, CreditCard, Banknote, Wallet, Trash2, Printer, XCircle, CheckCircle2, ChevronRight, Tags } from 'lucide-react';
import { PRODUCTS, CUSTOMERS, VOUCHERS } from '../constants';
import { StatusBadge } from './StatusBadge';

export const POSScreen: React.FC = () => {
  const [cart, setCart] = React.useState<any[]>([]);
  const [selectedUser, setSelectedUser] = React.useState<any>(null);
  const [selectedVoucher, setSelectedVoucher] = React.useState<any>(null);

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1, size: 'M' }]);
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const membershipDiscount = (selectedUser?.tier === 'Vàng' ? 0.1 : selectedUser?.tier === 'Bạc' ? 0.05 : 0) * subtotal;
  const voucherDiscount = selectedVoucher ? (selectedVoucher.discountType === 'fixed' ? selectedVoucher.discountValue : (selectedVoucher.discountValue / 100) * subtotal) : 0;
  const total = Math.max(0, subtotal - membershipDiscount - voucherDiscount);
  const pointsEarned = Math.floor(total / 10000);

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Product Menu */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-white p-4 rounded-2xl border border-coffee-100 flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Tìm sản phẩm (Tên hoặc mã)..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
          </div>
          <div className="flex gap-2">
            {['Tất cả', 'Coffee', 'Tea', 'Cake', 'Snack'].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-lg text-sm font-bold bg-white border border-coffee-100 text-coffee-600 hover:bg-caramel hover:text-white transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-2">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCTS.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white p-4 rounded-2xl border border-coffee-100 shadow-sm hover:border-caramel hover:shadow-md transition-all text-left flex flex-col items-center text-center group"
              >
                <div className="w-full aspect-square bg-coffee-50 rounded-xl mb-3 flex items-center justify-center text-caramel transition-transform group-hover:scale-105">
                  <Tags className="w-10 h-10 opacity-20" />
                </div>
                <h4 className="font-bold text-gray-900 line-clamp-1">{product.name}</h4>
                <p className="text-caramel font-bold mt-1">{product.price.toLocaleString()}đ</p>
                <p className="text-[10px] text-gray-400 mt-2 font-mono">{product.id}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Order Sidebar */}
      <div className="w-[450px] bg-white rounded-3xl border border-coffee-100 shadow-xl overflow-hidden flex flex-col">
        {/* Customer Lookup */}
        <div className="p-6 bg-espresso text-white">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-caramel" />
            Tra cứu thành viên
          </h3>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="SĐT hoặc Mã thành viên..." 
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm outline-none focus:border-caramel"
              onKeyPress={(e) => {
                if (e.key === 'Enter') setSelectedUser(CUSTOMERS[0]);
              }}
            />
            <button 
              onClick={() => setSelectedUser(CUSTOMERS[0])}
              className="bg-caramel text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-coffee-600 transition-colors"
            >
              Tìm
            </button>
          </div>

          {selectedUser && (
            <div className="mt-4 bg-white/10 rounded-xl p-3 flex items-center justify-between border border-white/10 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-caramel flex items-center justify-center font-bold">{selectedUser.name.charAt(0)}</div>
                <div>
                  <p className="text-sm font-bold">{selectedUser.name}</p>
                  <p className="text-[10px] text-white/60">Hạng: {selectedUser.tier} • Điểm: {selectedUser.points}</p>
                </div>
              </div>
              <button onClick={() => setSelectedUser(null)} className="text-white/40 hover:text-white"><XCircle className="w-4 h-4" /></button>
            </div>
          )}
        </div>

        {/* Cart */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-caramel" />
              Giỏ hàng
            </h4>
            <span className="text-xs font-bold bg-coffee-50 px-2 py-1 rounded text-coffee-600">{cart.length} món</span>
          </div>

          {cart.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-gray-400 gap-2 border-2 border-dashed border-gray-100 rounded-2xl">
              <ShoppingCart className="w-8 h-8 opacity-20" />
              <p className="text-sm font-medium">Giỏ hàng đang trống</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 animate-in fade-in slide-in-from-right-4">
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="font-bold text-sm">{item.name}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-gray-500">{item.qty} x {item.price.toLocaleString()}đ</p>
                      <p className="text-sm font-bold">{(item.qty * item.price).toLocaleString()}đ</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedUser && (
            <div className="mt-8 border-t border-gray-100 pt-6">
              <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Ticket className="w-4 h-4 text-caramel" />
                Voucher của bạn
              </h4>
              <div className="space-y-2">
                {VOUCHERS.map(v => (
                  <button 
                    key={v.id}
                    onClick={() => setSelectedVoucher(v === selectedVoucher ? null : v)}
                    disabled={v.status !== 'Còn hạn'}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      v === selectedVoucher ? 'border-caramel bg-caramel/5 ring-1 ring-caramel' : 'border-gray-100 opacity-60'
                    } ${v.status === 'Còn hạn' ? 'opacity-100 hover:border-caramel/30' : ''}`}
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-bold">{v.promotionName}</p>
                      {v === selectedVoucher && <CheckCircle2 className="w-3 h-3 text-caramel" />}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">Hết hạn: {v.expirationDate}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary Footer */}
        <div className="p-6 bg-gray-50 border-t border-gray-200">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tạm tính:</span>
              <span className="font-bold">{subtotal.toLocaleString()}đ</span>
            </div>
            {membershipDiscount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Ưu đãi thành viên ({selectedUser?.tier}):</span>
                <span className="font-bold">-{membershipDiscount.toLocaleString()}đ</span>
              </div>
            )}
            {voucherDiscount > 0 && (
              <div className="flex justify-between text-sm text-caramel">
                <span>Voucher giảm giá:</span>
                <span className="font-bold">-{voucherDiscount.toLocaleString()}đ</span>
              </div>
            )}
            <div className="flex justify-between text-lg pt-2 border-t border-gray-200">
              <span className="font-black text-espresso uppercase">Tổng cộng:</span>
              <span className="font-black text-espresso">{total.toLocaleString()}đ</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">Tích lũy: +{pointsEarned} điểm</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <button className="flex flex-col items-center justify-center p-3 border-2 border-caramel bg-white rounded-xl text-caramel font-bold hover:bg-caramel/5 transition-colors">
              <Banknote className="w-5 h-5 mb-1" />
              <span className="text-xs">Tiền mặt</span>
            </button>
            <button className="flex flex-col items-center justify-center p-3 border border-gray-200 bg-white rounded-xl text-gray-600 font-bold hover:border-caramel transition-colors">
              <Wallet className="w-5 h-5 mb-1" />
              <span className="text-xs">Ví điện tử</span>
            </button>
          </div>

          <button 
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-2xl font-black uppercase text-lg shadow-xl transition-all ${
              cart.length > 0 ? 'bg-caramel text-white hover:bg-coffee-600 shadow-caramel/20' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Thanh toán & In hóa đơn
          </button>
        </div>
      </div>
    </div>
  );
};
