'use client';

import { useState } from 'react';
import { updateSurveyStatus } from '@/app/actions/survey-support-actions';

const STATUSES = ['new', 'scheduled', 'completed', 'quote_sent', 'accepted', 'declined'];

export function SurveyActions({ surveyId, currentStatus }: { surveyId: string; currentStatus: string }) {
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);

  const handleChange = async (newStatus: string) => {
    setSaving(true);
    setStatus(newStatus);
    try {
      await updateSurveyStatus(surveyId, newStatus);
    } catch (e) {
      console.error(e);
      setStatus(currentStatus);
    }
    setSaving(false);
  };

  return (
    <div className="flex-shrink-0">
      <label className="block text-xs font-medium text-gray-500 mb-1">Update Status</label>
      <select
        value={status}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-[#FFD400] focus:border-[#FFD400] outline-none disabled:opacity-50"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{s.replace('_', ' ').charAt(0).toUpperCase() + s.replace('_', ' ').slice(1)}</option>
        ))}
      </select>
    </div>
  );
}
