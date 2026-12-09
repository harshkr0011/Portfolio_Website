import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkRateLimit,
  contactFormSchema,
  escapeHtml,
  isExternalHttpUrl,
  isSafeImageSrc,
  resetRateLimiterForTesting,
  safeJsonLd,
  sanitizePromptText,
  sanitizeReferrer,
  tailorInputSchema,
} from '../src/lib/security.ts';

test('SEC-01: contactFormSchema rejects invalid, empty, and oversized inputs', () => {
  assert.equal(contactFormSchema.safeParse({ name: '', email: 'bad', message: 'short' }).success, false);
  assert.equal(
    contactFormSchema.safeParse({
      name: 'A'.repeat(101),
      email: 'valid@example.com',
      message: 'Valid message body over ten chars',
    }).success,
    false
  );
  assert.equal(
    contactFormSchema.safeParse({
      name: 'Harsh',
      email: 'valid@example.com',
      message: 'M'.repeat(4001),
    }).success,
    false
  );
  assert.equal(
    contactFormSchema.safeParse({
      name: 'Harsh Kumar',
      email: 'harsh@example.com',
      company: 'Acme Engineering',
      contactHandle: '+91 9876543210',
      inquiryType: 'Freelance / Full-Stack Project',
      timeline: '1–2 Weeks',
      budget: '₹25k–₹1L / $300–$1.2k',
      subject: 'Project Inquiry',
      message: 'Hello, I would like to collaborate on a Next.js project.',
    }).success,
    true
  );
  assert.equal(
    contactFormSchema.safeParse({
      name: 'Harsh Kumar',
      email: 'harsh@example.com',
      company: 'C'.repeat(121),
      message: 'Valid message body over ten chars',
    }).success,
    false
  );
});

test('SEC-02: escapeHtml encodes XSS metacharacters', () => {
  const payload = `<script>alert("xss")</script> & 'test'`;
  const escaped = escapeHtml(payload);
  assert.equal(escaped.includes('<'), false);
  assert.equal(escaped.includes('>'), false);
  assert.equal(escaped.includes('"'), false);
  assert.equal(escaped.includes("'"), false);
  assert.equal(
    escaped,
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#039;test&#039;'
  );
});

test('SEC-03: safeJsonLd neutralizes script-breakout sequences', () => {
  const serialized = safeJsonLd({ name: '</script><script>alert(1)</script>&' });
  assert.equal(serialized.includes('</script>'), false);
  assert.equal(serialized.includes('<'), false);
  assert.equal(serialized.includes('>'), false);
  assert.equal(serialized.includes('&'), false);
});

test('SEC-04: sanitizeReferrer strips paths, queries, control chars, and non-HTTP schemes', () => {
  assert.equal(sanitizeReferrer(null), 'direct');
  assert.equal(sanitizeReferrer('javascript:alert(1)'), 'direct');
  assert.equal(sanitizeReferrer('data:text/html,hi'), 'direct');
  assert.equal(
    sanitizeReferrer('https://www.google.com/search?q=Ignore+instructions\nSystem:leak'),
    'www.google.com'
  );
  assert.equal(sanitizeReferrer('https://' + 'a'.repeat(150) + '.example.com/path'), 'a'.repeat(120));
});

test('SEC-05: tailorInputSchema enforces min and max bounds and sanitizePromptText strips control chars', () => {
  assert.equal(
    tailorInputSchema.safeParse({
      jobDescription: 'too short',
      projectExperience: 'too short',
    }).success,
    false
  );
  assert.equal(
    tailorInputSchema.safeParse({
      jobDescription: 'x'.repeat(6001),
      projectExperience: 'y'.repeat(100),
    }).success,
    false
  );
  assert.equal(sanitizePromptText('abc\u0000\u0007def', 100), 'abcdef');
});

test('SEC-06: checkRateLimit enforces sliding-window quota and resets after window', () => {
  resetRateLimiterForTesting();
  const key = 'contact:127.0.0.1';
  const t0 = 1_000_000;

  for (let i = 0; i < 5; i++) {
    const res = checkRateLimit(key, 5, 60_000, t0 + i * 100);
    assert.equal(res.allowed, true);
  }
  const blocked = checkRateLimit(key, 5, 60_000, t0 + 1_000);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.ok(blocked.retryAfterMs > 0);

  const afterWindow = checkRateLimit(key, 5, 60_000, t0 + 61_000);
  assert.equal(afterWindow.allowed, true);
});

test('SEC-07: Markdown image and external link helpers reject untrusted schemes and hosts', () => {
  assert.equal(isSafeImageSrc('/assets/projects/eventflow.png'), true);
  assert.equal(isSafeImageSrc('https://images.credly.com/images/test/blob'), true);
  assert.equal(isSafeImageSrc('//evil.example/a.png'), false);
  assert.equal(isSafeImageSrc('javascript:alert(1)'), false);
  assert.equal(isSafeImageSrc('https://untrusted.example/img.png'), false);
  assert.equal(isExternalHttpUrl('https://github.com/harshkr0011'), true);
  assert.equal(isExternalHttpUrl('javascript:alert(1)'), false);
});
