import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SITE_DIR = dirname(__dirname);

const failures = [];
let checksPassed = 0;

function assert(condition, message) {
  if (condition) {
    checksPassed += 1;
  } else {
    failures.push(message);
  }
}

function readSiteFile(name) {
  return readFileSync(join(SITE_DIR, name), 'utf8');
}

const htmlFiles = readdirSync(SITE_DIR).filter((f) => f.endsWith('.html')).sort();
const jsFiles = readdirSync(SITE_DIR).filter((f) => f.endsWith('.js')).sort();

assert(htmlFiles.length === 3, `Expected 3 HTML files, found ${htmlFiles.length}: ${htmlFiles.join(', ')}`);

// 1. Parse i18n.js DICT safely and check JS syntax for all public scripts
const i18nSrc = readSiteFile('i18n.js');
for (const file of jsFiles) {
  const src = readSiteFile(file);
  try {
    new vm.Script(src, { filename: file });
    checksPassed += 1;
  } catch (err) {
    failures.push(`Invalid JS syntax in ${file}: ${err.message}`);
  }
  assert(!/\b(innerHTML|outerHTML|insertAdjacentHTML|document\.write)\b/.test(src), `Unsafe DOM sink found in ${file}`);
}

const dictMatch = i18nSrc.match(/var DICT = (\{[\s\S]*?\n  \});/);
assert(Boolean(dictMatch), 'Could not locate DICT in i18n.js');

const DICT = dictMatch ? vm.runInNewContext(`(${dictMatch[1]})`, Object.create(null)) : { fr: {}, en: {} };
const frKeys = new Set(Object.keys(DICT.fr || {}));
const enKeys = new Set(Object.keys(DICT.en || {}));

assert(frKeys.size > 0, 'DICT.fr must not be empty');
for (const key of frKeys) {
  assert(enKeys.has(key), `Missing EN translation for key: ${key}`);
  assert(typeof DICT.fr[key] === 'string' && DICT.fr[key].trim().length > 0, `Empty FR translation for key: ${key}`);
  assert(!/<[a-z/][^>]*>/i.test(DICT.fr[key]), `Raw HTML markup found in DICT.fr['${key}']`);
}
for (const key of enKeys) {
  assert(frKeys.has(key), `Missing FR translation for key: ${key}`);
  assert(typeof DICT.en[key] === 'string' && DICT.en[key].trim().length > 0, `Empty EN translation for key: ${key}`);
  assert(!/<[a-z/][^>]*>/i.test(DICT.en[key]), `Raw HTML markup found in DICT.en['${key}']`);
}

// 2. Scan all HTML files for i18n keys, CSP compliance, and safe links
const usedKeys = new Set();
const localAssetsReferenced = new Set();

