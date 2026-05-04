'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Phone, Mail, MapPin, TrendingUp } from 'lucide-react';
import { Card } from '@/components/Card';
import { Badge, getStatusBadgeVariant } from '@/components/Badge';
import { Button } from '@/components/Button';
import { SurveyWithUser } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

export default function SurveyDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [survey, setSurvey] = useState<SurveyWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quoteAmount, setQuoteAmount] = useState('');
  const [systemSize, setSystemSize] = useState('');
  const [savingQuote, setSavingQuote] = useState(false);

  useEffect(() => {
    fetchSurveyDetail();
  }, [id]);

  async function fetchSurveyDetail() {
    try {
      setLoading(true);
      const response = await fetch(`/api/surveys/${id}`);
      const data = await response.json();

      if (data.success) {
        setSurvey(data.data);
        if (data.data.quote_details?.quote_amount) {
          setQuoteAmount(data.data.quote_details.quote_amount.toString());
        }
        if (data.data.quote_details?.system_size) {
          setSystemSize(data.data.quote_details.system_size.toString());
        }
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to fetch survey details');
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveQuote() {
    if (!survey || !quoteAmount) {
      alert('Please enter a quote amount');
      return;
    }

    try {
      setSavingQuote(true);
      const response = await fetch(`/api/surveys/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'quote_sent',
          quote_details: {
            quote_amount: parseFloat(quoteAmount),
            system_size: systemSize ? parseFloat(systemSize) : undefined,
          },
        }),
      });

      const data = await response.json();
      if (data.success) {
        setSurvey(data.data);
        alert('Quote saved and sent to customer');
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Failed to save quote');
    } finally {
      setSavingQuote(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="inline-block w-8 h-8 border-4 border-[#FFD400] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !survey) {
    return (
      <div className="space-y-6">
        <Link href="/dashboard/surveys">
          <Button variant="ghost">← Back to Surveys</Button>
        </Link>
        <Card className="border-red-200 bg-red-50">
          <p className="text-red-800">{error || 'Survey not found'}</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/dashboard/surveys" className="text-[#FFD400] hover:text-[#E6BE00] font-medium text-sm mb-2 inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Surveys
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">{survey.full_name}</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Submitted {formatDate(survey.created_at as string)}</p>
          <Badge variant={getStatusBadgeVariant(survey.status)} className="mt-2">
            {survey.status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Property Details */}
          <Card title="Property Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Property Type</p>
                <p className="text-lg font-semibold text-gray-900 capitalize">{survey.property_type}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Monthly Bill</p>
                <p className="text-lg font-semibold text-gray-900">{formatCurrency(survey.monthly_bill)}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Address</p>
                <div className="flex gap-2 text-gray-700">
                  <MapPin className="w-5 h-5 text-[#FFD400] flex-shrink-0 mt-0.5" />
                  <p>{survey.address}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card title="Contact Information">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                  <p className="text-gray-900">{survey.phone}</p>
                </div>
              </div>
              {survey.user?.email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                    <p className="text-gray-900">{survey.user?.email}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Quote Details */}
          {survey.quote_details && survey.status === 'quote_sent' && (
            <Card title="Quote Summary" className="border-blue-200 bg-blue-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Quote Amount</p>
                  <p className="text-2xl font-bold text-[#FFD400]">{formatCurrency(survey.quote_details.quote_amount)}</p>
                </div>
                {survey.quote_details.system_size && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">System Size</p>
                    <p className="text-2xl font-bold text-gray-900">{survey.quote_details.system_size} kW</p>
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timeline */}
          <Card title="Timeline">
            <div className="space-y-4">
              <div className="relative pl-6 pb-4 border-l-2 border-gray-300">
                <div className="absolute left-0 top-0 w-3 h-3 bg-[#FFD400] rounded-full -translate-x-1.5 -translate-y-1.5"></div>
                <p className="text-xs text-gray-500">Submitted</p>
                <p className="font-medium text-gray-900">{formatDate(survey.created_at as string)}</p>
              </div>

              {survey.scheduled_at && (
                <div className="relative pl-6 pb-4 border-l-2 border-gray-300">
                  <div className="absolute left-0 top-0 w-3 h-3 bg-blue-500 rounded-full -translate-x-1.5 -translate-y-1.5"></div>
                  <p className="text-xs text-gray-500">Scheduled</p>
                  <p className="font-medium text-gray-900">{formatDate(survey.scheduled_at as string)}</p>
                </div>
              )}

              {survey.status === 'quote_sent' && (
                <div className="relative pl-6 border-l-2 border-gray-300">
                  <div className="absolute left-0 top-0 w-3 h-3 bg-green-500 rounded-full -translate-x-1.5 -translate-y-1.5"></div>
                  <p className="text-xs text-gray-500">Quote Sent</p>
                  <p className="font-medium text-gray-900">Pending response</p>
                </div>
              )}
            </div>
          </Card>

          {/* Quick Actions */}
          {survey.status !== 'quote_sent' && survey.status !== 'accepted' && (
            <Card title="Generate Quote">
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">System Size (kW)</label>
                  <input
                    type="number"
                    value={systemSize}
                    onChange={(e) => setSystemSize(e.target.value)}
                    placeholder="e.g., 5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quote Amount (PKR)</label>
                  <input
                    type="number"
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#FFD400]"
                  />
                </div>
                <Button
                  variant="primary"
                  onClick={handleSaveQuote}
                  loading={savingQuote}
                  className="w-full"
                >
                  Send Quote to Customer
                </Button>
              </div>
            </Card>
          )}

          {/* Status Badge */}
          <Card title="Current Status">
            <div className="space-y-2">
              <Badge variant={getStatusBadgeVariant(survey.status)} className="mb-3">
                {survey.status}
              </Badge>
              <p className="text-sm text-gray-600">
                {survey.status === 'new' && 'Survey request received. Schedule a survey appointment.'}
                {survey.status === 'scheduled' && 'Survey is scheduled. Awaiting completion.'}
                {survey.status === 'completed' && 'Survey completed. Ready to send quote.'}
                {survey.status === 'quote_sent' && 'Quote has been sent to customer.'}
                {survey.status === 'accepted' && 'Quote accepted by customer.'}
                {survey.status === 'declined' && 'Quote declined by customer.'}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
