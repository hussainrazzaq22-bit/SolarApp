'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ClipboardList, Eye, Filter } from 'lucide-react';
import { Card } from '@/components/Card';
import { Badge, getStatusBadgeVariant } from '@/components/Badge';
import { Survey } from '@/types';
import { formatDate } from '@/utils/format';

export default function SurveysPage() {
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [propertyFilter, setPropertyFilter] = useState('');

  useEffect(() => {
    fetchSurveys();
  }, [currentPage, statusFilter, propertyFilter]);

  async function fetchSurveys() {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage.toString(),
        per_page: '10',
        ...(statusFilter && { status: statusFilter }),
        ...(propertyFilter && { property_type: propertyFilter }),
      });

      const response = await fetch(`/api/surveys?${params}`);
      const data = await response.json();

      if (data.success && Array.isArray(data.data)) {
        setSurveys(data.data);
      } else {
        setError(data.error || 'Failed to parse surveys');
        setSurveys([]);
      }
    } catch (err) {
      setError('Failed to fetch surveys');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Survey Requests</h1>
        <p className="text-gray-600 mt-1">Manage incoming site survey requests and quotes</p>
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
              <option value="new">New</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="quote_sent">Quote Sent</option>
              <option value="accepted">Accepted</option>
              <option value="declined">Declined</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
            <select
              value={propertyFilter}
              onChange={(e) => {
                setPropertyFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
            >
              <option value="">All Types</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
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

      {/* Surveys List */}
      {!loading && surveys.length > 0 && (
        <div className="space-y-4">
          {surveys.map((survey) => (
            <Card key={survey.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{survey.full_name}</h3>
                    <Badge variant={getStatusBadgeVariant(survey.status)}>
                      {survey.status}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="text-gray-600">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                      <p className="font-medium">{survey.phone}</p>
                    </div>
                    <div className="text-gray-600">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Property Type</p>
                      <p className="font-medium capitalize">{survey.property_type}</p>
                    </div>
                    <div className="text-gray-600">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Monthly Bill</p>
                      <p className="font-medium">₨ {survey.monthly_bill.toLocaleString()}</p>
                    </div>
                    <div className="text-gray-600">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Requested</p>
                      <p className="font-medium">{formatDate(survey.created_at as string)}</p>
                    </div>
                  </div>

                  {survey.address && (
                    <div className="mt-3 p-2 bg-gray-50 rounded text-sm text-gray-600">
                      📍 {survey.address}
                    </div>
                  )}

                  {survey.scheduled_at && (
                    <div className="mt-3 p-2 bg-green-50 rounded text-sm font-medium text-green-700">
                      ✓ Scheduled: {formatDate(survey.scheduled_at as string)}
                    </div>
                  )}

                  {survey.quote_details && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-xs font-semibold text-blue-900 mb-2">QUOTE DETAILS</p>
                      <div className="text-sm">
                        <p className="text-gray-700">
                          <strong>Amount:</strong> ₨ {survey.quote_details.quote_amount?.toLocaleString()}
                        </p>
                        {survey.quote_details.system_size && (
                          <p className="text-gray-700">
                            <strong>System Size:</strong> {survey.quote_details.system_size} kW
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <div className="flex-shrink-0">
                  <Link href={`/dashboard/surveys/${survey.id}`}>
                    <button className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD400] text-[#111111] rounded-lg hover:bg-[#E6BE00] transition-colors font-medium text-sm">
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && surveys.length === 0 && !error && (
        <Card className="text-center py-12">
          <ClipboardList className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No survey requests found</p>
        </Card>
      )}

      {/* Pagination */}
      {!loading && surveys.length > 0 && (
        <div className="flex items-center justify-between">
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
              disabled={surveys.length < 10}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
