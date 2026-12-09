import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const SCRATCH = 'C:\\Users\\Rakul\\.gemini\\antigravity-cli\\brain\\65b3d7fb-cad5-4824-ab36-fe0308a1fe9f\\scratch';
const WORKDIR = 'C:\\Users\\Rakul\\Downloads\\Portfolio_Website-master';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9014;
const CDP_PORT = 9225;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForUrl(url, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url);
      if (res.status > 0) return res;
    } catch {}
    await sleep(400);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    this.exceptions = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params?.type === 'error') {
        const text = (msg.params.args || []).map((a) => a.value || a.description || '').join(' ');
        this.consoleErrors.push(text);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        this.exceptions.push(msg.params?.exceptionDetails?.text || 'Exception');
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalExpr(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    cwd: WORKDIR,
    stdio: 'pipe',
  });

  const userDataDir = path.join(SCRATCH, 'chrome-regression');
  await fs.rm(userDataDir, { recursive: true, force: true });

  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'pipe' }
  );

  try {
    await waitForUrl(`http://127.0.0.1:${PORT}/`);

    // 1. Verify Security Headers & Route Statuses
    const routes = [
      { path: '/', expectedStatus: 200 },
      { path: '/blog', expectedStatus: 200 },
      { path: '/blog/scalable-apis-nodejs-news', expectedStatus: 200 },
      { path: '/projects/pharmacare', expectedStatus: 200 },
      { path: '/projects/nonexistent-slug', expectedStatus: 404 },
      { path: '/HK_Resume_Special.pdf', expectedStatus: 200 },
      { path: '/HK_Resume.pdf', expectedStatus: 404 },
      { path: '/robots.txt', expectedStatus: 200 },
      { path: '/sitemap.xml', expectedStatus: 200 },
    ];

    const headerSummary = [];
    for (const r of routes) {
      const res = await fetch(`http://127.0.0.1:${PORT}${r.path}`);
      assert.equal(res.status, r.expectedStatus, `Unexpected status on ${r.path}`);
      const h = {
        route: r.path,
        status: res.status,
        csp: Boolean(res.headers.get('content-security-policy')),
        xFrameOptions: res.headers.get('x-frame-options'),
        xContentTypeOptions: res.headers.get('x-content-type-options'),
        referrerPolicy: res.headers.get('referrer-policy'),
        permissionsPolicy: Boolean(res.headers.get('permissions-policy')),
        hsts: Boolean(res.headers.get('strict-transport-security')),
        xPoweredBy: res.headers.get('x-powered-by'),
      };
      assert.equal(h.csp, true, `Missing CSP on ${r.path}`);
      assert.equal(h.xFrameOptions, 'DENY', `Missing X-Frame-Options on ${r.path}`);
      assert.equal(h.xContentTypeOptions, 'nosniff', `Missing X-Content-Type-Options on ${r.path}`);
      assert.equal(h.referrerPolicy, 'strict-origin-when-cross-origin', `Missing Referrer-Policy on ${r.path}`);
      assert.equal(h.permissionsPolicy, true, `Missing Permissions-Policy on ${r.path}`);
      assert.equal(h.hsts, true, `Missing HSTS on ${r.path}`);
      assert.equal(h.xPoweredBy, null, `X-Powered-By still exposed on ${r.path}`);
      headerSummary.push(h);
    }

    const optRes = await fetch(`http://127.0.0.1:${PORT}/`, { method: 'OPTIONS' });
    const putRes = await fetch(`http://127.0.0.1:${PORT}/`, { method: 'PUT' });
    assert.equal(optRes.status, 405);
    assert.equal(putRes.status, 405);

    // 2. Headless Chrome Functional + CSP + Overflow Regression
    const listRes = await waitForUrl(`http://127.0.0.1:${CDP_PORT}/json/list`);
    const targets = await listRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];

    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
    await sleep(2000);

    const desktopQA = await cdp.evalExpr(`(async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      const overflowDesktop = document.documentElement.scrollWidth - window.innerWidth;
      const brokenImages = Array.from(document.images).filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);

      // Skills tab switch
      Array.from(document.querySelectorAll('#skills button')).find(b => b.textContent?.includes('Backend & APIs'))?.click();
      await wait(250);
      const skillsHeading = document.querySelector('#skills h4')?.textContent;

      // Deck mode toggle & back
      Array.from(document.querySelectorAll('#projects button')).find(b => b.textContent?.includes('Interactive Deck'))?.click();
      await wait(250);
      const hasDeckNext = Boolean(document.querySelector('#projects button[aria-label="Next card in stack"]'));
      Array.from(document.querySelectorAll('#projects button')).find(b => b.textContent?.includes('3D Stack Grid'))?.click();
      await wait(250);

      // Filter projects
      Array.from(document.querySelectorAll('#projects button')).find(b => b.textContent?.trim() === 'AI & Automation')?.click();
      await wait(600);
      const filteredAiCount = document.querySelectorAll('#projects h4').length;

      // Open project modal & close via close button
      Array.from(document.querySelectorAll('#projects button')).find(b => b.textContent?.includes('Architecture & Details'))?.click();
      await wait(450);
      const modalTitle = document.querySelector('[role="dialog"] h2')?.textContent;
      const closeBtn = Array.from(document.querySelectorAll('[role="dialog"] button')).find(b => b.textContent?.includes('Close') || b.querySelector('svg.lucide-x'));
      closeBtn?.click();
      await wait(550);
      const modalClosed = !document.querySelector('[role="dialog"]');

      // Certifications filter & drawer
      Array.from(document.querySelectorAll('#certifications button')).find(b => b.textContent?.trim() === 'Database')?.click();
      await wait(600);
      const certDbCount = document.querySelectorAll('#certifications h3').length;
      Array.from(document.querySelectorAll('#certifications button')).find(b => b.textContent?.includes('Inspect All 18 MongoDB'))?.click();
      await wait(450);
      const mongoBadges = document.querySelectorAll('#certifications a[href*="credly.com/badges/"]').length;

      // Expanded Contact form controls & validation
      const inquiryBtn = Array.from(document.querySelectorAll('#contact button[type="button"]')).find(b => b.textContent?.includes('Freelance / Full-Stack Project'));
      inquiryBtn?.click();
      await wait(150);
      const hasBroadFields = Boolean(
        document.querySelector('#contact input[placeholder*="Company"]') &&
        document.querySelector('#contact input[placeholder*="Phone"]') ||
        document.querySelector('#contact input[placeholder*="+91"]')
      );
      const selectCount = document.querySelectorAll('#contact select').length;
      document.querySelector('#contact button[type="submit"]')?.click();
      await wait(350);
      const validationMsgs = Array.from(document.querySelectorAll('#contact [id$="-form-item-message"]')).map(el => el.textContent);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      await wait(350);

      return {
        overflowDesktop,
        brokenImages,
        skillsHeading,
        hasDeckNext,
        filteredAiCount,
        modalTitle,
        modalClosed,
        certDbCount,
        mongoBadges,
        hasBroadFields,
        selectCount,
        validationMsgs,
      };
    })()`);

    assert.ok(desktopQA.overflowDesktop <= 0, `Desktop overflow: ${desktopQA.overflowDesktop}`);
    assert.deepEqual(desktopQA.brokenImages, []);
    assert.equal(desktopQA.skillsHeading, 'Backend & APIs');
    assert.equal(desktopQA.hasDeckNext, true);
    assert.equal(desktopQA.filteredAiCount, 2);
    assert.equal(desktopQA.modalTitle, 'PharmaCare');
    assert.equal(desktopQA.modalClosed, true);
    assert.equal(desktopQA.certDbCount, 1);
    assert.equal(desktopQA.mongoBadges, 18);
    assert.equal(desktopQA.hasBroadFields, true);
    assert.equal(desktopQA.selectCount, 2);
    assert.equal(desktopQA.validationMsgs.length, 3);

    const { data: contactShot } = await cdp.send('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(path.join(SCRATCH, 'v3-desktop-contact.png'), Buffer.from(contactShot, 'base64'));

    // Mobile check
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
    await sleep(1600);
    const mobileOverflow = await cdp.evalExpr('document.documentElement.scrollWidth - window.innerWidth');
    assert.equal(mobileOverflow, 0, `Mobile overflow: ${mobileOverflow}`);

    const cspErrors = cdp.consoleErrors.filter((e) => e.toLowerCase().includes('content security policy'));
    assert.equal(cspErrors.length, 0, `CSP errors detected: ${JSON.stringify(cspErrors)}`);

    console.log('REGRESSION_PASS:', JSON.stringify({
      routesVerified: headerSummary.length,
      methodChecks: { OPTIONS: optRes.status, PUT: putRes.status },
      desktopQA,
      mobileOverflow,
      cspErrorsCount: cspErrors.length,
      consoleErrorsCount: cdp.consoleErrors.length,
      consoleErrors: cdp.consoleErrors,
    }, null, 2));

    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    server.kill('SIGKILL');
  }
}

main().catch((err) => {
  console.error('REGRESSION_FAIL:', err);
  process.exit(1);
});
