// App Store Connect store tasks for PM Assistant IQ (no npm packages). Reads ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 from the environment; never prints them.
//   node scripts/asc-store.mjs probe          read-only: app, versions, builds, subscriptions, submissions
//   node scripts/asc-store.mjs subscriptions  make the subscription group, monthly + yearly subscriptions, prices, 7-day free trial (safe to run again)
import { createSign, createPrivateKey } from 'node:crypto';

const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env;
export const BUNDLE = 'com.birco.pmassistantiq';
const b64u = (b) => Buffer.from(b).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: ASC_ISSUER_ID, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  const s = createSign('SHA256'); s.update(`${head}.${body}`);
  return `${head}.${body}.${b64u(s.sign({ key: createPrivateKey(ASC_KEY_P8), dsaEncoding: 'ieee-p1363' }))}`;
}
export async function api(method, path, body, okCodes = []) {
  const r = await fetch(path.startsWith('http') ? path : 'https://api.appstoreconnect.apple.com' + path, {
    method, headers: { authorization: 'Bearer ' + token(), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j = {}; try { j = JSON.parse(t); } catch {}
  if (!r.ok && !okCodes.includes(r.status)) { const e = new Error(`${method} ${path} -> ${r.status} ${JSON.stringify((j.errors || []).map((x) => `${x.code}: ${x.detail}`))}`); e.status = r.status; e.errors = j.errors; throw e; }
  return { status: r.status, ...j };
}
export const all = async (path) => { const out = []; let p = path; while (p) { const j = await api('GET', p); out.push(...(j.data || [])); p = j.links?.next; } return out; };
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function appId() { const a = await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`); const x = a.data.find((d) => d.attributes.bundleId === BUNDLE); if (!x) throw new Error('app record not found'); return x.id; }

async function probe() {
  const id = await appId(); console.log('app', id);
  const app = (await api('GET', `/v1/apps/${id}`)).data.attributes; console.log('app', JSON.stringify({ name: app.name, sku: app.sku, primaryLocale: app.primaryLocale, subscriptionStatusUrl: app.subscriptionStatusUrl, subscriptionStatusUrlVersion: app.subscriptionStatusUrlVersion }));
  for (const v of await all(`/v1/apps/${id}/appStoreVersions?limit=10`)) console.log('version', v.id, v.attributes.versionString, v.attributes.platform, v.attributes.appStoreState, v.attributes.appVersionState || '', v.attributes.releaseType);
  for (const b of (await api('GET', `/v1/builds?filter[app]=${id}&sort=-uploadedDate&limit=8`)).data) console.log('build', b.id, b.attributes.version, b.attributes.processingState, b.attributes.uploadedDate, 'expired=' + b.attributes.expired);
  const groups = await all(`/v1/apps/${id}/subscriptionGroups`); console.log('subscriptionGroups', groups.length);
  for (const g of groups) { console.log(' group', g.id, g.attributes.referenceName);
    for (const s of await all(`/v1/subscriptionGroups/${g.id}/subscriptions`)) console.log('  sub', s.id, s.attributes.productId, s.attributes.state, s.attributes.subscriptionPeriod, 'level', s.attributes.groupLevel); }
  try { for (const r of await all(`/v1/apps/${id}/reviewSubmissions?limit=10`)) console.log('reviewSubmission', r.id, r.attributes.state, r.attributes.platform, r.attributes.submittedDate || ''); } catch (e) { console.log('reviewSubmissions', e.message); }
  try { const ag = await all('/v1/appStoreVersionLocalizations?limit=1'); } catch {}
}

const PRODUCTS = [
  { productId: 'pontimax_assistant_iq_monthly', name: 'PM Assistant IQ Monthly', period: 'ONE_MONTH', price: '29.0' },
  { productId: 'pontimax_assistant_iq_yearly', name: 'PM Assistant IQ Yearly', period: 'ONE_YEAR', price: '290.0' },
];
const DESC = 'Your private hub for up to 10 people';
const step = async (label, fn) => { try { const r = await fn(); console.log('ok  ', label); return r; } catch (e) { console.log('FAIL', label, '->', e.message); return null; } };
async function subscriptions() {
  const id = await appId();
  let groups = await all(`/v1/apps/${id}/subscriptionGroups`), g = groups.find((x) => x.attributes.referenceName === 'PM Assistant IQ');
  if (!g) g = (await api('POST', '/v1/subscriptionGroups', { data: { type: 'subscriptionGroups', attributes: { referenceName: 'PM Assistant IQ' }, relationships: { app: { data: { type: 'apps', id } } } } })).data;
  console.log('group', g.id);
  const gl = await all(`/v1/subscriptionGroups/${g.id}/subscriptionGroupLocalizations`);
  if (!gl.some((x) => x.attributes.locale === 'en-US')) await step('group localization', () => api('POST', '/v1/subscriptionGroupLocalizations', { data: { type: 'subscriptionGroupLocalizations', attributes: { name: 'PM Assistant IQ', customAppName: 'PM Assistant IQ', locale: 'en-US' }, relationships: { subscriptionGroup: { data: { type: 'subscriptionGroups', id: g.id } } } } }));
  const terr = (await all('/v1/territories?limit=200')).map((t) => t.id); console.log('territories', terr.length);
  const have = await all(`/v1/subscriptionGroups/${g.id}/subscriptions`);
  for (const P of PRODUCTS) {
    let sub = have.find((x) => x.attributes.productId === P.productId);
    if (!sub) sub = (await api('POST', '/v1/subscriptions', { data: { type: 'subscriptions', attributes: { name: P.name, productId: P.productId, subscriptionPeriod: P.period, familySharable: false, groupLevel: 1,
      reviewNote: 'Subscription for one private PM Assistant IQ hub (up to 10 people). The app shows Apple\'s own price on the Billing screen. Sign in with the reviewer account in the App Review notes, open the menu, then Billing.' },
      relationships: { group: { data: { type: 'subscriptionGroups', id: g.id } } } } })).data;
    console.log('subscription', P.productId, sub.id, sub.attributes.state);
    const loc = await all(`/v1/subscriptions/${sub.id}/subscriptionLocalizations`);
    if (!loc.some((x) => x.attributes.locale === 'en-US')) await step(P.productId + ' localization', () => api('POST', '/v1/subscriptionLocalizations', { data: { type: 'subscriptionLocalizations', attributes: { name: P.name, description: DESC, locale: 'en-US' }, relationships: { subscription: { data: { type: 'subscriptions', id: sub.id } } } } }));
    // price: base territory first, then Apple's equalized prices for every other territory
    const existing = await all(`/v1/subscriptions/${sub.id}/prices?limit=200`);
    if (existing.length < 10) {
      const pp = await all(`/v1/subscriptions/${sub.id}/pricePoints?filter[territory]=USA&limit=200`);
      const base = pp.find((x) => Number(x.attributes.customerPrice) === Number(P.price)); if (!base) { console.log('FAIL no USA price point for', P.price); continue; }
      const setPrice = (ppId, t) => api('POST', '/v1/subscriptionPrices', { data: { type: 'subscriptionPrices', attributes: { preserveCurrentPrice: false }, relationships: { subscription: { data: { type: 'subscriptions', id: sub.id } }, subscriptionPricePoint: { data: { type: 'subscriptionPricePoints', id: ppId } }, territory: { data: { type: 'territories', id: t } } } } });
      await step(P.productId + ' USA price ' + P.price, () => setPrice(base.id, 'USA'));
      let eq = []; try { eq = await all(`/v1/subscriptionPricePoints/${base.id}/equalizations?limit=200&include=territory`); } catch (e) { console.log('FAIL equalizations', e.message); }
      let done = 0, bad = 0;
      for (const e of eq) { const t = e.relationships?.territory?.data?.id; if (!t || t === 'USA') continue; try { await setPrice(e.id, t); done++; } catch (er) { bad++; if (bad < 4) console.log('FAIL price', t, er.message); } }
      console.log(P.productId, 'prices set in', done, 'other territories,', bad, 'failed');
    } else console.log(P.productId, 'already has', existing.length, 'prices');
    const av = await api('GET', `/v1/subscriptions/${sub.id}/subscriptionAvailability`, null, [404]);
    if (av.status === 404 || !av.data) await step(P.productId + ' availability', () => api('POST', '/v1/subscriptionAvailabilities', { data: { type: 'subscriptionAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { subscription: { data: { type: 'subscriptions', id: sub.id } }, availableTerritories: { data: terr.map((t) => ({ type: 'territories', id: t })) } } } }));
    const io = await all(`/v1/subscriptions/${sub.id}/introductoryOffers`);
    if (!io.length) await step(P.productId + ' 7-day free trial', () => api('POST', '/v1/subscriptionIntroductoryOffers', { data: { type: 'subscriptionIntroductoryOffers', attributes: { duration: 'ONE_WEEK', offerMode: 'FREE_TRIAL', numberOfPeriods: 1 }, relationships: { subscription: { data: { type: 'subscriptions', id: sub.id } } } } }));
    else console.log(P.productId, 'trial offers', io.length);
  }
  await probe();
}
async function detail() {
  const id = await appId();
  for (const b of (await api('GET', `/v1/builds?filter[app]=${id}&sort=-uploadedDate&limit=4&include=preReleaseVersion`)).data) console.log('build', b.attributes.version, 'prerelease', b.relationships?.preReleaseVersion?.data?.id);
  const pre = await all(`/v1/preReleaseVersions?filter[app]=${id}&limit=10`); for (const p of pre) console.log('preRelease', p.id, p.attributes.version, p.attributes.platform);
  for (const g of await all(`/v1/apps/${id}/subscriptionGroups`)) for (const s of await all(`/v1/subscriptionGroups/${g.id}/subscriptions`)) {
    console.log('sub', s.attributes.productId, s.attributes.state);
    for (const [k, path] of [['reviewScreenshot', `/v1/subscriptions/${s.id}/appStoreReviewScreenshot`], ['promotedPurchase', `/v1/subscriptions/${s.id}/promotedPurchase`], ['prices', `/v1/subscriptions/${s.id}/prices?limit=3`], ['intro', `/v1/subscriptions/${s.id}/introductoryOffers`], ['availability', `/v1/subscriptions/${s.id}/subscriptionAvailability`], ['localizations', `/v1/subscriptions/${s.id}/subscriptionLocalizations`]]) {
      const r = await api('GET', path, null, [404]).catch((e) => ({ status: 'ERR ' + e.message })); console.log('  ', k, r.status, Array.isArray(r.data) ? r.data.length + ' items' : r.data ? 'present ' + (r.data.attributes?.fileName || '') + (r.data.attributes?.assetDeliveryState?.state || '') : 'none');
    }
  }
}

const cmd = process.argv[2];
const CMDS = { probe, subscriptions, detail };
if (import.meta.url === `file://${process.argv[1]}`) {
  if (!CMDS[cmd]) { console.error('usage: probe | subscriptions'); process.exit(2); }
  try { await CMDS[cmd](...process.argv.slice(3)); } catch (e) { console.error('ERROR', e.message); process.exit(1); }
}
