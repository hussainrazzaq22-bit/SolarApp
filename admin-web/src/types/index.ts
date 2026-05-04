// User and Auth Types
export type UserRole = 'customer' | 'admin' | 'support_agent' | 'super_admin';

export interface User {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Product Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  icon_url?: string;
  is_active: boolean;
}

export interface Product {
  id: string;
  category_id?: string;
  sku: string;
  name: string;
  brand: string;
  description?: string;
  specifications?: Record<string, any>;
  price: number;
  stock_quantity: number;
  images?: string[];
  is_active: boolean;
  is_deleted: boolean;
  created_at: string;
}

export interface ProductWithCategory extends Product {
  category?: Category;
}

// Order Types
export type OrderStatus = 'pending' | 'processing' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'bank_transfer' | 'cod' | 'online_payment';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface DeliveryAddress {
  street: string;
  city: string;
  province: string;
  postal_code: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  product_snapshot: {
    id: string;
    name: string;
    sku: string;
    price: number;
    image?: string;
  };
  quantity: number;
  unit_price: number;
  line_total: number;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: OrderStatus;
  delivery_address: DeliveryAddress;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  subtotal: number;
  delivery_fee: number;
  shipping_cost?: number;
  tax_amount?: number;
  grand_total: number;
  admin_notes?: string;
  created_at: string;
  updated_at: string;
}

export interface OrderDetail extends Order {
  user?: User;
  items?: OrderItem[];
}

// Survey Types
export type PropertyType = 'residential' | 'commercial' | 'industrial' | 'agricultural';
export type SurveyStatus = 'new' | 'scheduled' | 'completed' | 'quote_sent' | 'accepted' | 'declined';

export interface Survey {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  property_type: PropertyType;
  address: string;
  monthly_bill: number;
  preferred_date: string;
  notes?: string;
  status: SurveyStatus;
  scheduled_at?: string;
  quote_amount?: number;
  quote_details?: Record<string, any>;
  created_at: string;
}

export interface SurveyWithUser extends Survey {
  user?: User;
}

// Support Ticket Types
export type TicketCategory = 'product_defect' | 'installation_issue' | 'billing' | 'general';
export type TicketStatus = 'open' | 'in_review' | 'awaiting_customer' | 'resolved' | 'closed';

export interface SupportTicket {
  id: string;
  user_id: string;
  order_id?: string;
  assigned_to?: string;
  category: TicketCategory;
  subject: string;
  description: string;
  attachments?: string[];
  status: TicketStatus;
  resolved_at?: string;
  created_at: string;
}

export interface SupportTicketDetail extends SupportTicket {
  user?: User;
  assigned_agent?: User;
  order?: Order;
  messages?: TicketMessage[];
}

export interface TicketMessage {
  id: string;
  ticket_id: string;
  user_id: string;
  message: string;
  attachments?: string[];
  created_at: string;
  user?: User;
}

// Dashboard Types
export interface DashboardMetrics {
  total_revenue: number;
  revenue_today: number;
  revenue_this_week: number;
  revenue_this_month: number;
  new_orders_count: number;
  orders_by_status: Record<OrderStatus, number>;
  registered_users_this_week: number;
  active_survey_requests: number;
  open_support_tickets: number;
  low_stock_products: Product[];
}

export interface OrderTrend {
  date: string;
  count: number;
  revenue: number;
}

export interface CategoryRevenue {
  category: string;
  revenue: number;
  percentage: number;
}

export interface TopProduct {
  id: string;
  name: string;
  quantity_sold: number;
  revenue: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

export interface ApiBadRequest {
  success: false;
  error: string;
}

export interface ApiUnauthorized {
  success: false;
  error: 'Unauthorized';
}

export interface ApiForbidden {
  success: false;
  error: 'Forbidden';
}

export interface ApiServerError {
  success: false;
  error: string;
}

// Request/Response Payloads
export interface CreateProductRequest {
  category_id?: string;
  sku: string;
  name: string;
  brand: string;
  description?: string;
  specifications?: Record<string, any>;
  price: number;
  stock_quantity: number;
  images?: string[];
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  is_active?: boolean;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}

export interface UpdateSurveyRequest {
  status?: SurveyStatus;
  scheduled_at?: string;
  quote_amount?: number;
  quote_details?: Record<string, any>;
}

export interface CreateSurveyQuoteRequest {
  survey_id: string;
  amount: number;
  details: Record<string, any>;
}

export interface AssignTicketRequest {
  assigned_to: string;
}

export interface ReplyToTicketRequest {
  message: string;
  attachments?: string[];
}

// Filter Types
export interface ProductFilters {
  category_id?: string;
  brand?: string;
  price_min?: number;
  price_max?: number;
  stock_status?: 'in_stock' | 'low_stock' | 'out_of_stock';
  is_active?: boolean;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface OrderFilters {
  status?: OrderStatus;
  payment_status?: PaymentStatus;
  date_from?: string;
  date_to?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface TicketFilters {
  status?: TicketStatus;
  category?: TicketCategory;
  assigned_to?: string;
  date_from?: string;
  date_to?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

export interface SurveyFilters {
  status?: SurveyStatus;
  property_type?: PropertyType;
  date_from?: string;
  date_to?: string;
  search?: string;
  page?: number;
  per_page?: number;
}

// Audit Log Types
export interface AuditLog {
  id: string;
  admin_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  changes?: Record<string, any>;
  created_at: string;
}
