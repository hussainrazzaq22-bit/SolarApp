import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const { email, password, fullName } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { success: false, error: 'Email and password are required' },
      { status: 400 }
    );
  }

  const displayName = fullName || email.split('@')[0];

  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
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
            } catch (error) {
              // Ignored
            }
          },
        },
      }
    );

    // Create a service role client for database operations (bypasses RLS)
    // Don't use cookies with service role key - it's a service-to-service operation
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321',
      process.env.SUPABASE_SERVICE_ROLE_KEY || 'your-service-role-key'
    );

    // Sign up user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    // Create user in users table with admin role using service role
    const { error: dbError } = await supabaseAdmin
      .from('users')
      .insert([
        {
          id: data.user?.id,
          email,
          full_name: displayName,
          phone: '+1-000-0000',  // Placeholder phone
          role: 'admin',
        },
      ]);

    if (dbError) {
      // Rollback auth user if db insert fails
      try {
        await supabase.auth.admin.deleteUser(data.user?.id!);
      } catch (deleteError) {
        console.error('Failed to delete auth user during rollback:', deleteError);
      }
      return NextResponse.json(
        { success: false, error: `Failed to create user profile: ${dbError.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
      message: 'Account created successfully. You can now sign in.',
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Signup failed';
    console.error('Signup error:', errorMessage, error);
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
