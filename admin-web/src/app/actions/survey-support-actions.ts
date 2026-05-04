'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function updateSurveyStatus(surveyId: string, status: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('surveys')
    .update({ status })
    .eq('id', surveyId);

  if (error) throw new Error(error.message);
  revalidatePath('/dashboard/surveys');
  return { success: true };
}

export async function scheduleSurvey(surveyId: string, scheduledAt: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from('surveys')
    .update({ scheduled_at: scheduledAt, status: 'scheduled' })
    .eq('id', surveyId);

  if (error) throw new Error(error.message);
  revalidatePath('/dashboard/surveys');
  return { success: true };
}

export async function updateTicketStatus(ticketId: string, status: string) {
  const supabase = await createClient();
  const updateData: any = { status };
  if (status === 'resolved') {
    updateData.resolved_at = new Date().toISOString();
  }
  const { error } = await supabase
    .from('support_tickets')
    .update(updateData)
    .eq('id', ticketId);

  if (error) throw new Error(error.message);
  revalidatePath('/dashboard/support');
  return { success: true };
}
