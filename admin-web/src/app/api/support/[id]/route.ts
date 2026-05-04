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

async function checkStaff(supabase: any, userId: string) {
  const { data: userData } = await supabase.from('users').select('role').eq('id', userId).single();
  return userData && ['admin', 'support_agent', 'super_admin'].includes(userData.role);
}

// GET: Get ticket detail
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await getAdminSupabase();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const isStaff = await checkStaff(supabase, user.id);
    if (!isStaff) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const { data, error } = await supabase
      .from('support_tickets')
      .select('*, user:user_id(full_name, email, phone), assigned_to(full_name, email), orders(order_number)')
      .eq('id', id)
      .single();

    if (error) return NextResponse.json({ success: false, error: 'Ticket not found' }, { status: 404 });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to fetch ticket' }, { status: 500 });
  }
}

// PATCH: Update ticket
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await getAdminSupabase();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

    const isStaff = await checkStaff(supabase, user.id);
    if (!isStaff) return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { status, assigned_to, resolved_at } = body;

    const updates: any = {};
    if (status) updates.status = status;
    if (assigned_to) updates.assigned_to = assigned_to;
    if (resolved_at) updates.resolved_at = resolved_at;

    const { data, error } = await supabase
      .from('support_tickets')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to update ticket' }, { status: 500 });
  }
}
