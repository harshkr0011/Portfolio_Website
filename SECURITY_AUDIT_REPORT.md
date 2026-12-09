# Security Audit Report — Harsh Kumar Portfolio (`harshkr0011.in`)

**Assessment Date:** 2026-12-09  
**Target:** `C:\Users\Rakul\Downloads\Portfolio_Website-master` (`Next.js 15` App Router)  
**Auditor:** Automated Security Engineering & QA Assessment

---

## 1. Executive Summary

A full source code security audit, dependency supply-chain scan, HTTP security configuration check, and functional QA assessment were conducted on the portfolio web application.

- **Key Critical Risks Identified:**
  1. The baseline project ran `next@15.3.8` alongside transitive packages containing **6 critical** and **22 high** production advisories (`npm audit --omit=dev`), including critical Next.js Windows RCE and Image Optimization RCE advisories.
  2. Git commit history (`a2fa0c87` / `c116d13`) contains a **previously hardcoded Resend API key** in `src/app/actions.ts`. Although already replaced with `process.env.RESEND_API_KEY` in `HEAD`, the historical key remains visible in Git history and must be revoked/rotated.
  3. Exported Server Actions (`generateTailoredSummary`, `submitContactForm`, `getWelcomeMessage`) lacked length upper bounds, rate limiting, and referrer/prompt-injection hardening.
  4. HTTP responses lacked defensive security headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`) and exposed `X-Powered-By: Next.js`.
- **Remediations Applied & Verified:**
  - Upgraded `next` to `15.5.29` and ran non-breaking `npm audit fix`, reducing critical production vulnerabilities from **6 to 0** and high vulnerabilities from **22 to 11**.
  - Implemented global HTTP security headers and disabled `X-Powered-By` in [next.config.ts](file:///C:/Users/Rakul/Downloads/Portfolio_Website-master/next.config.ts).
  - Created [security.ts](file:///C:/Users/Rakul/Downloads/Portfolio_Website-master/src/lib/security.ts) and hardened all Server Actions, Genkit AI flows, JSON-LD serialization, and Markdown rendering.
  - Added and executed automated security unit tests (`7/7` passing) and live Chrome/HTTP regression tests (`8` routes, `0` CSP errors, `0` broken images, `0` horizontal overflow).

---

## 2. Project Architecture

- **Framework:** Next.js App Router (`15.3.8` baseline -> `15.5.29` remediated), React `18.3.1`, TypeScript `5`.
- **Rendering Model:** Static Site Generation (SSG) for `/`, `/blog`, `/blog/[slug]`, `/projects/[slug]`, `/robots.txt`, `/sitemap.xml`; Edge runtime for `/opengraph-image`; Server Actions (`'use server'`) in [actions.ts](file:///C:/Users/Rakul/Downloads/Portfolio_Website-master/src/app/actions.ts) for AI greetings, portfolio tailoring, and Resend contact email delivery.
- **Data Layer:** Static TypeScript data modules ([profile.ts](file:///C:/Users/Rakul/Downloads/Portfolio_Website-master/src/data/profile.ts), [index.ts](file:///C:/Users/Rakul/Downloads/Portfolio_Website-master/src/data/index.ts)); no database server or user authentication session system exists in this application.
- **External Integrations:** Resend email API (`RESEND_API_KEY`), Google Genkit + Gemini (`GOOGLE_GENAI_API_KEY`), Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`), and remote image hosts (`images.credly.com`, `media.licdn.com`, `avatars.githubusercontent.com`, `placehold.co`).

---

## 3. Testing Scope

