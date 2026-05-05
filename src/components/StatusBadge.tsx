import React from 'react';
import { 
  VoucherStatus, 
  CampaignStatus, 
  OrderStatus, 
  StockStatus 
} from '../types';

interface StatusBadgeProps {
  status: VoucherStatus | CampaignStatus | OrderStatus | StockStatus | string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let colorClass = '';

  switch (status) {
    case 'Active':
    case 'Valid':
    case 'Paid':
    case 'OK':
    case 'An toàn':
    case VoucherStatus.ACTIVE:
    case OrderStatus.PAID:
    case StockStatus.OK:
      colorClass = 'bg-green-100 text-green-700';
      break;
    
    case 'Draft':
    case 'Pending':
    case CampaignStatus.DRAFT:
    case OrderStatus.PENDING:
      colorClass = 'bg-yellow-100 text-yellow-700';
      break;
    
    case 'Expired':
    case 'Cancelled':
    case 'Low Stock':
    case 'Sắp hết':
    case 'Out of Stock':
    case 'Hết hạn':
    case VoucherStatus.EXPIRED:
    case VoucherStatus.CANCELLED:
    case CampaignStatus.CANCELLED:
    case OrderStatus.CANCELLED:
    case StockStatus.LOW:
    case StockStatus.OUT:
      colorClass = 'bg-red-100 text-red-700';
      break;
    
    case 'Redeemed':
    case 'Completed':
    case 'Đã dùng':
    case VoucherStatus.REDEEMED:
    case CampaignStatus.COMPLETED:
      colorClass = 'bg-blue-100 text-blue-700';
      break;
      
    default:
      colorClass = 'bg-gray-100 text-gray-700';
  }

  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${colorClass}`}>
      {status}
    </span>
  );
};
