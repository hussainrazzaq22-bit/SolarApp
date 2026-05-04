'use client';

import React, { useState } from 'react';
import { Bell, Volume2, X } from 'lucide-react';
import { Card } from '@/components/Card';
import { requestBrowserNotificationPermission } from '@/hooks/useRealtimeNotifications';

export function NotificationSettings() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [browserNotificationsEnabled, setBrowserNotificationsEnabled] = useState(
    ('Notification' in window && Notification.permission === 'granted')
  );

  const handleEnableBrowserNotifications = () => {
    requestBrowserNotificationPermission();
    setBrowserNotificationsEnabled(true);
  };

  return (
    <Card>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Notification Settings</h3>

        {/* Sound */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-gray-600" />
            <div>
              <p className="font-medium text-gray-900">Sound Notifications</p>
              <p className="text-sm text-gray-600">Play sound for new alerts</p>
            </div>
          </div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
              className="w-4 h-4 border border-gray-300 rounded focus:outline-none"
            />
          </label>
        </div>

        {/* Browser Notifications */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-gray-600" />
            <div>
              <p className="font-medium text-gray-900">Browser Notifications</p>
              <p className="text-sm text-gray-600">
                {browserNotificationsEnabled
                  ? 'Enabled - receive OS notifications'
                  : 'Disabled - click to enable'}
              </p>
            </div>
          </div>
          {!browserNotificationsEnabled && (
            <button
              onClick={handleEnableBrowserNotifications}
              className="px-3 py-1 bg-[#FFD400] text-[#111111] text-sm rounded-md hover:bg-[#E6BE00] transition-colors"
            >
              Enable
            </button>
          )}
          {browserNotificationsEnabled && (
            <span className="text-sm font-medium text-green-600">✓ Enabled</span>
          )}
        </div>

        {/* Type Selection */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-3">Alert Types</p>
          <div className="space-y-2">
            {['orders', 'surveys', 'support'].map((type) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 border border-gray-300 rounded focus:outline-none"
                />
                <span className="text-sm capitalize text-gray-700">Alerts for new {type}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