- **In Scope:** All application source files under `src/`, configuration files (`package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `.env.example`, `.gitignore`, `apphosting.yaml`), Git history for secret exposure, dependency lockfile (`package-lock.json`), live local HTTP server (`next start`), and rendered browser UI (desktop `1440×900` & mobile `390×844`).
- **Out of Scope / Unavailable:** External third-party APIs (Resend/Gemini live credentials not present locally), production hosting DNS/CDN edge rules, and tools not installed locally (`Semgrep`, `Snyk`, `Trivy`, `OWASP ZAP`, `SonarQube`, `ESLint`).

---

## 4. Files and Components Audited

- **App Router & Server Boundaries:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/actions.ts`, `src/app/opengraph-image.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/projects/[slug]/page.tsx`.
- **AI Flows:** `src/ai/genkit.ts`, `src/ai/dev.ts`, `src/ai/flows/personalized-welcome.ts`, `src/ai/flows/tailor-experience.ts`.
- **UI & Sections:** `src/components/ai-welcome.tsx`, `src/components/blog/post-body.tsx`, `src/components/blog/table-of-contents.tsx`, `src/components/projects/related-projects.tsx`, `src/components/sections/*`, `src/components/shared/*`, `src/components/3d/*`, `src/components/ui/chart.tsx`.
- **Data, Utilities & Config:** `src/data/profile.ts`, `src/data/index.ts`, `src/lib/utils.ts`, `next.config.ts`, `package.json`, `tsconfig.json`, `.env.example`, `.gitignore`, `apphosting.yaml`, `fetch.js`.

---

## 5. Security Testing Methodology

1. **Manual SAST / Code Trace:** Traced untrusted inputs from client forms, `document.referrer`, URL parameters, and Markdown content through Zod validation, Server Actions, Genkit Handlebars prompts, Resend HTML emails, and DOM sinks (`dangerouslySetInnerHTML`, `next/image`, `<a>`).
2. **Dependency Supply-Chain Analysis:** Executed `npm audit --omit=dev --json` before and after remediation.
3. **Dynamic HTTP & Header Probing:** Tested live `next start` routes for security headers, error handling (`404`), and unsupported HTTP methods (`OPTIONS`, `PUT`).
4. **Browser DAST / Functional QA:** Automated Chrome DevTools Protocol checks across interactive components, form validation, responsive viewports, and CSP console violations.

---

## 6. Vulnerability Findings

### VULN-001 — Critical CVEs in `next@15.3.8` & Transitive Dependencies
- **Severity:** **CRITICAL**
- **Affected File & Line:** `package.json:51` (`"next": "15.3.8"`), `package-lock.json`
- **Affected Component:** Next.js App Router, `/_next/image`, Server Actions, and transitive packages (`handlebars`, `protobufjs`, `proxy-addr`, `websocket-driver`)
- **Technical Explanation & Root Cause:** Outdated Next.js `15.3.8` and pinned transitive dependencies exposed 6 critical advisories (including `GHSA-p293-qw3h-jr36` Windows RCE, `GHSA-2xp9-vwfh-vxw4` AVIF Image Optimization RCE, `GHSA-2464-fhr4-w9xw` SVG Image Optimization RCE, and Handlebars AST injection `GHSA-2w6w-674q-4c4q`).
- **Preconditions:** Network reachability to the hosted Next.js application (and for Genkit/Handlebars, template evaluation).
- **Safe Proof of Concept:** `npm audit --omit=dev --json` reported 59 production vulnerabilities (`6` critical, `22` high, `31` moderate) on baseline lockfile.
- **Potential Impact:** Remote code execution on Windows-hosted deployments, denial of service on Server Actions/RSC, or SSRF.
- **Recommended Fix:** Upgrade `next` to `15.5.29+` and apply semver-compatible `npm audit fix`.
- **Verification Status:** **Resolved** (`next@15.5.29` installed; post-fix `npm audit --omit=dev --json` reports **`0` critical** vulnerabilities).

### VULN-002 — Exposed Historical Resend API Key in Git Commit History
- **Severity:** **CRITICAL**
- **Affected File & Line:** Git history commits `a2fa0c87` and `c116d13` (`src/app/actions.ts`)
- **Affected Component:** Contact form email integration (`Resend`)
- **Technical Explanation & Root Cause:** An API key (`re_...`) was hardcoded in source code in commit `a2fa0c87`. While commit `c116d13` moved the code to `process.env.RESEND_API_KEY`, the literal key remains readable in repository Git history.
- **Preconditions:** Public read access to `github.com/harshkr0011/Portfolio_Website`.
- **Safe Proof of Concept:** Verified via `git log -p -n 4 -- src/app/actions.ts`.
- **Potential Impact:** Unauthorized email sending under the owner's Resend quota and domain reputation damage.
- **Recommended Fix:** Immediately revoke the historical key in the Resend dashboard, rotate to a new `RESEND_API_KEY` stored only in `.env.local` / deployment secrets, and optionally rewrite/purge Git history.
- **Verification Status:** **Mitigated in HEAD / Action Required in Resend** (HEAD reads `process.env.RESEND_API_KEY` only; external revocation cannot be performed locally).

### VULN-003 — Unauthenticated, Unbounded & Prompt-Injectable AI Server Action (`generateTailoredSummary`)
- **Severity:** **HIGH**
- **Affected File & Line:** `src/app/actions.ts:27-35`, `src/ai/flows/tailor-experience.ts:13-66`
- **Affected Endpoint / Component:** Exported Server Action `generateTailoredSummary`
- **Technical Explanation & Root Cause:** Even though `PortfolioTailorSection` is not mounted on `page.tsx`, exporting `generateTailoredSummary` with `'use server'` exposes an unauthenticated POST action endpoint with no length caps, no rate limit, and raw `{{{...}}}` Handlebars interpolation.
- **Preconditions:** `GOOGLE_GENAI_API_KEY` configured in runtime environment.
- **Safe Proof of Concept:** Direct invocation with oversized or instruction-overriding strings bypasses client-side form validation (`portfolio-tailor.tsx` only validates in browser).
- **Potential Impact:** LLM API quota exhaustion and prompt injection manipulation.
- **Recommended Fix:** Enforce server-side Zod `.min(50).max(6000)`, sanitize control characters, apply rate limiting, escape Handlebars `{{...}}`, and frame inputs as untrusted data.
- **Verification Status:** **Resolved** (`src/lib/security.ts`, `src/app/actions.ts`, `src/ai/flows/tailor-experience.ts`; verified by `SEC-05` & `SEC-06`).

### VULN-004 — Unbounded Inputs, Missing Rate Limiting & Raw Referrer Interpolation in Public Server Actions
- **Severity:** **MEDIUM**
- **Affected File & Line:** `src/app/actions.ts:9-24,38-105`, `src/ai/flows/personalized-welcome.ts:14-58`
- **Affected Endpoint / Component:** `submitContactForm`, `getWelcomeMessage`
- **Technical Explanation & Root Cause:** `contactFormSchema` lacked `.max()` bounds on `name`, `email`, and `message`; `submitContactForm` and `getWelcomeMessage` lacked rate limiting; `referrer` was passed unparsed into `{{{referrer}}}`.
- **Preconditions:** Public network access to portfolio Server Actions.
- **Safe Proof of Concept:** Arbitrary referrer strings (including query parameters or non-HTTP schemes) passed directly into the welcome prompt; unbounded message bodies accepted by Zod.
- **Potential Impact:** Email/LLM spam flooding, oversized payload memory pressure, and prompt injection via `referrer`.
- **Recommended Fix:** Bound all fields in `contactFormSchema`, strip CRLF in email subjects, normalize `referrer` to safe HTTP(S) `hostname` via `sanitizeReferrer`, and add sliding-window rate limiting.
- **Verification Status:** **Resolved** (verified by `SEC-01`, `SEC-02`, `SEC-04`, `SEC-06`).

### VULN-005 — Missing HTTP Security Headers & Exposed `X-Powered-By` Header
- **Severity:** **MEDIUM**
- **Affected File & Line:** `next.config.ts:1-34`
- **Affected Component:** All HTTP responses (`/`, `/blog`, `/projects/[slug]`)
- **Technical Explanation & Root Cause:** `next.config.ts` defined no `headers()` rules and kept `poweredByHeader` enabled by default.
- **Preconditions:** Any HTTP client request to the application.
- **Safe Proof of Concept:** Baseline `fetch()` against `next start` showed `null` for `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, and `"Next.js"` for `X-Powered-By`.
- **Potential Impact:** Increased clickjacking, MIME-sniffing, and XSS blast radius.
- **Recommended Fix:** Configure `poweredByHeader: false` and strict `headers()` in `next.config.ts`.
- **Verification Status:** **Resolved** (verified on all 8 live routes by `node tests/regression-live.mjs` with `0` Chrome CSP errors).

### VULN-006 — Permissive Image `remotePatterns` & Unconstrained Markdown Image/Link Handling
- **Severity:** **LOW**
- **Affected File & Line:** `next.config.ts:20-23`, `src/components/blog/post-body.tsx:27-30`
- **Affected Component:** `PostBody` Markdown renderer and `/_next/image`
- **Technical Explanation & Root Cause:** `images.credly.com` allowed `/**` instead of `/images/**`, and `PostBody` passed arbitrary `props.src` directly to `next/image` and omitted `rel="noopener noreferrer"` on external markdown links.
- **Preconditions:** Markdown content containing external links or unallowlisted image URLs.
- **Safe Proof of Concept:** Passing `https://untrusted.example/x.png` to `isSafeImageSrc()` vs `PostBody`'s previous unguarded `<Image>`.
- **Potential Impact:** Runtime UI crash on unconfigured image hostnames or tabnabbing/referrer leakage on legacy browsers.
- **Recommended Fix:** Restrict `images.credly.com` `pathname` to `/images/**`, validate image sources with `isSafeImageSrc`, and enforce `rel="noopener noreferrer"` on external links.
- **Verification Status:** **Resolved** (verified by `SEC-07`).

### VULN-007 — Unescaped `<` / `>` / `&` in JSON-LD `<script>` Serialization
- **Severity:** **LOW**
- **Affected File & Line:** `src/app/layout.tsx:97-100`
- **Affected Component:** Root layout `Person` JSON-LD block
- **Technical Explanation & Root Cause:** Raw `JSON.stringify()` does not escape `<`, which can allow `</script>` breakout if any dynamic/user-controlled field is ever included in JSON-LD.
- **Preconditions:** Future inclusion of untrusted strings in `personJsonLd`.
- **Potential Impact:** Potential DOM XSS if dynamic fields are added later.
- **Recommended Fix:** Use `safeJsonLd()` escaping `<`, `>`, `&`, `\u2028`, `\u2029`.
- **Verification Status:** **Resolved** (verified by `SEC-03`).

### VULN-008 — Remaining Transitive High/Moderate Advisories Requiring Breaking Major Upgrades
- **Severity:** **HIGH** (Supply Chain / Upstream)
- **Affected File & Line:** `package.json:15-16,45-46,51,59,66`
- **Affected Component:** `firebase` (`@grpc/grpc-js`), `genkit` / `@genkit-ai/*`, `zod@3.24.2`, `next@15.5.29` (`postcss`), `react-syntax-highlighter@15.5.0` (`prismjs`)
- **Technical Explanation & Root Cause:** Upstream patches require breaking major version upgrades (`next@16.5.1`, `firebase@9.14.0` downgrade/major shift, `genkit@0.5.17` downgrade warning, `react-syntax-highlighter@16.1.2`) or currently report `fixAvailable: false` (`@genkit-ai/next`, `zod@3.24.2`).
- **Preconditions:** Runtime use of affected code paths (e.g., untrusted CSS in PostCSS, oversized Zod collections, Firestore gRPC auth context). Note that Firestore client SDK and PostCSS CSS parsing of untrusted user input are not used at runtime in this portfolio.
- **Recommended Fix:** Mitigated at the application boundary via strict Zod `.max()` input caps; plan scheduled major-version upgrades (`zod@4` / `next@16` / `genkit` updates) when ecosystem peer dependencies align.
- **Verification Status:** **Unresolved (Upstream Breaking Major)** — explicitly documented with compensating controls.

---

## 7. Severity Distribution

| Severity | Baseline Count | Resolved / Mitigated | Unresolved (External / Upstream) |
| :--- | :---: | :---: | :---: |
| **CRITICAL** | 2 (`VULN-001`, `VULN-002`) | 1 (`VULN-001` resolved) | 1 (`VULN-002`: external Resend key revocation / Git history cleanup needed by owner) |
| **HIGH** | 2 (`VULN-003`, `VULN-008`) | 1 (`VULN-003` resolved) | 1 (`VULN-008`: breaking upstream major upgrades) |
| **MEDIUM** | 2 (`VULN-004`, `VULN-005`) | 2 (`VULN-004`, `VULN-005` resolved) | 0 |
| **LOW** | 2 (`VULN-006`, `VULN-007`) | 2 (`VULN-006`, `VULN-007` resolved) | 0 |
| **Total** | **8** | **6** | **2** |

---

## 8. Functional QA Results

All functional journeys passed in headless Chrome against `next start` on `next@15.5.29` (`node tests/regression-live.mjs`):
- **Routing (`QA-01`, `QA-02`):** HTTP `200` across `/`, `/blog`, `/blog/scalable-apis-nodejs-news`, `/projects/pharmacare`, `/HK_Resume.pdf`, `/robots.txt`, `/sitemap.xml`; HTTP `404` for `/projects/nonexistent-slug`.
- **Interactive UI (`QA-03` – `QA-07`):** Skills tabs (`Backend & APIs`), Flagship 3D Projects Deck toggle & navigation, `AI & Automation` project filter (`2` results), `PharmaCare` architecture modal open/close, Certifications `Database` filter (`1` result) + `18` MongoDB Credly badge drawer links, and Contact form empty submission displaying all `3` Zod validation messages.
- **Responsiveness & Assets (`QA-08`):** `0` horizontal overflow on desktop (`1440×900`) and mobile (`390×844`), `0` broken images, `0` CSP/console errors.
- **Contact Email Delivery Note:** Live email sending could not be executed locally because `RESEND_API_KEY` is intentionally externalized to environment variables and not stored in `.env.local`.

---

## 9. Dependency Audit Results

- **Pre-Remediation (`next@15.3.8`, `--omit=dev`):** `59` total (`6` critical, `22` high, `31` moderate) across `700` production packages.
- **Post-Remediation (`next@15.5.29` + `npm audit fix`, `--omit=dev`):** `77` total (**`0` critical**, `11` high, `66` moderate) across `690` production packages.
- **Net Impact:** All `6` critical runtime advisories resolved; `high` count halved (`22` → `11`).

---

## 10. Fixed Vulnerabilities

- **VULN-001:** Upgraded `next` to `15.5.29` and applied compatible lockfile updates (`0` critical advisories remaining).
- **VULN-003:** Hardened `generateTailoredSummary` and `tailor-experience.ts` with bounds, sanitization, rate limiting, and untrusted-data prompt framing.
- **VULN-004:** Hardened `submitContactForm` and `getWelcomeMessage` with strict Zod bounds, CRLF header neutralization, `sanitizeReferrer`, and sliding-window rate limits.
- **VULN-005:** Added `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `HSTS`, and `poweredByHeader: false`.
- **VULN-006:** Restricted `images.credly.com` path pattern and hardened Markdown links/images in `PostBody`.
- **VULN-007:** Added `safeJsonLd` script-breakout escaping in `src/app/layout.tsx`.

---

## 11. Unresolved Vulnerabilities

1. **VULN-002 (External Action Required):** The historical Resend API key from commits `a2fa0c87` / `c116d13` remains in Git history until revoked in Resend and/or scrubbed from repository history.
2. **VULN-008 (Upstream Breaking Major Dependencies):** `firebase`, `genkit` / `@genkit-ai/*`, `zod@3.24.2`, `postcss` (via `next@16`), and `react-syntax-highlighter@15.5.0` (`prismjs`) carry remaining high/moderate advisories that require breaking major upgrades or lack upstream non-breaking fixes.

---

## 12. Regression Testing Results

| Suite | Result |
| :--- | :--- |
| `npm run typecheck` (`tsc --noEmit`) | **PASS** (`0` errors) |
| `npm run test:security` (`node --test tests/security.test.mts`) | **PASS** (`7/7` tests passed) |
| `npm run build` (`next build` on `15.5.29`) | **PASS** (31 static/SSG/dynamic routes compiled) |
| `node tests/regression-live.mjs` (HTTP headers + headless Chrome QA) | **PASS** (`8` routes verified, `OPTIONS`/`PUT` = `405`, `0` CSP/console errors, `0` overflow) |

---

## 13. Security Recommendations

1. **Immediate (Owner Action):** Revoke the historical Resend API key in Resend Dashboard and rotate the GitHub PAT pasted earlier in chat; configure a fresh `RESEND_API_KEY` and `CONTACT_EMAIL` in `.env.local` (local) and Vercel/Firebase Hosting environment variables (production). Verify your custom domain (`harshkr0011.in`) in Resend if sending to `harshkr0011@gmail.com` from a different Resend account email.
2. **Short-Term:** Install `eslint` + `eslint-config-next` and configure ESLint so `npm run lint` runs non-interactively in CI; remove unused legacy files (`fetch.js`, `portfolio-tailor.tsx` if not planned for release, `three-d-background.tsx`, `animated-cursor.tsx`, `Screenshot 2025-10-13 110005.png`) to shrink attack/maintenance surface.
3. **Medium-Term:** Plan major-version upgrades to `next@16` / `zod@4` / `react-syntax-highlighter@16` once `@genkit-ai/*` supports Zod v4 cleanly, and replace the in-memory rate limiter in `src/lib/security.ts` with distributed storage (e.g., Upstash Redis) if deployed on multi-instance serverless functions.

---

## 14. Final Risk Assessment

- **Pre-Remediation Risk:** **HIGH / CRITICAL** (unpatched `next@15.3.8` critical CVEs, zero security headers, unbounded AI/contact Server Actions, historical leaked key).
- **Post-Remediation Risk:** **LOW-MODERATE** for application code and runtime behavior (`0` critical dependency CVEs, strict Server Action validation/rate-limiting, full security headers with verified zero-CSP-violation rendering), **contingent on** revoking the historical Resend key and rotating the exposed GitHub token.
