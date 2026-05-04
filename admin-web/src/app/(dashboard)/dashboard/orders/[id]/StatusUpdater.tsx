'use client';

import { useState } from 'react';
import { updateOrderStatus, updatePaymentStatus } from '@/app/actions/order-actions';

const ORDER_STATUSES = ['pending', 'processing', 'packed', 'shipped', 'delivered', 'cancelled'];
const PAYMENT_STATUSES = ['unpaid', 'paid', 'refunded'];

interface Props {
  orderId: string;
  currentStatus: string;
  currentPaymentStatus: string;
}

export function OrderStatusUpdater({ orderId, currentStatus, currentPaymentStatus }: Props) {
  const [status, setStatus] = useState(currentStatus);
  const [paymentStatus, setPaymentStatus] = useState(currentPaymentStatus);
  const [saving, setSaving] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setSaving(true);
    setStatus(newStatus);
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (e) {
      console.error(e);
      setStatus(currentStatus);
    }
    setSaving(false);
  };

  const handlePaymentChange = async (newPayment: string) => {
    setSaving(true);
    setPaymentStatus(newPayment);
    try {
      await updatePaymentStatus(orderId, newPayment);
    } catch (e) {
      console.error(e);
      setPaymentStatus(currentPaymentStatus);
    }
    setSaving(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Update Status</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Order Status</label>
          <select
            value={status}
            disabled={saving}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#FFD400] focus:border-[#FFD400] outline-none"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Status</label>
          <select
            value={paymentStatus}
            disabled={saving}
            onChange={(e) => handlePaymentChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-[#FFD400] focus:border-[#FFD400] outline-none"
          >
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>
      {saving && <p className="text-xs text-gray-400 mt-3">Saving changes...</p>}
    </div>
  );
}
