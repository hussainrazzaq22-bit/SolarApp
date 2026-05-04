'use client';

import { useState } from 'react';
import { updateTicketStatus } from '@/app/actions/survey-support-actions';

const STATUSES = ['open', 'in_review', 'awaiting_customer', 'resolved', 'closed'];

export function TicketActions({ ticketId, currentStatus }: { ticketId: string; currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);

  const handleChange = async (newStatus: string) => {
    setSaving(true);
    setStatus(newStatus);
    try {
      await updateTicketStatus(ticketId, newStatus);
    } catch (e) {
      console.error(e);
      setStatus(currentStatus);
    }
    setSaving(false);
  };

  return (
    <select
      value={status}
      disabled={saving}
      onChange={(e) => handleChange(e.target.value)}
      className="px-2 py-1 border border-gray-300 rounded-md text-xs focus:ring-[#FFD400] focus:border-[#FFD400] outline-none disabled:opacity-50"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>{s.replace('_', ' ').charAt(0).toUpperCase() + s.replace('_', ' ').slice(1)}</option>
      ))}
    </select>
  );
}
