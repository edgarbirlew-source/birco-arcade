// Gameucate IQ App Store setup through the App Store Connect API. Reads ASC_* from the environment, never prints them. No npm packages.
// node store/ios/setup.mjs subs   <shots dir>  : Gameucate Plus monthly + yearly: localization, all territories, price
//                                                ($4.99 / $39.99, Apple's equalized prices elsewhere), 7-day free trial, review screenshot.
// node store/ios/setup.mjs setup  <shots dir>  : listing text, categories, screenshots (iPhone 6.9", iPad 13"), privacy URL,
//                                                content rights, age rating (RATING_PROFILE 9plus or full), review details,
//                                                free app price, all territories, attach the newest valid build.
// node store/ios/setup.mjs text                : only the listing text, review notes and subscription review notes
//                                                (leaves age rating, screenshots, price, territories and build as they are).
// node store/ios/setup.mjs status              : what is still missing.
// node store/ios/setup.mjs submit              : both subscriptions with the version, then the version to App Review.
import { createSign, createPrivateKey, createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env;
const RATING = process.env.RATING_PROFILE === 'full' ? 'full' : '9plus';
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
const TEXT_STEPS = ['subtitle + privacy policy URL', 'version text: description, keywords, URLs, copyright', 'review details', 'subscription review notes'];
async function step(name, fn) { if (process.argv[2] === 'text' && !TEXT_STEPS.includes(name)) return; try { const r = await fn(); console.log('OK  ', name, r ?? ''); } catch (e) { bad++; console.log('FAIL', name, e.message.slice(0, 600)); } }
async function pool(items, n, fn) { const errs = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const x = items[i++]; try { await fn(x); } catch (e) { errs.push(e.message); } } })); return errs; }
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

