import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variantStyles = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  };

  return (
    <span className={clsx('px-3 py-1 text-sm font-medium rounded-full', variantStyles[variant], className)}>
      {children}
    </span>
  );
}

export function getStatusBadgeVariant(status: string): BadgeProps['variant'] {
  const statusVariantMap: Record<string, BadgeProps['variant']> = {
    // Order statuses
    pending: 'warning',
    processing: 'info',
    packed: 'info',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'error',
    // Survey statuses
    new: 'warning',
    scheduled: 'info',
    completed: 'success',
    quote_sent: 'info',
    accepted: 'success',
    declined: 'error',
    // Ticket statuses
    open: 'error',
    in_review: 'info',
    awaiting_customer: 'warning',
    resolved: 'success',
    closed: 'default',
    // Payment statuses
    unpaid: 'warning',
    paid: 'success',
    refunded: 'error',
  };

  return statusVariantMap[status] || 'default';
}
