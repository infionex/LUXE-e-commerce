import React from 'react';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';

const cfg = {
  success: { Icon: CheckCircle, cls: 'bg-emerald-50 border-emerald-200 text-emerald-500' },
  error: { Icon: AlertCircle, cls: 'bg-rose-50 border-rose-200 text-rose-500' },
  info: { Icon: Info, cls: 'bg-sky-50 border-sky-200 text-sky-500' },
};

export default function Notification() {
  const { notification } = useCart();
  if (!notification) return null;
  const { Icon, cls } = cfg[notification.type] || cfg.success;
  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-3.5 rounded-2xl border shadow-xl animate-slide-up max-w-sm w-[calc(100%-2rem)] ${cls}`}>
      <Icon size={18} className="shrink-0" />
      <p className="text-sm font-medium text-gray-800">{notification.message}</p>
    </div>
  );
}
