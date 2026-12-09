'use server';

import { z } from 'zod';
import { generatePersonalizedWelcome } from '@/ai/flows/personalized-welcome';
import { tailorExperience, type TailorExperienceInput } from '@/ai/flows/tailor-experience';
import { Resend } from 'resend';

// --- AI WELCOME ACTION ---
export async function getWelcomeMessage(referrer: string | null) {
  try {
    if (!process.env.GOOGLE_GENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.GOOGLE_AI_API_KEY) {
      return {
        message: 'Building resilient full-stack systems and AI-powered web products.',
      };
    }
    const response = await generatePersonalizedWelcome({ referrer: referrer || 'direct' });
    return response;
  } catch (error) {
    console.error('AI welcome message generation failed:', error);
    return {
      message: 'Building resilient full-stack systems and AI-powered web products.',
    };
  }
}

// --- PORTFOLIO TAILOR ACTION ---
export async function generateTailoredSummary(input: TailorExperienceInput) {
  try {
    const response = await tailorExperience(input);
    return { success: true, summary: response.summary };
  } catch (error) {
    console.error('AI summary generation failed:', error);
    return { success: false, message: 'Failed to generate summary. Please try again.' };
  }
}

// --- CONTACT FORM ACTION ---
const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().trim().email('Please provide a valid email address.'),
  subject: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function submitContactForm(payload: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || 'Invalid form submission.',
    };
  }

  const { name, email, subject, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL || 'harshkr0011@gmail.com';

  if (!apiKey) {
    return {
      success: false,
      message:
        'Email delivery is not configured in this environment yet. Please email harshkr0011@gmail.com directly.',
    };
  }

  try {
    const resend = new Resend(apiKey);
    const response = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: recipient,
      replyTo: email,
      subject: subject
        ? `[harshkr0011.in] ${subject} — ${name}`
        : `New Portfolio Inquiry from ${name}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
             <p><strong>Email:</strong> ${escapeHtml(email)}</p>
             ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ''}
             <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`,
    });

    if ((response as { error?: { message?: string } })?.error) {
      throw new Error((response as { error?: { message?: string } }).error?.message || 'Email provider error');
    }

    return { success: true };
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Failed to send message.';
    console.error('Contact form delivery error:', errMessage);
    return { success: false, message: errMessage };
  }
}
