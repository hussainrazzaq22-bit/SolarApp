'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Package, MapPin, Phone, Mail } from 'lucide-react';
import { Card } from '@/components/Card';
import { Badge, getStatusBadgeVariant } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Order, OrderItem, OrderDetail } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  async function fetchOrderDetail() {
    try {
      setLoading(true);
      const response = await fetch(`/api/orders/${id}`);
      const data = await response.json();

      if (data.success) {
        setOrder(data.data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch order details');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(newStatus: string) {
    if (!order) return;

    try {
      setUpdating(true);
      const response = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      if (data.success) {
        setOrder({ ...order, status: newStatus as any });
        setStatusFilter('');
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Failed to update order status');
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="inline-block w-8 h-8 border-4 border-[#FFD400] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="space-y-6">
        <Link href="/dashboard/orders">
          <Button variant="ghost">← Back to Orders</Button>
        </Link>
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-800">{error || 'Order not found'}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/dashboard/orders" className="text-[#FFD400] hover:text-[#E6BE00] font-medium text-sm mb-2 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">Order {order.order_number}</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Ordered on {formatDate(order.created_at as string)}</p>
          <Badge variant={getStatusBadgeVariant(order.status)} className="mt-2">
            {order.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card title="Order Items">
            <div className="space-y-4">
              {order.items && order.items.length > 0 ? (
                order.items.map((item: any) => (
                  <div key={item.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      {item.product?.images?.[0] ? (
                        <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <Package className="w-6 h-6 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900">{item.product?.name}</p>
                      <p className="text-sm text-gray-600">SKU: {item.product?.sku}</p>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-semibold text-gray-900">{formatCurrency(item.unit_price)}</p>
                      <p className="text-sm text-gray-600">{formatCurrency(item.unit_price * item.quantity)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600">No items in this order</p>
              )}
            </div>
          </Card>

          {/* Order Summary */}
          <Card title="Price Summary">
            <div className="space-y-3 divide-y divide-gray-200">
              <div className="flex justify-between">
                <p className="text-gray-600">Subtotal</p>
                <p className="font-medium">{formatCurrency(order.subtotal)}</p>
              </div>
              {(order.tax_amount || 0) > 0 && (
                <div className="flex justify-between pt-3">
                  <p className="text-gray-600">Tax</p>
                  <p className="font-medium">{formatCurrency(order.tax_amount || 0)}</p>
                </div>
              )}
              {(order.shipping_cost || 0) > 0 && (
                <div className="flex justify-between pt-3">
                  <p className="text-gray-600">Shipping</p>
                  <p className="font-medium">{formatCurrency(order.shipping_cost || 0)}</p>
                </div>
              )}
              <div className="flex justify-between pt-3">
                <p className="font-semibold text-lg">Total</p>
                <p className="font-bold text-lg text-[#FFD400]">{formatCurrency(order.grand_total)}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status Update */}
          <Card title="Update Status">
            <div className="space-y-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
              >
                <option value="">Change status...</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="packed">Packed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              {statusFilter && (
                <Button
                  variant="primary"
                  onClick={() => handleStatusUpdate(statusFilter)}
                  loading={updating}
                  className="w-full"
                >
                  Update Status
                </Button>
              )}
            </div>
          </Card>

          {/* Payment Info */}
          <Card title="Payment">
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Method</p>
                <p className="font-medium text-gray-900 capitalize">{order.payment_method}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Status</p>
                <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  order.payment_status === 'paid' ? 'bg-green-100 text-green-800' :
                  order.payment_status === 'unpaid' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {order.payment_status}
                </span>
              </div>
            </div>
          </Card>

          {/* Customer Info */}
          {order.user && (
            <Card title="Customer">
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-gray-900">{order.user.full_name}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <Mail className="w-4 h-4" />
                    {order.user.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <Phone className="w-4 h-4" />
                    {order.user.phone}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Delivery Address */}
          {order.delivery_address && (
            <Card title="Delivery Address">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-1" />
                <p className="text-gray-700 text-sm">
                  {typeof order.delivery_address === 'object'
                    ? `${order.delivery_address.street}, ${order.delivery_address.city}, ${order.delivery_address.postal_code}`
                    : order.delivery_address}
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
