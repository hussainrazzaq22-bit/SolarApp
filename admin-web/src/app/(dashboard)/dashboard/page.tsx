'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card } from '@/components/Card';
import { DashboardMetrics } from '@/types';
import { formatCurrency } from '@/utils/format';
import { useNotification } from '@/context/NotificationContext';

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addNotification } = useNotification();

  const triggerTestNotification = () => {
    addNotification({
      type: 'alert',
      category: 'support',
      title: '🔔 Test Notification',
      message: 'This is a test notification to verify the system is working!',
      action: {
        label: 'View Logs',
        href: '/dashboard',
      },
    });
  };

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const response = await fetch('/api/dashboard/metrics');
        const data = await response.json();
        if (data.success) {
          setMetrics(data.data);
        } else {
          setError(data.error);
        }
      } catch (err) {
        setError('Failed to fetch metrics');
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-[#FFD400] border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-800">{error}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome to Admin Panel</p>
        </div>
        <button
          onClick={triggerTestNotification}
          className="px-4 py-2 bg-gray-900 text-[#FFD400] rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Send Test Notification
        </button>
      </div>

      {/* Primary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Revenue"
          value={formatCurrency(metrics?.total_revenue || 0)}
          color="from-blue-50 to-blue-100"
        />
        <MetricCard
          title="This Week Revenue"
          value={formatCurrency(metrics?.revenue_this_week || 0)}
          color="from-green-50 to-green-100"
        />
        <MetricCard
          title="New Orders"
          value={metrics?.new_orders_count || 0}
          color="from-amber-50 to-amber-100"
        />
        <MetricCard
          title="Open Tickets"
          value={metrics?.open_support_tickets || 0}
          color="from-red-50 to-red-100"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          title="Active Surveys"
          value={metrics?.active_survey_requests || 0}
          color="from-purple-50 to-purple-100"
        />
        <MetricCard
          title="New Users (Week)"
          value={metrics?.registered_users_this_week || 0}
          color="from-pink-50 to-pink-100"
        />
        <MetricCard
          title="Revenue Today"
          value={formatCurrency(metrics?.revenue_today || 0)}
          color="from-indigo-50 to-indigo-100"
        />
      </div>

      {/* Order Status Breakdown */}
      {metrics && (
        <Card title="Order Status Breakdown">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(metrics.orders_by_status).map(([status, count]) => (
              <div key={status} className="text-center p-3 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-xs text-gray-600 mt-1 capitalize">{status.replace('_', ' ')}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Low Stock Alert */}
      {metrics && metrics.low_stock_products.length > 0 && (
        <Card
          title="⚠️ Low Stock Alert"
          subtitle={`${metrics.low_stock_products.length} products need restocking`}
          className="border-amber-200 bg-amber-50"
        >
          <div className="space-y-2">
            {metrics.low_stock_products.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-amber-100">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.sku}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-amber-600">{product.stock_quantity}</p>
                  <p className="text-xs text-gray-500">units</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickActionButton
            href="/dashboard/products"
            icon="📦"
            label="View Products"
            description="Manage product catalog"
          />
          <QuickActionButton
            href="/dashboard/orders"
            icon="🛒"
            label="View Orders"
            description="Manage customer orders"
          />
          <QuickActionButton
            href="/dashboard/surveys"
            icon="📋"
            label="Surveys"
            description="Project survey requests"
          />
          <QuickActionButton
            href="/dashboard/support"
            icon="💬"
            label="Support Tickets"
            description="Customer support inbox"
          />
        </div>
      </Card>

      {/* Revenue This Month */}
      {metrics && (
        <Card title="Monthly Revenue Breakdown">
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <p className="text-sm text-gray-600">Today</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(metrics.revenue_today)}
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <p className="text-sm text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(metrics.revenue_this_week)}
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {formatCurrency(metrics.revenue_this_month)}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function MetricCard({
  title,
  value,
  color,
}: {
  title: string;
  value: string | number;
  color: string;
}) {
  return (
    <Card className={`bg-gradient-to-br ${color} border-0`}>
      <p className="text-sm font-medium text-gray-700">{title}</p>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
    </Card>
  );
}

function QuickActionButton({
  href,
  icon,
  label,
  description,
}: {
  href: string;
  icon: string;
  label: string;
  description: string;
}) {
  return (
    <Link href={href}>
      <div className="p-4 bg-white border border-gray-200 rounded-lg hover:border-[#FFD400] hover:shadow-md transition-all cursor-pointer group">
        <div className="text-3xl mb-2">{icon}</div>
        <p className="font-semibold text-gray-900 group-hover:text-[#FFD400]">{label}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>
    </Link>
  );
}
