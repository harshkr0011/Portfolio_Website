'use server';

import { headers } from 'next/headers';
import { generatePersonalizedWelcome } from '@/ai/flows/personalized-welcome';
import { tailorExperience, type TailorExperienceInput } from '@/ai/flows/tailor-experience';
import { Resend } from 'resend';
import {
  checkRateLimit,
  contactFormSchema,
  escapeHtml,
  sanitizePromptText,
  sanitizeReferrer,
  tailorInputSchema,
  type ContactFormPayload,
} from '@/lib/security';

async function getClientRateKey(action: string): Promise<string> {
  try {
    const h = await headers();
    const forwarded = h.get('x-forwarded-for')?.split(',')[0]?.trim();
    const realIp = h.get('x-real-ip')?.trim();
    const ip = forwarded || realIp || 'local';
    return `${action}:${ip}`;
  } catch {
    return `${action}:local`;
  }
}

// --- AI WELCOME ACTION ---
export async function getWelcomeMessage(referrer: string | null) {
  const defaultGreeting = 'Building resilient full-stack systems and AI-powered web products.';
  try {
    if (!process.env.GOOGLE_GENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.GOOGLE_AI_API_KEY) {
      return { message: defaultGreeting };
    }

    const rateKey = await getClientRateKey('welcome');
    const rate = checkRateLimit(rateKey, 20, 60_000);
    if (!rate.allowed) {
      return { message: defaultGreeting };
    }

    const safeReferrer = sanitizeReferrer(referrer);
    const response = await generatePersonalizedWelcome({ referrer: safeReferrer });
    return response;
  } catch (error) {
    console.error('AI welcome message generation failed:', error);
    return { message: defaultGreeting };
  }
}

// --- PORTFOLIO TAILOR ACTION ---
export async function generateTailoredSummary(input: TailorExperienceInput) {
  const parsed = tailorInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || 'Invalid input lengths provided.',
    };
  }

  if (!process.env.GOOGLE_GENAI_API_KEY && !process.env.GEMINI_API_KEY && !process.env.GOOGLE_AI_API_KEY) {
    return {
      success: false,
      message: 'AI summary generation is not configured in this environment.',
    };
  }

  const rateKey = await getClientRateKey('tailor');
  const rate = checkRateLimit(rateKey, 5, 60_000);
  if (!rate.allowed) {
    return {
      success: false,
      message: 'Too many summary requests. Please wait a minute and try again.',
    };
  }

  try {
    const response = await tailorExperience({
      jobDescription: sanitizePromptText(parsed.data.jobDescription, 6000),
      projectExperience: sanitizePromptText(parsed.data.projectExperience, 6000),
    });
    return { success: true, summary: response.summary };
  } catch (error) {
    console.error('AI summary generation failed:', error);
    return { success: false, message: 'Failed to generate summary. Please try again.' };
  }
}

// --- CONTACT FORM ACTION ---
export async function submitContactForm(payload: ContactFormPayload) {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || 'Invalid form submission.',
    };
  }

  const rateKey = await getClientRateKey('contact');
  const rate = checkRateLimit(rateKey, 5, 60_000);
  if (!rate.allowed) {
    return {
      success: false,
      message: 'Too many messages sent recently. Please wait a minute before trying again.',
    };
  }

  const {
    name,
    email,
    company,
    contactHandle,
    inquiryType,
    timeline,
    budget,
    subject,
    message,
  } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL || 'harshkr0011@gmail.com';
  const sender = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

  if (!apiKey) {
    return {
      success: false,
      message:
        'Email delivery is not configured in this environment yet. Please email harshkr0011@gmail.com directly.',
    };
  }

  const cleanLine = (val?: string) => (val ? val.replace(/[\r\n]+/g, ' ').trim() : '');
  const cleanName = cleanLine(name);
  const cleanSubject = cleanLine(subject);
  const cleanInquiry = cleanLine(inquiryType);

  const safeSubjectHeader = cleanSubject
    ? `[harshkr0011.in] ${cleanInquiry ? `[${cleanInquiry}] ` : ''}${cleanSubject} — ${cleanName}`
    : `[harshkr0011.in] ${cleanInquiry || 'Portfolio Inquiry'} from ${cleanName}`;

  const metadataFields: Array<{ label: string; value?: string }> = [
    { label: 'Name', value: name },
    { label: 'Email', value: email },
    { label: 'Company / Org', value: company },
    { label: 'Phone / LinkedIn', value: contactHandle },
    { label: 'Inquiry Type', value: inquiryType },
    { label: 'Timeline', value: timeline },
    { label: 'Budget / Scope', value: budget },
    { label: 'Subject', value: subject },
  ].filter((row) => Boolean(row.value && row.value.trim().length > 0));

  const htmlRows = metadataFields
    .map(
      (row) =>
        `<tr>
          <td style="padding:6px 12px 6px 0;color:#64748b;font-weight:600;vertical-align:top;white-space:nowrap;">${escapeHtml(row.label)}:</td>
          <td style="padding:6px 0;color:#0f172a;">${escapeHtml(row.value!)}</td>
        </tr>`
    )
    .join('');

  const textBody = [
    ...metadataFields.map((row) => `${row.label}: ${row.value}`),
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const resend = new Resend(apiKey);
    const response = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,
      subject: safeSubjectHeader,
      text: textBody,
      html: `<div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;padding:20px;border:1px solid #e2e8f0;border-radius:12px;">
               <h2 style="margin:0 0 14px;font-size:18px;color:#0f172a;">New Portfolio Inquiry</h2>
               <table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>
               <div style="margin-top:16px;padding-top:14px;border-top:1px solid #e2e8f0;">
                 <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#475569;">Message</p>
                 <p style="margin:0;font-size:14px;line-height:1.6;color:#0f172a;">${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
               </div>
             </div>`,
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
