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

// GET: Get survey detail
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

    const { data, error } = await supabase
      .from('surveys')
      .select('*, users(full_name, email, phone)')
      .eq('id', id)
      .single();

    if (error) return NextResponse.json({ success: false, error: 'Survey not found' }, { status: 404 });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to fetch survey' }, { status: 500 });
  }
}

// PATCH: Update survey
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
    const { status, scheduled_at, quote_amount, quote_details } = body;

    const updates: any = {};
    if (status) updates.status = status;
    if (scheduled_at) updates.scheduled_at = scheduled_at;
    if (quote_amount !== undefined) updates.quote_amount = quote_amount;
    if (quote_details) updates.quote_details = quote_details;

    const { data, error } = await supabase
      .from('surveys')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return NextResponse.json({ success: false, error: error.message }, { status: 400 });

    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message || 'Failed to update survey' }, { status: 500 });
  }
}
