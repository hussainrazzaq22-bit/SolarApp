'use client';

import React from 'react';
import Link from 'next/link';
import { X, CheckCircle, AlertCircle, Info, Bell } from 'lucide-react';
import { useNotification } from '@/context/NotificationContext';

export function NotificationToast() {
  const { notifications, removeNotification, markAsRead } = useNotification();

  const toastNotifications = notifications.slice(0, 5); // Show only last 5 toasts

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 pointer-events-none">
      {toastNotifications.map((notification) => (
        <div
          key={notification.id}
          className="pointer-events-auto"
          onMouseEnter={() => markAsRead(notification.id)}
        >
          <div
            className={`rounded-lg shadow-lg p-4 flex items-start gap-3 max-w-sm animate-in slide-in-from-right-4 duration-300 ${
              notification.type === 'success'
                ? 'bg-green-50 border border-green-200'
                : notification.type === 'error'
                ? 'bg-red-50 border border-red-200'
                : notification.type === 'warning'
                ? 'bg-yellow-50 border border-yellow-200'
                : notification.type === 'alert'
                ? 'bg-orange-50 border border-orange-200'
                : 'bg-blue-50 border border-blue-200'
            }`}
          >
            {/* Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {notification.type === 'success' && (
                <CheckCircle className="w-5 h-5 text-green-600" />
              )}
              {notification.type === 'error' && (
                <AlertCircle className="w-5 h-5 text-red-600" />
              )}
              {notification.type === 'warning' && (
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              )}
              {notification.type === 'alert' && (
                <Bell className="w-5 h-5 text-orange-600 animate-bounce" />
              )}
              {notification.type === 'info' && (
                <Info className="w-5 h-5 text-blue-600" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3
                className={`font-semibold text-sm ${
                  notification.type === 'success'
                    ? 'text-green-900'
                    : notification.type === 'error'
                    ? 'text-red-900'
                    : notification.type === 'warning'
                    ? 'text-yellow-900'
                    : notification.type === 'alert'
                    ? 'text-orange-900'
                    : 'text-blue-900'
                }`}
              >
                {notification.title}
              </h3>
              <p
                className={`text-sm mt-1 ${
                  notification.type === 'success'
                    ? 'text-green-700'
                    : notification.type === 'error'
                    ? 'text-red-700'
                    : notification.type === 'warning'
                    ? 'text-yellow-700'
                    : notification.type === 'alert'
                    ? 'text-orange-700'
                    : 'text-blue-700'
                }`}
              >
                {notification.message}
              </p>

              {/* Action Link */}
              {notification.action && (
                <Link
                  href={notification.action.href}
                  className={`text-xs font-semibold mt-2 inline-block px-3 py-1 rounded-md transition-colors ${
                    notification.type === 'success'
                      ? 'bg-green-200 text-green-900 hover:bg-green-300'
                      : notification.type === 'error'
                      ? 'bg-red-200 text-red-900 hover:bg-red-300'
                      : notification.type === 'warning'
                      ? 'bg-yellow-200 text-yellow-900 hover:bg-yellow-300'
                      : notification.type === 'alert'
                      ? 'bg-orange-200 text-orange-900 hover:bg-orange-300'
                      : 'bg-blue-200 text-blue-900 hover:bg-blue-300'
                  }`}
                >
                  {notification.action.label}
                </Link>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={() => removeNotification(notification.id)}
              className={`flex-shrink-0 p-1 rounded-md hover:bg-black hover:bg-opacity-10 transition-colors ${
                notification.type === 'success'
                  ? 'text-green-600'
                  : notification.type === 'error'
                  ? 'text-red-600'
                  : notification.type === 'warning'
                  ? 'text-yellow-600'
                  : notification.type === 'alert'
                  ? 'text-orange-600'
                  : 'text-blue-600'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
