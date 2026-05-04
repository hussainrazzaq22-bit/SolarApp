'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Phone, Mail, MessageCircle } from 'lucide-react';
import { Card } from '@/components/Card';
import { Badge, getStatusBadgeVariant } from '@/components/Badge';
import { Button } from '@/components/Button';
import { SupportTicketDetail } from '@/types';
import { formatDate } from '@/utils/format';

const CATEGORY_LABELS: Record<string, string> = {
  product_defect: 'Product Defect',
  installation_issue: 'Installation Issue',
  billing: 'Billing Dispute',
  general: 'General Query',
};

export default function SupportDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [ticket, setTicket] = useState<SupportTicketDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [resolutionNote, setResolutionNote] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);

  useEffect(() => {
    fetchTicketDetail();
  }, [id]);

  async function fetchTicketDetail() {
    try {
      setLoading(true);
      const response = await fetch(`/api/support/${id}`);
      const data = await response.json();

      if (data.success) {
        setTicket(data.data);
        if (data.data.resolution_notes) {
          setResolutionNote(data.data.resolution_notes);
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch ticket details');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(newStatus: string) {
    if (!ticket) return;

    try {
      setSavingStatus(true);
      const response = await fetch(`/api/support/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: newStatus,
          resolution_notes: resolutionNote || undefined,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setTicket(data.data);
        setStatusFilter('');
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Failed to update ticket');
    } finally {
      setSavingStatus(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="inline-block w-8 h-8 border-4 border-[#FFD400] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="space-y-6">
        <Link href="/dashboard/support">
          <Button variant="ghost">← Back to Tickets</Button>
        </Link>
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-800">{error || 'Ticket not found'}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/dashboard/support" className="text-[#FFD400] hover:text-[#E6BE00] font-medium text-sm mb-2 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Tickets
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">{ticket.subject}</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Created {formatDate(ticket.created_at as string)}</p>
          <Badge variant={getStatusBadgeVariant(ticket.status)} className="mt-2">
            {ticket.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Description */}
          <Card title="Ticket Details">
            <div className="space-y-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Category</p>
                <p className="font-medium text-gray-900">{CATEGORY_LABELS[ticket.category]}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Description</p>
                <p className="text-gray-700 whitespace-pre-wrap">{ticket.description}</p>
              </div>
            </div>
          </Card>

          {/* Resolution Notes */}
          <Card title="Resolution Notes">
            <div className="space-y-3">
              <textarea
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
                placeholder="Add resolution notes..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400] font-mono text-sm"
                rows={6}
              />
              <p className="text-xs text-gray-500">Internal notes only - not visible to customer</p>
            </div>
          </Card>

          {/* Related Order */}
          {ticket.order && (
            <Card title="Related Order">
              <Link href={`/dashboard/orders/${ticket.order_id}`}>
                <div className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <p className="font-medium text-[#FFD400]">{ticket.order.order_number}</p>
                  <p className="text-sm text-gray-600 mt-1">Total: ₨ {ticket.order.grand_total.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Status: {ticket.order.status}</p>
                </div>
              </Link>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          {ticket.user && (
            <Card title="Customer">
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900">{ticket.user.full_name}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                    <Mail className="w-4 h-4" />
                    {ticket.user.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <Phone className="w-4 h-4" />
                    {ticket.user.phone}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Assign Support Agent */}
          {ticket.assigned_agent && (
            <Card title="Assigned To">
              <p className="font-medium text-gray-900">{ticket.assigned_agent.full_name}</p>
              <p className="text-sm text-gray-600 mt-1">{ticket.assigned_agent.email}</p>
            </Card>
          )}

          {/* Update Status */}
          <Card title="Update Ticket">
            <div className="space-y-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
              >
                <option value="">Change status...</option>
                <option value="open">Open</option>
                <option value="in_review">In Review</option>
                <option value="awaiting_customer">Awaiting Customer</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              {statusFilter && (
                <Button
                  variant="primary"
                  onClick={() => handleStatusUpdate(statusFilter)}
                  loading={savingStatus}
                  className="w-full"
                >
                  Update Status
                </Button>
              )}
            </div>
          </Card>

          {/* Timeline */}
          <Card title="Timeline">
            <div className="space-y-4">
              <div className="relative pl-6 pb-4 border-l-2 border-gray-300">
                <div className="absolute left-0 top-0 w-3 h-3 bg-[#FFD400] rounded-full -translate-x-1.5 -translate-y-1.5"></div>
                <p className="text-xs text-gray-500">Created</p>
                <p className="font-medium text-gray-900">{formatDate(ticket.created_at as string)}</p>
              </div>

              {ticket.resolved_at && (
                <div className="relative pl-6 border-l-2 border-gray-300">
                  <div className="absolute left-0 top-0 w-3 h-3 bg-green-500 rounded-full -translate-x-1.5 -translate-y-1.5"></div>
                  <p className="text-xs text-gray-500">Resolved</p>
                  <p className="font-medium text-gray-900">{formatDate(ticket.resolved_at as string)}</p>
                </div>
              )}
            </div>
          </Card>

          {/* Quick Info */}
          <Card title="Info">
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Ticket ID</p>
                <p className="font-mono text-xs text-gray-900 break-all mt-1">{ticket.id}</p>
              </div>
              <div>
                <p className="text-gray-600">Category</p>
                <p className="font-medium text-gray-900">{CATEGORY_LABELS[ticket.category]}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
