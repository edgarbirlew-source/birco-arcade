// App Store Connect setup for one Recon app: `APP=jr node asc-setup.mjs <pictures dir>`.
// Safe to run again: what is already there is kept. Reads ASC_* from the environment, never prints them.
import { createSign, createPrivateKey, createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8, APP } = process.env;
const dir = process.argv[2];
const app = JSON.parse(readFileSync('apps.json')).find((a) => a.key === APP);
const texts = JSON.parse(readFileSync('listing.json'));
const listing = texts[APP], common = texts.common;
const b64u = (b) => Buffer.from(b).toString('base64url');
let tok = null, tokAt = 0;
function token() {
  const now = Math.floor(Date.now() / 1000);
  if (tok && now - tokAt < 600) return tok;
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: ASC_ISSUER_ID, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  const s = createSign('SHA256'); s.update(`${head}.${body}`);
  tok = `${head}.${body}.${b64u(s.sign({ key: createPrivateKey(ASC_KEY_P8), dsaEncoding: 'ieee-p1363' }))}`; tokAt = now; return tok;
}
async function api(method, path, body, tries = 5) {
  const r = await fetch(path.startsWith('http') ? path : 'https://api.appstoreconnect.apple.com' + path, { method,
    headers: { authorization: 'Bearer ' + token(), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return {};
  if ((r.status === 429 || r.status >= 500) && tries > 1) { await new Promise((f) => setTimeout(f, 5000)); return api(method, path, body, tries - 1); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path.split('?')[0]} -> ${r.status} ${JSON.stringify(j.errors?.map((e) => e.detail || e.title) ?? j)} ${JSON.stringify(j.errors?.[0]?.meta?.associatedErrors ?? '')}`);
  return j;
}
async function all(path) { const out = []; let next = path; while (next) { const j = await api('GET', next); out.push(...j.data); next = j.links?.next || null; } return out; }
const one = (type, id) => ({ data: { type, id } });
const create = async (type, attributes, relationships) => (await api('POST', `/v1/${type}`, { data: { type, attributes, ...(relationships ? { relationships } : {}) } })).data;
const patch = (type, id, attributes, relationships) => api('PATCH', `/v1/${type}/${id}`, { data: { type, id, ...(attributes ? { attributes } : {}), ...(relationships ? { relationships } : {}) } });
let bad = 0;
async function step(name, fn) { try { const r = await fn(); console.log('OK  ', name, r ?? ''); } catch (e) { bad++; console.log('FAIL', name, e.message.slice(0, 900)); } }
async function upload(kind, relName, relType, relId, file) {
  const buf = readFileSync(file), name = file.split('/').pop();
  const s = await create(kind, { fileName: name, fileSize: buf.length }, { [relName]: one(relType, relId) });
  for (const op of s.attributes.uploadOperations) {
    const headers = Object.fromEntries((op.requestHeaders || []).map((h) => [h.name, h.value]));
    const r = await fetch(op.url, { method: op.method, headers, body: buf.subarray(op.offset, op.offset + op.length) });
    if (!r.ok) throw new Error(`upload ${name} -> ${r.status}`);
  }
  await patch(kind, s.id, { uploaded: true, sourceFileChecksum: createHash('md5').update(buf).digest('hex') });
}

const me = (await api('GET', `/v1/apps?filter[bundleId]=${app.id}`)).data.find((a) => a.attributes.bundleId === app.id);
if (!me) throw new Error('no app record for ' + app.id);
const ver = (await api('GET', `/v1/apps/${me.id}/appStoreVersions?filter[platform]=IOS&limit=5`)).data[0];
console.log('app', me.id, ver.attributes.versionString, ver.attributes.appStoreState);
if (!['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY'].includes(ver.attributes.appStoreState)) { console.log('already sent; nothing changed'); process.exit(0); }
const info = (await api('GET', `/v1/apps/${me.id}/appInfos`)).data[0];
// China mainland stays off: it needs extra government filings.
const terr = (await all('/v1/territories?limit=200')).map((t) => t.id);
const sell = terr.filter((t) => t !== 'CHN');

await step('subtitle, privacy URL', async () => {
  const loc = (await api('GET', `/v1/appInfos/${info.id}/appInfoLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
  await patch('appInfoLocalizations', loc.id, { subtitle: listing.subtitle, privacyPolicyUrl: common.privacy });
});
await step('categories', () => patch('appInfos', info.id, undefined, {
  primaryCategory: one('appCategories', listing.primary), secondaryCategory: one('appCategories', listing.secondary),
  ...(listing.subcategory ? { primarySubcategoryOne: one('appCategories', listing.subcategory) } : {}) }));
await step('age rating', async () => {
  const ard = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
  const none = Object.fromEntries(['alcoholTobaccoOrDrugUseOrReferences', 'contests', 'gamblingSimulated', 'horrorOrFearThemes', 'matureOrSuggestiveThemes', 'medicalOrTreatmentInformation',
    'profanityOrCrudeHumor', 'sexualContentGraphicAndNudity', 'sexualContentOrNudity', 'violenceCartoonOrFantasy', 'violenceRealistic', 'violenceRealisticProlongedGraphicOrSadistic', 'gunsOrOtherWeapons'].map((k) => [k, 'NONE']));
  const no = Object.fromEntries(['gambling', 'unrestrictedWebAccess', 'lootBox', 'messagingAndChat', 'parentalControls', 'ageAssurance', 'userGeneratedContent', 'advertising', 'healthOrWellnessTopics', 'socialMedia'].map((k) => [k, false]));
  await patch('ageRatingDeclarations', ard.id, { ...none, ...no });
});
await step('content rights', () => patch('apps', me.id, { contentRightsDeclaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' }));
await step('copyright', () => patch('appStoreVersions', ver.id, { copyright: '2027 BIRCO, Inc.' }));
const vloc = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
await step('description', () => patch('appStoreVersionLocalizations', vloc.id, {
  description: `${listing.description}\n\n${common.footer}`, keywords: listing.keywords, supportUrl: common.support, promotionalText: listing.promo }));
for (const [type, prefix] of [['APP_IPHONE_67', 'iphone'], ['APP_IPAD_PRO_3GEN_129', 'ipad']]) {
  await step('pictures ' + prefix, async () => {
    let set = (await api('GET', `/v1/appStoreVersionLocalizations/${vloc.id}/appScreenshotSets`)).data.find((s) => s.attributes.screenshotDisplayType === type);
    if (!set) set = await create('appScreenshotSets', { screenshotDisplayType: type }, { appStoreVersionLocalization: one('appStoreVersionLocalizations', vloc.id) });
    if ((await api('GET', `/v1/appScreenshotSets/${set.id}/appScreenshots`)).data.length) return 'already there';
    const files = listing.shots.map((n) => join(dir, `${prefix}-${n}.jpg`)).filter(existsSync);
    for (const f of files) await upload('appScreenshots', 'appScreenshotSet', 'appScreenshotSets', set.id, f);
    return files.length + ' uploaded';
  });
}
await step('review details', async () => {
  let contact = null;
  for (const a of (await api('GET', '/v1/apps?limit=50')).data) {
    if (a.id === me.id || contact) continue;
    for (const v of (await api('GET', `/v1/apps/${a.id}/appStoreVersions?limit=3`)).data) {
      try { const x = (await api('GET', `/v1/appStoreVersions/${v.id}/appStoreReviewDetail`)).data; if (x?.attributes?.contactPhone) { contact = x.attributes; break; } } catch {}
    }
  }
  const attrs = { contactFirstName: contact?.contactFirstName || 'Edgar', contactLastName: contact?.contactLastName || 'Birlew', contactEmail: 'edgarb@bircoinc.com', contactPhone: contact?.contactPhone, demoAccountRequired: false, notes: common.notes };
  let x = null; try { x = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data; } catch {}
  if (x) await patch('appStoreReviewDetails', x.id, attrs);
  else await create('appStoreReviewDetails', attrs, { appStoreVersion: one('appStoreVersions', ver.id) });
  return contact?.contactPhone ? 'phone copied from another BIRCO app' : 'NO PHONE FOUND';
});
await step('free app price', async () => {
  const free = (await api('GET', `/v1/apps/${me.id}/appPricePoints?filter[territory]=USA&limit=10`)).data.find((p) => Number(p.attributes.customerPrice) === 0);
  await api('POST', '/v1/appPriceSchedules', { data: { type: 'appPriceSchedules', relationships: { app: one('apps', me.id), baseTerritory: one('territories', 'USA'), manualPrices: { data: [{ type: 'appPrices', id: '${p0}' }] } } },
    included: [{ type: 'appPrices', id: '${p0}', attributes: { startDate: null }, relationships: { appPricePoint: one('appPricePoints', free.id) } }] });
});
await step('countries (no China mainland)', async () => {
  try { if ((await api('GET', `/v1/apps/${me.id}/appAvailabilityV2`)).data) return 'already set'; } catch {}
  await api('POST', '/v2/appAvailabilities', { data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true },
    relationships: { app: one('apps', me.id), territoryAvailabilities: { data: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}' })) } } },
    included: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}', attributes: { available: t !== 'CHN' }, relationships: { territory: one('territories', t) } })) });
});

let group = null;
await step('subscription group', async () => {
  group = (await api('GET', `/v1/apps/${me.id}/subscriptionGroups`)).data[0];
  if (!group) group = await create('subscriptionGroups', { referenceName: app.name + ' plans' }, { app: one('apps', me.id) });
  if (!(await api('GET', `/v1/subscriptionGroups/${group.id}/subscriptionGroupLocalizations`)).data.length)
    await create('subscriptionGroupLocalizations', { locale: 'en-US', name: app.name + ' plans' }, { subscriptionGroup: one('subscriptionGroups', group.id) });
});
for (const [kind, period, price, label] of [['yearly', 'ONE_YEAR', '19.99', 'Yearly'], ['monthly', 'ONE_MONTH', '2.99', 'Monthly']]) {
  const productId = `${app.p}_${kind}`;
  let sub = null;
  await step(productId, async () => {
    sub = (await api('GET', `/v1/subscriptionGroups/${group.id}/subscriptions`)).data.find((x) => x.attributes.productId === productId);
    if (!sub) sub = await create('subscriptions', { name: `${app.name} ${label}`, productId, subscriptionPeriod: period, groupLevel: 1, familySharable: false, reviewNote: common.subNote }, { group: one('subscriptionGroups', group.id) });
    if (!(await api('GET', `/v1/subscriptions/${sub.id}/subscriptionLocalizations`)).data.length)
      await create('subscriptionLocalizations', { locale: 'en-US', name: `${label} plan`, description: 'Opens every map. No ads.' }, { subscription: one('subscriptions', sub.id) });
    let av = null; try { av = (await api('GET', `/v1/subscriptions/${sub.id}/subscriptionAvailability`)).data; } catch {}
    if (!av) await api('POST', '/v1/subscriptionAvailabilities', { data: { type: 'subscriptionAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { subscription: one('subscriptions', sub.id), availableTerritories: { data: sell.map((t) => ({ type: 'territories', id: t })) } } } });
  });
  await step(productId + ' price $' + price, async () => {
    const have = (await all(`/v1/subscriptions/${sub.id}/prices?include=territory&limit=200`)).map((p) => p.relationships?.territory?.data?.id);
    let point = null, next = `/v1/subscriptions/${sub.id}/pricePoints?filter[territory]=USA&limit=200`;
    while (next && !point) { const j = await api('GET', next); point = j.data.find((x) => x.attributes.customerPrice === price) || null; next = j.links?.next || null; }
    if (!point) throw new Error('no price point');
    const others = await all(`/v1/subscriptionPricePoints/${point.id}/equalizations?include=territory&limit=200`);
    const points = [{ id: point.id, t: 'USA' }, ...others.map((p) => ({ id: p.id, t: p.relationships?.territory?.data?.id }))].filter((p) => !have.includes(p.t)); // Apple keeps a subscription at MISSING_METADATA until every territory has a price, China included
    let failed = 0, last = '';
    for (const p of points) {
      try { await create('subscriptionPrices', { preserveCurrentPrice: false, startDate: null }, { subscription: one('subscriptions', sub.id), subscriptionPricePoint: one('subscriptionPricePoints', p.id) }); }
      catch (e) { failed++; last = p.t + ' ' + e.message.slice(0, 200); }
    }
    if (failed) throw new Error(`${failed} of ${points.length} countries failed, e.g. ${last}`);
    return points.length + ' countries set';
  });
  await step(productId + ' review picture', async () => {
    try { if ((await api('GET', `/v1/subscriptions/${sub.id}/appStoreReviewScreenshot`)).data) return 'already there'; } catch {}
    await upload('subscriptionAppStoreReviewScreenshots', 'subscription', 'subscriptions', sub.id, join(dir, 'iphone-paywall.jpg'));
  });
}
await step('attach newest build', async () => {
  const builds = (await api('GET', `/v1/builds?filter[app]=${me.id}&filter[processingState]=VALID&sort=-uploadedDate&limit=5`)).data
    .filter((b) => Number(b.attributes.version) >= 110); // 104 still had the test ad placeholder
  if (!builds.length) throw new Error('build 110 or newer is not processed yet');
  try { await patch('builds', builds[0].id, { usesNonExemptEncryption: false }); } catch (e) { console.log('  encryption flag:', e.message.slice(0, 160)); }
  await patch('appStoreVersions', ver.id, undefined, { build: one('builds', builds[0].id) });
  return 'build ' + builds[0].attributes.version;
});
await step('subscription state', async () => (await api('GET', `/v1/subscriptionGroups/${group.id}/subscriptions`)).data.map((s) => `${s.attributes.productId}=${s.attributes.state}`).join(' '));
console.log(bad ? `DONE with ${bad} failures` : 'DONE');
process.exit(bad ? 1 : 0);