const BUNDLE = 'com.birco.gameucate';
const SUBS = [
  { productId: 'gameucate_plus_yearly', name: 'Gameucate Plus Yearly', period: 'ONE_YEAR', price: '39.99', level: 1, desc: 'Every subject, test prep and IQ Quest, yearly' },
  { productId: 'gameucate_plus_monthly', name: 'Gameucate Plus Monthly', period: 'ONE_MONTH', price: '4.99', level: 2, desc: 'Every subject, test prep and IQ Quest, monthly' },
];
const NOTES = `Gameucate IQ is a bundled learning game for PreK to college. No account or sign-in is needed. The store build collects no personal data, has no ads, no analytics, no chat and no user-generated content.
Gameucate Plus (monthly or yearly) is an auto-renewing subscription; tap any subject to open the Plus screen. Eligible accounts may see a 7-day introductory offer in the store purchase sheet. Please use a sandbox tester to subscribe. Purchases and outside links sit behind a grown-up check (a times-table question). Restore Purchases and Manage Subscription are on the Plus screen.
Privacy policy: https://gameucate.app/privacy/. Terms: https://gameucate.app/terms/. Support: support@bircoinc.com.
IQ Quest has cartoon robot zapping and is rated accordingly. Test prep names are used descriptively; questions are original and not affiliated with the exam owners.`;
const DESC = `Gameucate IQ turns every school subject into a game, from PreK to College.

Pick a player, pick a grade, pick a subject, and play. Games grow up with the player: bright picture games read aloud for early learners, arcade adventures for grades 3-5, boss levels and streaks for middle school, and serious exam drills for high school and college.

• 30+ subjects: Math, Reading, Writing, Science, Biology, Chemistry, Physics, Social Studies, History, Geography, Civics, Economics, Personal Finance, Computer Science, Art, Music${RATING === 'full' ? ', Health & PE' : ''} and Bible
• World Languages: Spanish, French, German, Chinese, Arabic, Russian, Japanese, Portuguese, Italian, Korean, Hindi, Latin, plus Biblical Greek, Hebrew and Aramaic
• Test Prep: CLT, PSAT, SAT, ACT, AP, GRE, GMAT, LSAT, MCAT, Bar${RATING === 'full' ? ', NCLEX' : ''}, CPA practice (original questions; not affiliated with the exams)
• 7 ways to learn: Lesson, Grade Game, Flashcards, Multiple Choice, Match, Timed Challenge and IQ Quest, a side-scrolling adventure
• Pick your own hero who cheers you on in every game
• Coins, daily quests, badges and leagues earned only by learning
• Parents area with scores, time per day and daily limits
• No chat, no ads, no tracking. Learning progress stays on the device.

Gameucate Plus unlocks every subject, Test Prep, languages and IQ Quest for every player on the device. Eligible accounts may receive a 7-day introductory offer; review eligibility and renewal pricing in the App Store purchase sheet ($4.99 a month or $39.99 a year in the US, prices vary by country). The subscription renews automatically unless cancelled at least 24 hours before the end of the period; manage or cancel it in your App Store account settings.
Terms of Use: https://gameucate.app/terms/
Privacy Policy: https://gameucate.app/privacy/`;
const AGE = {
  alcoholTobaccoOrDrugUseOrReferences: RATING === 'full' ? 'INFREQUENT_OR_MILD' : 'NONE', contests: 'NONE', gamblingSimulated: 'NONE',
  horrorOrFearThemes: 'NONE', matureOrSuggestiveThemes: 'INFREQUENT_OR_MILD', medicalOrTreatmentInformation: RATING === 'full' ? 'INFREQUENT_OR_MILD' : 'NONE',
  profanityOrCrudeHumor: 'NONE', sexualContentGraphicAndNudity: 'NONE', sexualContentOrNudity: 'NONE', violenceCartoonOrFantasy: 'INFREQUENT_OR_MILD',
  violenceRealistic: 'NONE', violenceRealisticProlongedGraphicOrSadistic: 'NONE', gunsOrOtherWeapons: 'INFREQUENT_OR_MILD',
  gambling: false, unrestrictedWebAccess: false, lootBox: false, messagingAndChat: false, parentalControls: true, ageAssurance: false,
  userGeneratedContent: false, advertising: false, healthOrWellnessTopics: RATING === 'full', socialMedia: false,
};

