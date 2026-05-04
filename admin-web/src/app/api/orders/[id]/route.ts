import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

async function getAdminSupabase() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-local-anon-key',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch (error) {}
        },
      },
    }
  );
}

async function checkAdmin(supabase: any, userId: string) {
  const { data: userData } = await supabase.from('users').select('role').eq('id', userId).single();
  return userData && ['admin', 'super_admin'].includes(userData.role);
}

// GET: Get order detail with items
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await getAdminSupabase();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const isAdmin = await checkAdmin(supabase, user.id);
    if (!isAdmin) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    // Get order with user info
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*, users(full_name, email, phone, city)')
      .eq('id', id)
      .single();

    if (orderError) return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });

    // Get order items
    const { data: items, error: itemsError } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', id);

    if (itemsError) throw itemsError;

    return NextResponse.json({ success: true, data: { ...order, items } });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to fetch order' }, { status: 500 });
  }
}

// PATCH: Update order or order status
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await getAdminSupabase();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const isAdmin = await checkAdmin(supabase, user.id);
    if (!isAdmin) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { status, admin_notes, payment_status } = body;

    const updates: any = {};
    if (status) updates.status = status;
    if (admin_notes) updates.admin_notes = admin_notes;
    if (payment_status) updates.payment_status = payment_status;
    updates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('orders')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to update order' }, { status: 500 });
  }
}
