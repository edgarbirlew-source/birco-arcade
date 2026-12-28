// Freestyle Shred App Store Connect setup through the API, for what asc-listing.mjs does not fill. Reads ASC_* from the environment, never prints them.
// node freestyle-shred/app/store/asc-setup.mjs basics <shots dir> : privacy URL, review details, free price, all territories, "No ads" review picture and note.
// node freestyle-shred/app/store/asc-setup.mjs iap               : make the "No ads" purchase ($1.99, not in China mainland). Run before basics.
// node freestyle-shred/app/store/asc-setup.mjs declare           : age rating and content rights (store/LISTING.md).
// node freestyle-shred/app/store/asc-setup.mjs build             : attach the newest processed build.
// node freestyle-shred/app/store/asc-setup.mjs status            : builds and purchase state.
import { createSign, createPrivateKey, createHash } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env;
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
async function api(method, path, body, tries = 4) {
  const r = await fetch(path.startsWith('http') ? path : 'https://api.appstoreconnect.apple.com' + path, { method,
    headers: { authorization: 'Bearer ' + token(), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return {};
  if ((r.status === 429 || r.status >= 500) && tries > 1) { await new Promise((f) => setTimeout(f, 3000)); return api(method, path, body, tries - 1); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path.split('?')[0]} -> ${r.status} ${JSON.stringify(j.errors?.map((e) => e.detail || e.title) ?? j)}`);
  return j;
}
async function all(path) { const out = []; let next = path; while (next) { const j = await api('GET', next); out.push(...j.data); next = j.links?.next || null; } return out; }
const rel = (type, id) => ({ data: { type, id } });
const patch = (type, id, attributes, relationships) => api('PATCH', `/v1/${type}/${id}`, { data: { type, id, ...(attributes ? { attributes } : {}), ...(relationships ? { relationships } : {}) } });
let bad = 0;
async function step(name, fn) { try { const r = await fn(); console.log('OK  ', name, r ?? ''); } catch (e) { bad++; console.log('FAIL', name, e.message.slice(0, 600)); } }
async function upload(kind, relName, relType, relId, file) {
  const buf = readFileSync(file), name = file.split('/').pop();
  const s = (await api('POST', `/v1/${kind}`, { data: { type: kind, attributes: { fileName: name, fileSize: buf.length }, relationships: { [relName]: rel(relType, relId) } } })).data;
  for (const op of s.attributes.uploadOperations) {
    const headers = Object.fromEntries((op.requestHeaders || []).map((h) => [h.name, h.value]));
    const r = await fetch(op.url, { method: op.method, headers, body: buf.subarray(op.offset, op.offset + op.length) });
    if (!r.ok) throw new Error(`upload ${name} -> ${r.status}`);
  }
  await patch(kind, s.id, { uploaded: true, sourceFileChecksum: createHash('md5').update(buf).digest('hex') });
  return s.id;
}


const BUNDLE = 'com.birco.freestyleshred';
const NOTES = "No login. Tap Play, choose Skate, Snow or Surf, then tap Ride. Drag the stick to steer, tap Jump, then tap Grab or Spin (once, twice, three times or both) to do tricks. Level 1 is open; 2 stars open the next one. The whole game is inside the app and works in airplane mode. Coins are earned by riding and are never sold. In-app purchase: tap \"No ads\" on the title screen, tap Buy, then answer the sum for grown-ups. \"Restore purchase\" is on the same card. An ad may show after a run ends, from the second run on and at most every 150 seconds. Results also offer an ad by choice for more coins. It does not track. It is an original game by BIRCO, Inc.";
const AGE = {
  alcoholTobaccoOrDrugUseOrReferences: 'NONE', contests: 'NONE', gamblingSimulated: 'NONE', horrorOrFearThemes: 'NONE', matureOrSuggestiveThemes: 'NONE',
  medicalOrTreatmentInformation: 'NONE', profanityOrCrudeHumor: 'NONE', sexualContentGraphicAndNudity: 'NONE', sexualContentOrNudity: 'NONE',
  violenceCartoonOrFantasy: 'NONE', violenceRealistic: 'NONE', violenceRealisticProlongedGraphicOrSadistic: 'NONE', gunsOrOtherWeapons: 'NONE',
  gambling: false, unrestrictedWebAccess: false, lootBox: false, messagingAndChat: false, parentalControls: false, ageAssurance: false,
  userGeneratedContent: false, advertising: true, healthOrWellnessTopics: false, socialMedia: false,
};
const app = (await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`)).data.find((a) => a.attributes.bundleId === BUNDLE);
if (!app) throw new Error('No App Store Connect app for ' + BUNDLE);
const ver = (await api('GET', `/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)).data
  .find((v) => ['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY'].includes(v.attributes.appStoreState));
if (!ver) throw new Error('no version that can be edited');
console.log('App', app.id, 'version', ver.attributes.versionString, ver.attributes.appStoreState);
const mode = process.argv[2], dir = process.argv[3];
const territories = async () => (await all('/v1/territories?limit=200')).map((t) => t.id);
const info = (await api('GET', `/v1/apps/${app.id}/appInfos`)).data[0];
const iap = async () => (await api('GET', `/v1/apps/${app.id}/inAppPurchasesV2?limit=10`)).data.find((p) => p.attributes.productId === 'freestyleshred_no_ads');

if (mode === 'iap') {
  let p = await iap();
  await step('No ads: record', async () => {
    if (p) return 'already there';
    p = (await api('POST', '/v2/inAppPurchases', { data: { type: 'inAppPurchases', attributes: { name: 'No ads', productId: 'freestyleshred_no_ads', inAppPurchaseType: 'NON_CONSUMABLE', familySharable: false }, relationships: { app: rel('apps', app.id) } } })).data;
    return 'made';
  });
  await step('No ads: name and description', async () => {
    const have = (await api('GET', `/v2/inAppPurchases/${p.id}/inAppPurchaseLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
    if (have) return 'already there';
    await api('POST', '/v1/inAppPurchaseLocalizations', { data: { type: 'inAppPurchaseLocalizations', attributes: { locale: 'en-US', name: 'No ads', description: 'Takes away all ads for good' }, relationships: { inAppPurchaseV2: rel('inAppPurchases', p.id) } } });
  });
  await step('No ads: countries', async () => {
    const terr = (await territories()).filter((t) => t !== 'CHN');
    await api('POST', '/v1/inAppPurchaseAvailabilities', { data: { type: 'inAppPurchaseAvailabilities', attributes: { availableInNewTerritories: true },
      relationships: { inAppPurchase: rel('inAppPurchases', p.id), availableTerritories: { data: terr.map((t) => ({ type: 'territories', id: t })) } } } });
    return terr.length + ' territories';
  });
  await step('No ads: price', async () => {
    let point = null, next = `/v2/inAppPurchases/${p.id}/pricePoints?filter[territory]=USA&limit=200`;
    while (next && !point) { const j = await api('GET', next); point = j.data.find((x) => x.attributes.customerPrice === '1.99') || null; next = j.links?.next || null; }
    await api('POST', '/v1/inAppPurchasePriceSchedules', { data: { type: 'inAppPurchasePriceSchedules', relationships: { inAppPurchase: rel('inAppPurchases', p.id), baseTerritory: rel('territories', 'USA'),
      manualPrices: { data: [{ type: 'inAppPurchasePrices', id: '${price1}' }] } } },
      included: [{ type: 'inAppPurchasePrices', id: '${price1}', attributes: { startDate: null }, relationships: { inAppPurchaseV2: rel('inAppPurchases', p.id), inAppPurchasePricePoint: rel('inAppPurchasePricePoints', point.id) } }] });
    return '$1.99';
  });
} else if (mode === 'basics') {
  await step('privacy policy URL', async () => {
    const loc = (await api('GET', `/v1/appInfos/${info.id}/appInfoLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
    await patch('appInfoLocalizations', loc.id, { privacyPolicyUrl: 'https://freestyleshred.com/privacy.html' });
  });
    await step('review details', async () => {
      let contact = null;
      for (const a of (await api('GET', '/v1/apps?limit=50')).data) {
        if (a.id === app.id || contact) continue;
        for (const v of (await api('GET', `/v1/apps/${a.id}/appStoreVersions?limit=3`)).data) {
          try { const x = (await api('GET', `/v1/appStoreVersions/${v.id}/appStoreReviewDetail`)).data; if (x?.attributes?.contactPhone) { contact = x.attributes; break; } } catch {}
        }
      }
      const attrs = { contactFirstName: contact?.contactFirstName || 'Edgar', contactLastName: contact?.contactLastName || 'Birlew',
        contactEmail: 'edgarb@bircoinc.com', contactPhone: contact?.contactPhone, demoAccountRequired: false, notes: NOTES };
      let x = null; try { x = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data; } catch {}
      if (x) await patch('appStoreReviewDetails', x.id, attrs);
      else await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: attrs, relationships: { appStoreVersion: rel('appStoreVersions', ver.id) } } });
      return contact?.contactPhone ? 'phone copied from another BIRCO app' : 'NO PHONE FOUND';
    });
    await step('free app price', async () => {
      const free = (await api('GET', `/v1/apps/${app.id}/appPricePoints?filter[territory]=USA&limit=10`)).data.find((p) => Number(p.attributes.customerPrice) === 0);
      await api('POST', '/v1/appPriceSchedules', { data: { type: 'appPriceSchedules', relationships: { app: rel('apps', app.id), baseTerritory: rel('territories', 'USA'),
        manualPrices: { data: [{ type: 'appPrices', id: '${p0}' }] } } },
        included: [{ type: 'appPrices', id: '${p0}', attributes: { startDate: null }, relationships: { appPricePoint: rel('appPricePoints', free.id) } }] });
    });
    await step('all territories', async () => {
      const terr = await territories();
      await api('POST', '/v2/appAvailabilities', { data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true },
        relationships: { app: rel('apps', app.id), territoryAvailabilities: { data: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}' })) } } },
        included: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}', attributes: { available: t !== 'CHN' }, relationships: { territory: rel('territories', t) } })) });
      return terr.length + ' territories';
    });
  await step('No ads: review note and picture', async () => {
    const p = await iap();
    await api('PATCH', `/v2/inAppPurchases/${p.id}`, { data: { type: 'inAppPurchases', id: p.id, attributes: { reviewNote: 'Tap "No ads" on the title screen, tap Buy, then answer the sum for grown-ups. "Restore purchase" is on the same card.', familySharable: false } } });
    try { if ((await api('GET', `/v2/inAppPurchases/${p.id}/appStoreReviewScreenshot`)).data) return 'picture already there'; } catch {}
    const shot = join(dir, 'iap', 'no-ads.png');
    if (!existsSync(shot)) throw new Error('missing ' + shot);
    await upload('inAppPurchaseAppStoreReviewScreenshots', 'inAppPurchaseV2', 'inAppPurchases', p.id, shot);
    return 'uploaded';
  });
} else if (mode === 'declare') {
  await step('age rating', async () => {
    const ard = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
    await patch('ageRatingDeclarations', ard.id, AGE);
  });
  await step('content rights', () => patch('apps', app.id, { contentRightsDeclaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' }));
} else if (mode === 'build') {
  await step('attach newest build', async () => {
    const builds = (await api('GET', `/v1/builds?filter[app]=${app.id}&filter[processingState]=VALID&sort=-uploadedDate&limit=5`)).data;
    if (!builds.length) throw new Error('no processed build yet');
    try { await patch('builds', builds[0].id, { usesNonExemptEncryption: false }); } catch (e) { console.log('  encryption flag:', e.message.slice(0, 160)); }
    await patch('appStoreVersions', ver.id, undefined, { build: rel('builds', builds[0].id) });
    return 'build ' + builds[0].attributes.version;
  });
} else if (mode === 'status') {
  for (const b of (await api('GET', `/v1/builds?filter[app]=${app.id}&sort=-uploadedDate&limit=5`)).data) console.log('build', b.attributes.version, b.attributes.processingState);
  const p = await iap(); console.log('No ads', p?.attributes.state);
}
console.log(bad ? `DONE with ${bad} failures` : 'DONE');
process.exit(bad ? 1 : 0);
