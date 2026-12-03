// App Store Connect store tasks for PM Assistant IQ (no npm packages). Reads ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 from the environment; never prints them.
//   node scripts/asc-store.mjs probe          read-only: app, versions, builds, subscriptions, submissions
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
const cmd = process.argv[2];
const CMDS = { probe };
if (import.meta.url === `file://${process.argv[1]}`) {
  if (!CMDS[cmd]) { console.error('usage: probe'); process.exit(2); }
  try { await CMDS[cmd](...process.argv.slice(3)); } catch (e) { console.error('ERROR', e.message); process.exit(1); }
}
