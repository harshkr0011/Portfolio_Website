import { z } from 'zod';

/**
 * Escapes HTML special characters to prevent HTML/XSS injection in outbound emails.
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Safely serializes JSON-LD payloads for inline <script type="application/ld+json">
 * by escaping characters that could terminate the script element or break JS parsing.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Strips control characters and caps length for untrusted text passed into AI prompts.
 */
export function sanitizePromptText(text: string, maxLength: number): string {
  return text
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes visitor document.referrer into a safe hostname-only token (or 'direct')
 * to prevent arbitrary URLs, query parameters, or prompt-injection payloads from reaching the LLM.
 */
export function sanitizeReferrer(raw: string | null | undefined): string {
  if (!raw || typeof raw !== 'string') return 'direct';
  const cleaned = sanitizePromptText(raw, 512);
  if (!cleaned || cleaned.toLowerCase() === 'direct') return 'direct';

  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return 'direct';
    }
    const host = parsed.hostname.toLowerCase().replace(/[^a-z0-9.-]/g, '');
    if (!host) return 'direct';
    return host.slice(0, 120);
  } catch {
    return 'direct';
  }
}

export const INQUIRY_TYPES = [
  'Job / Internship Opportunity',
  'Freelance / Full-Stack Project',
  'AI / Automation Consulting',
  'Collaboration / Open Source',
  'General Inquiry',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediate / ASAP',
  '1–2 Weeks',
  '1 Month+',
  'Flexible',
] as const;

export const BUDGET_OPTIONS = [
  'Full-Time Role',
  'Internship',
  'Under ₹25k / $300',
  '₹25k–₹1L / $300–$1.2k',
  '₹1L+ / $1.2k+',
  'Discuss Later',
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be at most 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(254, 'Email address is too long.'),
  company: z
    .string()
    .trim()
    .max(120, 'Organization must be at most 120 characters.')
    .optional(),
  contactHandle: z
    .string()
    .trim()
    .max(120, 'Phone or LinkedIn handle must be at most 120 characters.')
    .optional(),
  inquiryType: z
    .string()
    .trim()
    .max(60, 'Inquiry type is too long.')
    .optional(),
  timeline: z
    .string()
    .trim()
    .max(40, 'Timeline is too long.')
    .optional(),
  budget: z
    .string()
    .trim()
    .max(40, 'Budget/engagement value is too long.')
    .optional(),
  subject: z
    .string()
    .trim()
    .max(120, 'Subject must be at most 120 characters.')
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(4000, 'Message must be at most 4000 characters.'),
});

export type ContactFormPayload = z.infer<typeof contactFormSchema>;

export const tailorInputSchema = z.object({
  jobDescription: z
    .string()
    .trim()
    .min(50, 'Job description must be at least 50 characters.')
    .max(6000, 'Job description must be at most 6000 characters.'),
  projectExperience: z
    .string()
    .trim()
    .min(50, 'Project experience must be at least 50 characters.')
    .max(6000, 'Project experience must be at most 6000 characters.'),
});

export const ALLOWED_IMAGE_HOSTS = new Set([
  'images.credly.com',
  'media.licdn.com',
  'avatars.githubusercontent.com',
  'placehold.co',
]);

export function isExternalHttpUrl(href: string | undefined): boolean {
  if (!href) return false;
  return /^https?:\/\//i.test(href.trim());
}

export function isSafeImageSrc(src: string | undefined): boolean {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' && ALLOWED_IMAGE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

interface RateBucket {
  timestamps: number[];
}

const MAX_BUCKETS = 5000;
const rateStore = new Map<string, RateBucket>();

/**
 * Bounded in-memory sliding-window rate limiter for public Server Actions.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  now: number = Date.now()
): { allowed: boolean; remaining: number; retryAfterMs: number } {
  const bucket = rateStore.get(key) ?? { timestamps: [] };
  const cutoff = now - windowMs;
  const active = bucket.timestamps.filter((ts) => ts > cutoff);

  if (active.length >= maxRequests) {
    const oldest = active[0] ?? now;
    const retryAfterMs = Math.max(0, oldest + windowMs - now);
    rateStore.set(key, { timestamps: active });
    return { allowed: false, remaining: 0, retryAfterMs };
  }

  active.push(now);
  if (!rateStore.has(key) && rateStore.size >= MAX_BUCKETS) {
    // Evict oldest inserted entry to prevent unbounded memory growth
    const firstKey = rateStore.keys().next().value;
    if (firstKey !== undefined) {
      rateStore.delete(firstKey);
    }
  }
  rateStore.set(key, { timestamps: active });
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - active.length),
    retryAfterMs: 0,
  };
}

export function resetRateLimiterForTesting(): void {
  rateStore.clear();
}
