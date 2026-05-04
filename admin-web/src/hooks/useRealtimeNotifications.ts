'use client';

import { useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';
import { useNotification } from '@/context/NotificationContext';

export function useRealtimeNotifications() {
  const { addNotification } = useNotification();
  const supabase = createClient();

  useEffect(() => {
    // Subscribe to new orders
    const ordersChannel = supabase
      .channel('public:orders')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
        },
        (payload: any) => {
          const order = payload.new;
          addNotification({
            type: 'alert',
            category: 'order',
            title: '🛒 New Order Received',
            message: `Order #${order.order_number} has been placed. Amount: ₨${order.grand_total}`,
            action: {
              label: 'View Order',
              href: `/dashboard/orders/${order.id}`,
            },
          });

          // Browser notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('New Order', {
              body: `Order #${order.order_number} - ₨${order.grand_total}`,
              icon: '/order.png',
              badge: '/logo.png',
            });
          }
        }
      )
      .subscribe();

    // Subscribe to new surveys
    const surveysChannel = supabase
      .channel('public:surveys')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'surveys',
        },
        (payload: any) => {
          const survey = payload.new;
          addNotification({
            type: 'alert',
            category: 'survey',
            title: '📋 New Survey Request',
            message: `${survey.full_name} requested a survey for ${survey.property_type} property`,
            action: {
              label: 'View Survey',
              href: `/dashboard/surveys/${survey.id}`,
            },
          });

          // Browser notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('New Survey Request', {
              body: `${survey.full_name} - ${survey.property_type}`,
              icon: '/survey.png',
              badge: '/logo.png',
            });
          }
        }
      )
      .subscribe();

    // Subscribe to new support tickets
    const ticketsChannel = supabase
      .channel('public:support_tickets')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'support_tickets',
        },
        (payload: any) => {
          const ticket = payload.new;
          const categoryMap: Record<string, string> = {
            product_defect: '🔧 Product Defect',
            installation_issue: '⚡ Installation Issue',
            billing: '💰 Billing Issue',
            general: '❓ General Query',
          };

          addNotification({
            type: 'alert',
            category: 'support',
            title: `${categoryMap[ticket.category] || 'Support Ticket'}`,
            message: ticket.subject,
            action: {
              label: 'View Ticket',
              href: `/dashboard/support/${ticket.id}`,
            },
          });

          // Browser notification
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('New Support Ticket', {
              body: ticket.subject,
              icon: '/support.png',
              badge: '/logo.png',
            });
          }
        }
      )
      .subscribe();

    // Subscribe to status updates
    const statusChannel = supabase
      .channel('public:orders:updates')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'orders',
        },
        (payload: any) => {
          const order = payload.new;
          if (payload.old.status !== order.status) {
            addNotification({
              type: 'info',
              category: 'orderUpdate',
              title: `📦 Order Status Updated`,
              message: `Order #${order.order_number} is now ${order.status.replace('_', ' ')}`,
              action: {
                label: 'View',
                href: `/dashboard/orders/${order.id}`,
              },
            });
          }
        }
      )
      .subscribe();

    // Cleanup subscriptions
    return () => {
      supabase.removeChannel(ordersChannel);
      supabase.removeChannel(surveysChannel);
      supabase.removeChannel(ticketsChannel);
      supabase.removeChannel(statusChannel);
    };
  }, [addNotification, supabase]);
}

export function requestBrowserNotificationPermission() {
  if (!('Notification' in window)) {
    console.log('Browser does not support notifications');
    return;
  }

  if (Notification.permission === 'granted') {
    console.log('Notification permission already granted');
    return;
  }

  if (Notification.permission !== 'denied') {
    Notification.requestPermission().then((permission) => {
      if (permission === 'granted') {
        // Test notification
        new Notification('Notifications enabled!', {
          body: 'You will now receive alerts for new orders, surveys, and support tickets.',
        });
      }
    });
  }
}
