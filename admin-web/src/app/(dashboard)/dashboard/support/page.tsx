'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LifeBuoy, Filter } from 'lucide-react';
import { Card } from '@/components/Card';
import { Badge, getStatusBadgeVariant } from '@/components/Badge';
import { SupportTicketDetail } from '@/types';
import { formatDate } from '@/utils/format';

const CATEGORY_LABELS: Record<string, string> = {
  product_defect: 'Product Defect',
  installation_issue: 'Installation Issue',
  billing: 'Billing Dispute',
  general: 'General Query',
};

export default function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicketDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetchTickets();
  }, [currentPage, statusFilter, categoryFilter]);

  async function fetchTickets() {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        per_page: '12',
        ...(statusFilter && { status: statusFilter }),
        ...(categoryFilter && { category: categoryFilter }),
      });

      const response = await fetch(`/api/support?${params}`);
      const data = await response.json();

      if (data.success && Array.isArray(data.data)) {
        setTickets(data.data);
      } else {
        setError(data.error || 'Failed to parse tickets');
        setTickets([]);
      }
    } catch (err) {
      setError('Failed to fetch support tickets');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Support Tickets</h1>
        <p className="text-gray-600 mt-1">Manage and resolve customer support requests</p>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex gap-3 flex-wrap items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
            >
              <option value="">All Statuses</option>
              <option value="open">Open</option>
              <option value="in_review">In Review</option>
              <option value="awaiting_customer">Awaiting Customer</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
            >
              <option value="">All Categories</option>
              <option value="product_defect">Product Defect</option>
              <option value="installation_issue">Installation Issue</option>
              <option value="billing">Billing Dispute</option>
              <option value="general">General Query</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Error State */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-800">{error}</p>
        </Card>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-[#FFD400] border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Tickets List */}
      {!loading && tickets.length > 0 && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Submitted</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <p className="font-medium text-gray-900 line-clamp-1">{ticket.subject}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{ticket.description}</p>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-700">
                        {CATEGORY_LABELS[ticket.category] || ticket.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {ticket.user ? (
                        <>
                          <p className="font-medium">{ticket.user.full_name}</p>
                          <p className="text-xs text-gray-500">{ticket.user.email}</p>
                        </>
                      ) : (
                        'Unknown'
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusBadgeVariant(ticket.status)}>
                        {ticket.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {formatDate(ticket.created_at as string)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <Link href={`/dashboard/support/${ticket.id}`}>
                        <button className="text-[#FFD400] hover:text-[#E6BE00] font-medium text-sm hover:underline">
                          View →
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Page <span className="font-semibold">{currentPage}</span>
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={tickets.length < 12}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Empty State */}
      {!loading && tickets.length === 0 && !error && (
        <Card className="text-center py-12">
          <LifeBuoy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No support tickets found</p>
        </Card>
      )}
    </div>
  );
}