for (const file of htmlFiles) {
  const html = readSiteFile(file);

  // Disallow data-i18n-html completely
  assert(!/\bdata-i18n-html\s*=/.test(html), `Forbidden data-i18n-html attribute found in ${file}`);

  // Collect meta keys from data-page
  const pageMatch = html.match(/data-page="([^"]+)"/);
  if (pageMatch) {
    const page = pageMatch[1];
    usedKeys.add(`meta.${page}.title`);
    usedKeys.add(`meta.${page}.description`);
    assert(frKeys.has(`meta.${page}.title`) && enKeys.has(`meta.${page}.title`), `Missing meta.${page}.title in DICT`);
    assert(frKeys.has(`meta.${page}.description`) && enKeys.has(`meta.${page}.description`), `Missing meta.${page}.description in DICT`);
  }

  // Collect data-i18n, data-i18n-placeholder, data-i18n-aria-label, data-i18n-href
  const attrRe = /\b(data-i18n(?:-placeholder|-aria-label|-href)?)\s*=\s*"([^"]+)"/g;
  for (const m of html.matchAll(attrRe)) {
    const [, attr, key] = m;
    usedKeys.add(key);
    assert(frKeys.has(key), `${file}: ${attr}="${key}" missing in DICT.fr`);
    assert(enKeys.has(key), `${file}: ${attr}="${key}" missing in DICT.en`);
    if (attr === 'data-i18n-href') {
      for (const lang of ['fr', 'en']) {
        const val = DICT[lang][key] || '';
        assert(/^(mailto:|https:\/\/|[a-z0-9._/-]+$)/i.test(val), `Unsafe href in DICT.${lang}['${key}']: ${val}`);
      }
    }
  }

  // Zero inline <script> blocks
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const m of html.matchAll(scriptRe)) {
    const [, attrs, body] = m;
    assert(/\bsrc\s*=\s*"[^"]+"/.test(attrs), `${file}: Inline <script> without src attribute`);
    assert(body.trim() === '', `${file}: Inline <script> body must be empty`);
    const srcMatch = attrs.match(/\bsrc\s*=\s*"([^"]+)"/);
    if (srcMatch && !/^https?:\/\//.test(srcMatch[1])) {
      localAssetsReferenced.add(srcMatch[1]);
      if (srcMatch[1] === 'i18n.js') {
        assert(/\bdefer\b/.test(attrs), `${file}: <script src="i18n.js"> must use defer`);
      }
    }
  }

  // Zero inline style="..." or on*= attributes
  assert(!/\sstyle\s*=\s*["']/.test(html), `${file}: Inline style="..." attribute violates strict CSP`);
  assert(!/\son[a-z]+\s*=\s*["']/i.test(html), `${file}: Inline event handler violates strict CSP`);

  // Every target="_blank" link must include rel="noopener noreferrer"
  const anchorRe = /<a\b[^>]*>/gi;
  for (const m of html.matchAll(anchorRe)) {
    const tag = m[0];
    if (/\btarget\s*=\s*"_blank"/i.test(tag)) {
      const relMatch = tag.match(/\brel\s*=\s*"([^"]+)"/i);
      const tokens = relMatch ? relMatch[1].toLowerCase().split(/\s+/) : [];
      assert(
        tokens.includes('noopener') && tokens.includes('noreferrer'),
        `${file}: target="_blank" link missing rel="noopener noreferrer": ${tag}`
      );
    }
  }

  // Track referenced local stylesheets & images
  for (const m of html.matchAll(/\b(?:href|src)\s*=\s*"([^"]+\.(?:css|png|svg|ico|webp))"/gi)) {
    if (!/^https?:\/\//.test(m[1])) localAssetsReferenced.add(m[1]);
  }
}

// 3. Collect JS-referenced i18n keys to ensure zero unused keys
const allJsText = jsFiles.map((f) => readSiteFile(f)).join('\n');
for (const key of frKeys) {
  if (!usedKeys.has(key) && allJsText.includes(`'${key}'`)) {
    // Exclude the DICT definition itself by counting occurrences in JS files outside i18n.js DICT
    const nonDictJs = jsFiles
      .map((f) => (f === 'i18n.js' ? readSiteFile(f).slice(readSiteFile(f).indexOf('function normalizeLang')) : readSiteFile(f)))
      .join('\n');
    if (nonDictJs.includes(`'${key}'`) || nonDictJs.includes(`"${key}"`)) {
      usedKeys.add(key);
    }
  }
}

for (const key of frKeys) {
  assert(usedKeys.has(key), `Unused i18n key in DICT: ${key}`);
}

// 4. Compliance & form checks
const deleteHtml = readSiteFile('delete-account.html');
const privacyHtml = readSiteFile('privacy.html');
assert(/id="email"[^>]*maxlength="255"|maxlength="255"[^>]*id="email"/.test(deleteHtml), 'delete-account.html #email must have maxlength="255"');
assert(/id="password"[^>]*maxlength="128"|maxlength="128"[^>]*id="password"/.test(deleteHtml), 'delete-account.html #password must have maxlength="128"');
assert(!/Zone de danger|Danger Zone/i.test(deleteHtml + i18nSrc), 'Stale "Zone de danger" / "Danger Zone" label still present');
assert(privacyHtml.includes('/v1/external/*') && privacyHtml.includes('ics_url') && privacyHtml.includes('vonyx_refresh_token'), 'privacy.html missing required GDPR disclosures (PAT, ICS, cookies)');
assert(i18nSrc.includes('/v1/external/*') && i18nSrc.includes('ics_url') && i18nSrc.includes('vonyx_refresh_token'), 'i18n.js missing required GDPR disclosures');

// 5. CSS unused custom property check
const css = readSiteFile('styles.css');
const declaredVars = new Set([...css.matchAll(/(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));
for (const v of declaredVars) {
  assert(css.includes(`var(${v})`), `Unused CSS custom property in styles.css: ${v}`);
}

// 6. Docker, .dockerignore & Nginx security hardening
assert(existsSync(join(SITE_DIR, '.dockerignore')), 'Missing vonyx-site/.dockerignore');
const dockerignore = existsSync(join(SITE_DIR, '.dockerignore')) ? readSiteFile('.dockerignore') : '';
for (const entry of ['.git', 'graphify-out', 'AGENTS.md', 'Dockerfile', 'scripts']) {
  assert(
    new RegExp(`^${entry.replace('.', '\\.')}\\/?$`, 'm').test(dockerignore),
    `.dockerignore must exclude ${entry}`
  );
}
assert(!/^nginx\.conf$/m.test(dockerignore), '.dockerignore must NOT exclude nginx.conf or Docker build COPY nginx.conf will fail');

const dockerfile = readSiteFile('Dockerfile');
assert(!/^\s*COPY\s+\.(\s|$)/m.test(dockerfile), 'Dockerfile must NOT use `COPY .`');
assert(dockerfile.includes('COPY nginx.conf /etc/nginx/conf.d/default.conf'), 'Dockerfile must copy nginx.conf to /etc/nginx/conf.d/default.conf');
for (const asset of [...htmlFiles, ...localAssetsReferenced]) {
  assert(existsSync(join(SITE_DIR, asset)), `Referenced asset does not exist: ${asset}`);
  assert(dockerfile.includes(asset), `Dockerfile must explicitly copy public asset: ${asset}`);
}

assert(existsSync(join(SITE_DIR, 'nginx.conf')), 'Missing vonyx-site/nginx.conf');
const nginxConf = existsSync(join(SITE_DIR, 'nginx.conf')) ? readSiteFile('nginx.conf') : '';
assert(/\bserver_tokens\s+off;/.test(nginxConf), 'nginx.conf must set server_tokens off;');
assert(/location\s+~\s+\/\\\.\s*\{[\s\S]*?deny\s+all;[\s\S]*?return\s+404;[\s\S]*?\}/.test(nginxConf), 'nginx.conf must deny hidden files (location ~ /\\. { deny all; return 404; })');
assert(/add_header\s+X-Frame-Options\s+"DENY"\s+always;/.test(nginxConf), 'nginx.conf missing X-Frame-Options DENY');
assert(/add_header\s+X-Content-Type-Options\s+"nosniff"\s+always;/.test(nginxConf), 'nginx.conf missing X-Content-Type-Options nosniff');
assert(/add_header\s+Referrer-Policy\s+"strict-origin-when-cross-origin"\s+always;/.test(nginxConf), 'nginx.conf missing Referrer-Policy');
assert(/add_header\s+Permissions-Policy\s+"[^"]+"\s+always;/.test(nginxConf), 'nginx.conf missing Permissions-Policy');
assert(/add_header\s+Strict-Transport-Security\s+"max-age=\d+[^"]*"\s+always;/.test(nginxConf), 'nginx.conf missing HSTS');
assert(/add_header\s+Content-Security-Policy\s+"[^"]+"\s+always;/.test(nginxConf), 'nginx.conf missing Content-Security-Policy');
for (const directive of [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  'connect-src https://api.vonyx.sysyy.fr',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
]) {
  assert(nginxConf.includes(directive), `nginx.conf CSP missing directive: ${directive}`);
}
assert(!/unsafe-inline|unsafe-eval/.test(nginxConf), 'nginx.conf CSP must not allow unsafe-inline or unsafe-eval');

// 7. Runtime behavior verification for delete-account.js & index-hero.js
async function verifyRuntimeBehavior() {
  const createEl = (id, init = {}) => ({
    id,
    value: init.value || '',
    disabled: false,
    textContent: '',
    className: '',
    dataset: init.dataset || {},
    attrs: {},
    children: [],
    listeners: {},
    setAttribute(k, v) { this.attrs[k] = String(v); },
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
    replaceChildren() { this.children = []; },
    appendChild(node) { this.children.push(node); },
    reset() { this.wasReset = true; },
  });

  const makeEnv = (elements, fetchImpl) => {
    const docListeners = {};
    let currentLang = 'en';
    const doc = {
      documentElement: { lang: 'en', dataset: { lang: 'en' } },
      getElementById: (id) => elements[id] || null,
      querySelectorAll: (sel) => elements[sel] || [],
      createElement: (tag) => createEl(tag),
      createTextNode: (text) => ({ textContent: text }),
      addEventListener: (type, fn) => { (docListeners[type] ||= []).push(fn); },
      dispatchEvent: (ev) => { (docListeners[ev.type] || []).forEach((fn) => fn(ev)); },
    };
    const ctx = {
      document: doc,
      window: {
        VonyxI18n: {
          t: (k) => (DICT[currentLang] && DICT[currentLang][k]) || DICT.fr[k] || k,
        },
      },
      fetch: fetchImpl,
      setLang: (lang) => {
        currentLang = lang;
        doc.dispatchEvent({ type: 'vonyx:langchange' });
      },
      fireDomReady: () => doc.dispatchEvent({ type: 'DOMContentLoaded' }),
    };
    return ctx;
  };

  // Test delete-account.js: INVALID_CREDENTIALS (EN -> FR live toggle) & non-JSON 502
  const form = createEl('deleteForm');
  const email = createEl('email', { value: 'user@example.com' });
  const password = createEl('password', { value: 'secret123' });
  const submitBtn = createEl('submitBtn');
  const statusBox = createEl('statusBox');

  let nextResponse = { ok: false, status: 401, json: async () => ({ success: false, code: 'INVALID_CREDENTIALS', message: 'FR message' }) };
  let capturedBody = null;
  const delEnv = makeEnv(
    { deleteForm: form, email, password, submitBtn, statusBox },
    async (_url, opts) => {
      capturedBody = JSON.parse(opts.body);
      return nextResponse;
    }
  );
  vm.runInNewContext(readSiteFile('delete-account.js'), delEnv);
  delEnv.fireDomReady();

  await form.listeners.submit[0]({ preventDefault() {} });
  assert(capturedBody && capturedBody.email === 'user@example.com' && capturedBody.password === 'secret123', 'delete-account.js must send { email, password }');
  assert(statusBox.className === 'status-box status-error', 'delete-account.js must set error class on 401');
  assert(statusBox.children[1]?.textContent === DICT.en['delete.status.code.INVALID_CREDENTIALS'], 'delete-account.js must translate INVALID_CREDENTIALS in EN');

  delEnv.setLang('fr');
  assert(statusBox.children[1]?.textContent === DICT.fr['delete.status.code.INVALID_CREDENTIALS'], 'delete-account.js must live-retranslate #statusBox on vonyx:langchange');
  assert(submitBtn.textContent === DICT.fr['delete.form.submit'], 'delete-account.js must re-translate submit button on vonyx:langchange');

  // Test non-JSON 502 HTML gateway error (must NOT report network error)
  delEnv.setLang('en');
  nextResponse = { ok: false, status: 502, json: async () => { throw new SyntaxError('Unexpected token <'); } };
  await form.listeners.submit[0]({ preventDefault() {} });
  assert(statusBox.children[0]?.textContent === `${DICT.en['delete.status.errorLabel']} `, 'Non-JSON 502 must show API error label, not network error');
  assert(statusBox.children[1]?.textContent === DICT.en['delete.status.errorDefault'], 'Non-JSON 502 must fall back to errorDefault');

  // Test index-hero.js: initial DOMContentLoaded render in EN + live toggle to FR
  const btn42 = createEl('b1', { dataset: { cycle: '4-2' } });
  const btn33 = createEl('b2', { dataset: { cycle: '3-3' } });
  const dots = Array.from({ length: 7 }, (_, i) => createEl(`d${i}`));
  const shiftLabel = createEl('shiftLabel');
  const shiftMeta = createEl('shiftMeta');
  const heroEnv = makeEnv({
    '.cycle-btn': [btn42, btn33],
    '#weekStrip .day-dot': dots,
    shiftLabel,
    shiftMeta,
  });
  vm.runInNewContext(readSiteFile('index-hero.js'), heroEnv);
  heroEnv.fireDomReady();
  assert(shiftLabel.textContent === DICT.en['home.cycle.4-2.label'], 'index-hero.js must render translated shiftLabel on DOMContentLoaded');
  heroEnv.setLang('fr');
  assert(shiftLabel.textContent === DICT.fr['home.cycle.4-2.label'], 'index-hero.js must re-translate shiftLabel on vonyx:langchange');
}

await verifyRuntimeBehavior();

if (failures.length > 0) {
  console.error(`❌ vonyx-site check failed (${failures.length} error(s), ${checksPassed} passed):`);
  for (const msg of failures) {
    console.error(`  - ${msg}`);
  }
  process.exit(1);
}

console.log(`✅ vonyx-site check passed (${checksPassed} assertions, ${frKeys.size} FR/EN i18n keys verified, 0 failures).`);