const app = (await api('GET', `/v1/apps?filter[bundleId]=${BUNDLE}`)).data.find((a) => a.attributes.bundleId === BUNDLE);
if (!app) throw new Error('No App Store Connect app for ' + BUNDLE);
console.log('App', app.id, app.attributes.name, 'rating profile', RATING);
const ver = (await api('GET', `/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)).data
  .find((v) => ['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY'].includes(v.attributes.appStoreState));
console.log('Version', ver?.id, ver?.attributes.versionString, ver?.attributes.appStoreState);
const group = (await api('GET', `/v1/apps/${app.id}/subscriptionGroups?limit=10`)).data.find((g) => g.attributes.referenceName === 'Gameucate Plus');
console.log('Group', group?.id);
const mode = process.argv[2], dir = process.argv[3];
const subsNow = async () => group ? (await api('GET', `/v1/subscriptionGroups/${group.id}/subscriptions?limit=20`)).data : [];
const territories = async () => (await all('/v1/territories?limit=200')).map((t) => t.id);

if (mode === 'subs') {
  await step('group localization', async () => {
    const have = (await api('GET', `/v1/subscriptionGroups/${group.id}/subscriptionGroupLocalizations`)).data;
    if (have.some((l) => l.attributes.locale === 'en-US')) return 'already';
    await api('POST', '/v1/subscriptionGroupLocalizations', { data: { type: 'subscriptionGroupLocalizations', attributes: { locale: 'en-US', name: 'Gameucate Plus' }, relationships: { subscriptionGroup: rel('subscriptionGroups', group.id) } } });
  });
  const terr = await territories();
  for (const S of SUBS) {
    let sub = (await subsNow()).find((s) => s.attributes.productId === S.productId);
    await step(`${S.productId}: product`, async () => {
      if (sub) { await patch('subscriptions', sub.id, { reviewNote: NOTES.slice(0, 4000), familySharable: false }); return 'exists ' + sub.id; }
      sub = (await api('POST', '/v1/subscriptions', { data: { type: 'subscriptions', attributes: { name: S.name, productId: S.productId, subscriptionPeriod: S.period,
        familySharable: false, groupLevel: S.level, reviewNote: NOTES.slice(0, 4000) }, relationships: { group: rel('subscriptionGroups', group.id) } } })).data;
      return 'created ' + sub.id;
    });
    if (!sub) continue;
    await step(`${S.productId}: en-US name and description`, async () => {
      const have = (await api('GET', `/v1/subscriptions/${sub.id}/subscriptionLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
      if (have) return patch('subscriptionLocalizations', have.id, { name: S.name, description: S.desc });
      await api('POST', '/v1/subscriptionLocalizations', { data: { type: 'subscriptionLocalizations', attributes: { locale: 'en-US', name: S.name, description: S.desc }, relationships: { subscription: rel('subscriptions', sub.id) } } });
    });
    await step(`${S.productId}: all territories`, async () => {
      await api('POST', '/v1/subscriptionAvailabilities', { data: { type: 'subscriptionAvailabilities', attributes: { availableInNewTerritories: true },
        relationships: { subscription: rel('subscriptions', sub.id), availableTerritories: { data: terr.map((id) => ({ type: 'territories', id })) } } } });
      return terr.length + ' territories';
    });
    await step(`${S.productId}: price $${S.price} (USA) + Apple's equalized prices`, async () => {
      const usa = (await all(`/v1/subscriptions/${sub.id}/pricePoints?filter[territory]=USA&limit=200`)).find((p) => p.attributes.customerPrice === S.price);
      if (!usa) throw new Error('no USA price point ' + S.price);
      const eq = await all(`/v1/subscriptionPricePoints/${usa.id}/equalizations?limit=200&include=territory`);
      const pts = [{ id: usa.id, t: 'USA' }, ...eq.map((p) => ({ id: p.id, t: p.relationships?.territory?.data?.id })).filter((p) => p.t && p.t !== 'USA')];
      const errs = await pool(pts, 6, (p) => api('POST', '/v1/subscriptionPrices', { data: { type: 'subscriptionPrices', attributes: { startDate: null, preserveCurrentPrice: false },
        relationships: { subscription: rel('subscriptions', sub.id), subscriptionPricePoint: rel('subscriptionPricePoints', p.id), territory: rel('territories', p.t) } } }));
      const real = errs.filter((e) => !/already|exists|conflict|409/i.test(e));
      if (real.length > pts.length / 4) throw new Error(`${real.length} of ${pts.length} failed: ${real[0]}`);
      return `${pts.length - real.length} of ${pts.length} territories${real.length ? '; first error ' + real[0].slice(0, 200) : ''}`;
    });
    await step(`${S.productId}: 7-day free trial for new subscribers`, async () => {
      const have = new Set((await all(`/v1/subscriptions/${sub.id}/introductoryOffers?limit=200&include=territory`)).map((o) => o.relationships?.territory?.data?.id));
      const todo = terr.filter((t) => !have.has(t));
      const errs = await pool(todo, 6, (t) => api('POST', '/v1/subscriptionIntroductoryOffers', { data: { type: 'subscriptionIntroductoryOffers',
        attributes: { duration: 'ONE_WEEK', offerMode: 'FREE_TRIAL', numberOfPeriods: 1, startDate: null, endDate: null },
        relationships: { subscription: rel('subscriptions', sub.id), territory: rel('territories', t) } } }));
      if (errs.length > todo.length / 4) throw new Error(`${errs.length} of ${todo.length} failed: ${errs[0]}`);
      return `${todo.length - errs.length} new, ${have.size} already${errs.length ? '; first error ' + errs[0].slice(0, 200) : ''}`;
    });
    const shot = dir && join(dir, 'review', 'paywall.png');
    if (shot && existsSync(shot)) await step(`${S.productId}: review screenshot`, async () => {
      try { const old = (await api('GET', `/v1/subscriptions/${sub.id}/appStoreReviewScreenshot`)).data; if (old) return 'already'; } catch {}
      return upload('subscriptionAppStoreReviewScreenshots', 'subscription', 'subscriptions', sub.id, shot);
    });
  }
} else if (mode === 'setup' || mode === 'age' || mode === 'text') {
  const infos = (await api('GET', `/v1/apps/${app.id}/appInfos`)).data;
  const info = infos.find((i) => !['READY_FOR_SALE', 'READY_FOR_DISTRIBUTION'].includes(i.attributes.appStoreState ?? i.attributes.state)) || infos[0];
  await step('age rating ' + RATING, async () => {
    const ard = (await api('GET', `/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
    try { await patch('ageRatingDeclarations', ard.id, AGE); return 'all fields'; }
    catch (e) {
      console.log('  full set refused:', e.message.slice(0, 300)); const done = [];
      for (const [k, v] of Object.entries(AGE)) { try { await patch('ageRatingDeclarations', ard.id, { [k]: v }); done.push(k); } catch (e2) { console.log('  skip', k, e2.message.slice(0, 160)); } }
      return 'set ' + done.length + ' fields';
    }
  });
  if (mode === 'text') await step('subscription review notes', async () => {
    for (const s of await subsNow()) await patch('subscriptions', s.id, { reviewNote: NOTES.slice(0, 4000) });
  });
  if (mode === 'setup' || mode === 'text') {
    await step('categories: Education + Games/Educational', async () => {
      const gsub = (await api('GET', '/v1/appCategories/GAMES/subcategories?limit=50')).data.find((c) => /EDUCATION/.test(c.id));
      await patch('appInfos', info.id, undefined, { primaryCategory: rel('appCategories', 'EDUCATION'), secondaryCategory: rel('appCategories', 'GAMES'),
        ...(gsub ? { secondarySubcategoryOne: rel('appCategories', gsub.id) } : {}) });
      return gsub?.id;
    });
    await step('subtitle + privacy policy URL', async () => {
      const loc = (await api('GET', `/v1/appInfos/${info.id}/appInfoLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
      await patch('appInfoLocalizations', loc.id, { subtitle: 'Learn by playing', privacyPolicyUrl: 'https://gameucate.app/privacy/' });
    });
    await step('content rights', () => patch('apps', app.id, { contentRightsDeclaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' }));
    await step('version text: description, keywords, URLs, copyright', async () => {
      await patch('appStoreVersions', ver.id, { copyright: '2026 BIRCO, Inc.' });
      const loc = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
      await patch('appStoreVersionLocalizations', loc.id, { description: DESC, keywords: 'learning,math,reading,science,homework,flashcards,spanish,quiz,school,education,study,test prep',
        supportUrl: 'https://gameucate.app/support/', marketingUrl: 'https://gameucate.app', promotionalText: 'Practice by playing. Gameucate Plus unlocks learning activities; see the store for eligible introductory offers.' });
    });
    for (const [folder, type] of [['iphone', 'APP_IPHONE_67'], ['ipad', 'APP_IPAD_PRO_3GEN_129']]) {
      const d = dir && join(dir, folder);
      if (!d || !existsSync(d)) { console.log('SKIP screenshots', folder); continue; }
      await step(`screenshots ${folder}`, async () => {
        const loc = (await api('GET', `/v1/appStoreVersions/${ver.id}/appStoreVersionLocalizations`)).data.find((l) => l.attributes.locale === 'en-US');
        const files = readdirSync(d).filter((f) => f.endsWith('.png')).sort().slice(0, 10);
        let set = (await api('GET', `/v1/appStoreVersionLocalizations/${loc.id}/appScreenshotSets`)).data.find((s) => s.attributes.screenshotDisplayType === type);
        if (!set) set = (await api('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: type }, relationships: { appStoreVersionLocalization: rel('appStoreVersionLocalizations', loc.id) } } })).data;
        for (const old of (await api('GET', `/v1/appScreenshotSets/${set.id}/appScreenshots`)).data) await api('DELETE', `/v1/appScreenshots/${old.id}`);
        for (const f of files) await upload('appScreenshots', 'appScreenshotSet', 'appScreenshotSets', set.id, join(d, f));
        return files.length + ' uploaded';
      });
    }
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
        included: terr.map((t, i) => ({ type: 'territoryAvailabilities', id: '${t' + i + '}', attributes: { available: true }, relationships: { territory: rel('territories', t) } })) });
      return terr.length + ' territories';
    });
    await step('attach newest build', async () => {
      const builds = (await api('GET', `/v1/builds?filter[app]=${app.id}&filter[processingState]=VALID&sort=-uploadedDate&limit=5`)).data;
      if (!builds.length) throw new Error('no processed build yet');
      try { await patch('builds', builds[0].id, { usesNonExemptEncryption: false }); } catch (e) { console.log('  encryption flag:', e.message.slice(0, 160)); }
      await patch('appStoreVersions', ver.id, undefined, { build: rel('builds', builds[0].id) });
      return 'build ' + builds[0].attributes.version;
    });
  }
} else if (mode === 'build') {
  // Attach only the newest processed build; leaves territories and listing as they are (setup resets territories).
  await step('attach newest build', async () => {
    const builds = (await api('GET', `/v1/builds?filter[app]=${app.id}&filter[processingState]=VALID&sort=-uploadedDate&limit=5`)).data;
    if (!builds.length) throw new Error('no processed build yet');
    try { await patch('builds', builds[0].id, { usesNonExemptEncryption: false }); } catch (e) { console.log('  encryption flag:', e.message.slice(0, 160)); }
    await patch('appStoreVersions', ver.id, undefined, { build: rel('builds', builds[0].id) });
    return 'build ' + builds[0].attributes.version;
  });
} else if (mode === 'status') {
  const builds = (await api('GET', `/v1/builds?filter[app]=${app.id}&sort=-uploadedDate&limit=5`)).data;
  for (const b of builds) console.log('build', b.attributes.version, b.attributes.processingState, b.attributes.uploadedDate);
  for (const s of await subsNow()) console.log('sub', s.attributes.productId, s.attributes.state);
} else if (mode === 'submit') {
  for (const s of await subsNow()) await step(`${s.attributes.productId} with this version`, async () => {
    if (!['READY_TO_SUBMIT', 'MISSING_METADATA'].includes(s.attributes.state)) return 'state ' + s.attributes.state;
    await api('POST', '/v1/subscriptionSubmissions', { data: { type: 'subscriptionSubmissions', relationships: { subscription: rel('subscriptions', s.id) } } });
  });
  await step('send the version for App Review', async () => {
    let sub = (await api('GET', `/v1/reviewSubmissions?filter[app]=${app.id}&filter[state]=READY_FOR_REVIEW&limit=5`)).data[0];
    if (!sub) sub = (await api('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: rel('apps', app.id) } } })).data;
    try { await api('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: rel('reviewSubmissions', sub.id), appStoreVersion: rel('appStoreVersions', ver.id) } } }); } catch (e) { console.log('  item:', e.message.slice(0, 300)); }
    await patch('reviewSubmissions', sub.id, { submitted: true });
    return 'submission ' + sub.id;
  });
}
console.log(bad ? `DONE with ${bad} failures` : 'DONE');
process.exit(bad ? 1 : 0);
