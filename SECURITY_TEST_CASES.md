# Security & Functional QA Test Cases

## 1. Security Test Cases

| Test ID | Category | Target | Input / Condition | Expected Result | Latest Observed Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SEC-01** | Input Validation & Bounds | `contactFormSchema` (`src/lib/security.ts`) | Empty strings, `<2` char name, invalid email, `<10` char message, `>100` char name, `>4000` char message, valid payload | Invalid/oversized rejected; valid accepted | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-02** | Output Encoding / XSS Prevention | `escapeHtml` (`src/lib/security.ts`) | `<script>alert("xss")</script> & 'test'` | All HTML metacharacters entity-encoded | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-03** | JSON-LD Injection Defense | `safeJsonLd` (`src/lib/security.ts`) | Object containing `</script><script>alert(1)</script>&` | `<`, `>`, `&` escaped as `\u003c`, `\u003e`, `\u0026` | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-04** | Prompt Injection & Referrer Sanitization | `sanitizeReferrer` (`src/lib/security.ts`) | `null`, `javascript:alert(1)`, `data:text/html,hi`, long/query-injected URL | Returns `'direct'` or sanitized `hostname` `<= 120` chars | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-05** | AI Tailor Input Bounds | `tailorInputSchema` & `sanitizePromptText` | `<50` chars, `>6000` chars, ASCII control characters | Rejected by Zod; control chars stripped | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-06** | Rate Limiting / Abuse Prevention | `checkRateLimit` (`src/lib/security.ts`) | 6 rapid requests (limit `5` / `60s`), then request after window expiry | First 5 allowed, 6th blocked, post-window allowed | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-07** | Markdown Link & Image Guard | `isSafeImageSrc` & `isExternalHttpUrl` | Local `/assets/...`, `https://images.credly.com/...`, `//evil.example`, `javascript:alert(1)`, untrusted host | Only local `/` and allowlisted HTTPS image hosts pass | **PASS** (`node --test tests/security.test.mts`) |
| **SEC-08** | HTTP Security Headers & Fingerprinting | Live `next start` (`8` routes) | Inspect `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, `X-Powered-By` | All 6 security headers present; `X-Powered-By` absent | **PASS** (`node tests/regression-live.mjs`) |
| **SEC-09** | HTTP Method Handling | Live `next start` (`/`) | `OPTIONS /`, `PUT /` | Returns HTTP `405` | **PASS** (`node tests/regression-live.mjs`) |
| **SEC-10** | Dependency Vulnerability Scan | `npm audit --omit=dev --json` | Production dependency graph | Critical CVEs remediated (`0 critical`) | **PASS** (`0` critical; `11` high / `66` moderate documented) |

## 2. Functional & Regression QA Test Cases

| Test ID | User Journey | Verification Method | Expected Result | Latest Observed Status |
| :--- | :--- | :--- | :--- | :--- |
| **QA-01** | Core & Dynamic Routes | HTTP `GET` on `/`, `/blog`, `/blog/scalable-apis-nodejs-news`, `/projects/pharmacare`, `/HK_Resume.pdf`, `/robots.txt`, `/sitemap.xml` | All return HTTP `200` | **PASS** (`node tests/regression-live.mjs`) |
| **QA-02** | Unknown Project Route | HTTP `GET /projects/nonexistent-slug` | Returns HTTP `404` | **PASS** (`node tests/regression-live.mjs`) |
| **QA-03** | Skills Matrix Interactive Tabs | Headless Chrome click `Backend & APIs` | Section heading updates to `Backend & APIs` | **PASS** (`node tests/regression-live.mjs`) |
| **QA-04** | Projects 3D Deck & Filters | Headless Chrome toggle `Interactive Deck` + filter `AI & Automation` | Deck navigation appears; catalog filters to `2` cards | **PASS** (`node tests/regression-live.mjs`) |
| **QA-05** | Project Architecture Modal | Headless Chrome open `PharmaCare` modal & close | Dialog displays `PharmaCare` and closes cleanly | **PASS** (`node tests/regression-live.mjs`) |
| **QA-06** | Certifications Filter & Credly Drawer | Headless Chrome filter `Database` + open 18 MongoDB badges drawer | `1` filtered card; `18` Credly badge links rendered | **PASS** (`node tests/regression-live.mjs`) |
| **QA-07** | Contact Form Validation | Headless Chrome empty form submission | Displays `3` Zod validation messages | **PASS** (`node tests/regression-live.mjs`) |
| **QA-08** | Responsive Layout, Images & CSP | Headless Chrome `1440×900` & `390×844` | `0` horizontal overflow, `0` broken images, `0` console/CSP errors | **PASS** (`node tests/regression-live.mjs`) |
