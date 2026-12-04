// Robo Recess App Store setup that store/asc-listing.mjs does not cover. Reads ASC_* from the environment, never prints them.
// node extra.mjs setup <paywall.png>   : privacy URL, content rights, age rating + Kids 6-8, review details, free price,
//                                        all territories, IAP review screenshot, attach the newest valid build.
// node extra.mjs submit                : put the Full Game IAP with the version and send the version for App Review.
import { createSign, createPrivateKey, createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env;
const b64u = (b) => Buffer.from(b).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: ASC_KEY_ID, typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: ASC_ISSUER_ID, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  const s = createSign('SHA256'); s.update(`${head}.${body}`);
  return `${head}.${body}.${b64u(s.sign({ key: createPrivateKey(ASC_KEY_P8), dsaEncoding: 'ieee-p1363' }))}`;
}
async function api(method, path, body) {
  const r = await fetch('https://api.appstoreconnect.apple.com' + path, { method,
    headers: { authorization: 'Bearer ' + token(), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return {};
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${path} -> ${r.status} ${JSON.stringify(j.errors?.map((e) => e.detail) ?? j)}`);
  return j;
}
const patch = (type, id, attributes, relationships) => api('PATCH', `/v1/${type}/${id}`, { data: { type, id, ...(attributes ? { attributes } : {}), ...(relationships ? { relationships } : {}) } });
let bad = 0;
async function step(name, fn) { try { const r = await fn(); console.log('OK  ', name, r ?? ''); } catch (e) { bad++; console.log('FAIL', name, e.message); } }
const BUNDLE = 'com.birco.roborecess', PRODUCT = 'robo_recess_full_game';
const app = (await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`)).data.find((a) => a.attributes.bundleId === BUNDLE);
console.log('App', app.id);
const ver = (await api('GET', `/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)).data
  .find((v) => ['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED'].includes(v.attributes.appStoreState));
console.log('Version', ver?.id, ver?.attributes.versionString, ver?.attributes.appStoreState);
const iap = (await api('GET', `/v1/apps/${app.id}/inAppPurchasesV2?filter[productId]=${PRODUCT}`)).data[0];
console.log('IAP', iap?.id, iap?.attributes.state);
const mode = process.argv[2];
if (mode === 'setup' || mode === 'age') {
  const infos = (await api('GET', `/v1/apps/${app.id}/appInfos`)).data; const info = infos[0];
  await step('version string 1.0.0 (matches the build)', () => ver.attributes.versionString === '1.0.0' ? 'already' : patch('appStoreVersions', ver.id, { versionString: '1.0.0' }));
  const only = mode === 'age';
  if (!only) await step('privacy policy URL', async () => {
    const loc = (await api('GET', `/v1/appInfos/${info.id}/appInfoLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
    await patch('appInfoLocalizations', loc.id, { privacyPolicyUrl: 'https://roborecess.com/privacy' });
  });
  if (!only) await step('content rights', () => patch('apps', app.id, { contentRightsDeclaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' }));
  await step('age rating + Kids 6-8', async () => {
    const ard = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
    const A = { alcoholTobaccoOrDrugUseOrReferences: 'NONE', contests: 'NONE', gamblingSimulated: 'NONE', horrorOrFearThemes: 'NONE',
      matureOrSuggestiveThemes: 'NONE', medicalOrTreatmentInformation: 'NONE', profanityOrCrudeHumor: 'NONE',
      sexualContentGraphicAndNudity: 'NONE', sexualContentOrNudity: 'NONE', violenceCartoonOrFantasy: 'INFREQUENT_OR_MILD',
      violenceRealistic: 'NONE', violenceRealisticProlongedGraphicOrSadistic: 'NONE', gambling: false, unrestrictedWebAccess: false,
      kidsAgeBand: 'SIX_TO_EIGHT', lootBox: false, messagingAndChat: false, parentalControls: false, ageAssurance: false,
      userGeneratedContent: false, advertising: false, healthOrWellnessTopics: false, gunsOrOtherWeapons: 'NONE', socialMedia: false };
    try { await patch('ageRatingDeclarations', ard.id, A); return 'all fields'; }
    catch (e) {
      console.log('  full set refused:', e.message);
      const done = [];
      for (const [k, v] of Object.entries(A)) { try { await patch('ageRatingDeclarations', ard.id, { [k]: v }); done.push(k); } catch (e2) { console.log('  skip', k, e2.message.slice(0, 160)); } }
      return 'set ' + done.join(',');
    }
  });
  if (!only) await step('review details', async () => {
    let contact = null;
    for (const a of (await api('GET', '/v1/apps?limit=50')).data) {
      if (a.id === app.id || contact) continue;
      for (const v of (await api('GET', `/v1/apps/${a.id}/appStoreVersions?limit=3`)).data) {
        try { const d = (await api('GET', `/v1/appStoreVersions/${v.id}/appStoreReviewDetail`)).data; if (d?.attributes?.contactPhone) { contact = d.attributes; break; } } catch {}
      }
    }
    const notes = `No login or account. Robo Recess is a side-scrolling math game for kids in K to grade 4.
Tap PLAY, pick a grade (K, 1, 2, 3 or 4; every problem fits that grade), pick a kid, then pick a room on the school map. A short lesson shows first; tap LET'S GO. Move with the joystick, JUMP and FIRE. RELOAD opens a math problem: a right answer charges your gear; a wrong answer shows Ms. Rivera's step-by-step hint and lets the child try again. "Change grade" is on the map and in the pause menu.
Rooms 1-3 are free. Rooms 4-5 need the one-time $1.99 Full Game (non-consumable, robo_recess_full_game). Tap room 4 on the map to see the purchase screen; Restore Purchase is on the same screen. A grown-up check (a written-out multiplication, e.g. "eighteen times six") comes before BUY and before any link out.
To unlock without buying: on the grown-up check keypad, enter 99142383 and tap OK.
The app has no ads, no analytics, no accounts, no chat and collects no data. It is an original game by BIRCO, Inc.: original characters drawn by our artist, original levels and math engine. Website and privacy policy: https://roborecess.com`;
    const attrs = { contactFirstName: contact?.contactFirstName || 'Edgar', contactLastName: contact?.contactLastName || 'Birlew',
      contactEmail: 'edgarb@bircoinc.com', contactPhone: contact?.contactPhone, demoAccountRequired: false, notes };
    let d = null; try { d = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreReviewDetail`)).data; } catch {}
    if (d) await patch('appStoreReviewDetails', d.id, attrs);
    else await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: attrs, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } });
    return contact?.contactPhone ? 'phone copied from another BIRCO app' : 'NO PHONE FOUND';
  });
  if (!only) await step('free price', async () => {
    const pts = (await api('GET', `/v1/apps/${app.id}/appPricePoints?filter[territory]=USA&limit=10`)).data;
    const free = pts.find((p) => Number(p.attributes.customerPrice) === 0);
    await api('POST', '/v1/appPriceSchedules', { data: { type: 'appPriceSchedules', relationships: {
      app: { data: { type: 'apps', id: app.id } }, baseTerritory: { data: { type: 'territories', id: 'USA' } },
      manualPrices: { data: [{ type: 'appPrices', id: '${p0}' }] } } },
      included: [{ type: 'appPrices', id: '${p0}', attributes: { startDate: null }, relationships: { appPricePoint: { data: { type: 'appPricePoints', id: free.id } } } }] });
  });
  if (!only) await step('all territories', async () => {
    const terr = []; let next = '/v1/territories?limit=200';
    while (next) { const j = await api('GET', next); terr.push(...j.data); next = j.links?.next ? j.links.next.replace('https://api.appstoreconnect.apple.com', '') : null; }
    await api('POST', '/v2/appAvailabilities', { data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true },
      relationships: { app: { data: { type: 'apps', id: app.id } }, territoryAvailabilities: { data: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}' })) } } },
      included: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}', attributes: { available: true },
        relationships: { territory: { data: { type: 'territories', id: t.id } } } })) });
    return terr.length + ' territories';
  });
  if (!only && process.argv[3]) await step('IAP review screenshot', async () => {
    const buf = readFileSync(process.argv[3]);
    const s = (await api('POST', '/v1/inAppPurchaseAppStoreReviewScreenshots', { data: { type: 'inAppPurchaseAppStoreReviewScreenshots',
      attributes: { fileName: 'paywall.png', fileSize: buf.length }, relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } } } })).data;
    for (const op of s.attributes.uploadOperations) {
      const headers = Object.fromEntries((op.requestHeaders || []).map((h) => [h.name, h.value]));
      const r = await fetch(op.url, { method: op.method, headers, body: buf.subarray(op.offset, op.offset + op.length) });
      if (!r.ok) throw new Error('upload ' + r.status);
    }
    await patch('inAppPurchaseAppStoreReviewScreenshots', s.id, { uploaded: true, sourceFileChecksum: createHash('md5').update(buf).digest('hex') });
  });
  if (!only) await step('attach newest build', async () => {
    const builds = (await api('GET', `/v1/builds?filter[app]=${app.id}&filter[processingState]=VALID&sort=-uploadedDate&limit=5`)).data;
    if (!builds.length) throw new Error('no processed build yet');
    await patch('appStoreVersions', ver.id, undefined, { build: { data: { type: 'builds', id: builds[0].id } } });
    try { await patch('builds', builds[0].id, { usesNonExemptEncryption: false }); } catch {}
    return 'build ' + builds[0].attributes.version;
  });
} else if (mode === 'submit') {
  await step('IAP with this version', () => api('POST', '/v1/inAppPurchaseSubmissions', { data: { type: 'inAppPurchaseSubmissions',
    relationships: { inAppPurchaseV2: { data: { type: 'inAppPurchases', id: iap.id } } } } }));
  await step('send for App Review', async () => {
    let sub = (await api('GET', `/v1/reviewSubmissions?filter[app]=${app.id}&filter[state]=READY_FOR_REVIEW&limit=5`)).data[0];
    if (!sub) sub = (await api('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: { data: { type: 'apps', id: app.id } } } } })).data;
    try { await api('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: sub.id } }, appStoreVersion: { data: { type: 'appStoreVersions', id: ver.id } } } } }); } catch (e) { console.log('  item:', e.message); }
    await patch('reviewSubmissions', sub.id, { submitted: true });
    return 'submission ' + sub.id;
  });
}
console.log(bad ? `DONE with ${bad} failures` : 'DONE');
process.exit(bad ? 1 : 0);
