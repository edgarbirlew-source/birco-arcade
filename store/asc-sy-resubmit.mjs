// Smash Yard 1.0: attach review video, update review notes, resubmit. STAGE=probe|submit (from store/STAGE.txt)
import { createSign, createPrivateKey, createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
const { ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 } = process.env;
const STAGE = readFileSync('store/STAGE.txt', 'utf8').trim();
const VIDEO = '/tmp/video.mp4', VIDEO_NAME = 'SmashYard_iPhone_screen_recording.mp4';
const VIDEO_LINK = 'https://drive.google.com/file/d/1baWS9aQwx-54gpPZqR_DANZ5LgmxXB0m/view';
const APP = '6835434236', SUB = 'b267cdf6-dd4a-411b-bdb0-52f3d159b2ee';
const b64u = (b) => Buffer.from(b).toString('base64url');
function token(){ const now=Math.floor(Date.now()/1000);
  const head=b64u(JSON.stringify({alg:'ES256',kid:ASC_KEY_ID,typ:'JWT'}));
  const body=b64u(JSON.stringify({iss:ASC_ISSUER_ID,iat:now,exp:now+900,aud:'appstoreconnect-v1'}));
  const s=createSign('SHA256'); s.update(`${head}.${body}`);
  return `${head}.${body}.${b64u(s.sign({key:createPrivateKey(ASC_KEY_P8),dsaEncoding:'ieee-p1363'}))}`; }
async function api(method, path, body){
  const r = await fetch('https://api.appstoreconnect.apple.com'+path, {method, headers:{authorization:'Bearer '+token(),'content-type':'application/json'}, body: body?JSON.stringify(body):undefined});
  const j = await r.json().catch(()=>({}));
  return r.ok ? j : {error:r.status, detail:j.errors}; }
const out = { stage: STAGE, at: new Date().toISOString() };
const v = await api('GET', `/v1/apps/${APP}/appStoreVersions?filter[versionString]=1.0&include=appStoreReviewDetail`);
const ver = v.data?.[0]; out.version = ver && { id: ver.id, state: ver.attributes.appStoreState ?? ver.attributes.appVersionState };
const rd = v.included?.find(x=>x.type==='appStoreReviewDetails'); out.reviewDetailId = rd?.id; out.notesBefore = rd?.attributes?.notes;
if (rd) { const a = await api('GET', `/v1/appStoreReviewDetails/${rd.id}/appStoreReviewAttachments`); out.attachments = a.data?.map(x=>({id:x.id,...x.attributes})) ?? a; }
const s = await api('GET', `/v1/reviewSubmissions/${SUB}?include=items`);
out.submission = s.data ? { state: s.data.attributes.state, items: s.included?.map(i=>({id:i.id,state:i.attributes.state})) } : s;
if (STAGE === 'submit' && rd) {
  const buf = readFileSync(VIDEO); const size = statSync(VIDEO).size;
  const res = await api('POST', '/v1/appStoreReviewAttachments', { data: { type:'appStoreReviewAttachments', attributes:{ fileName: VIDEO_NAME, fileSize: size }, relationships:{ appStoreReviewDetail:{ data:{ type:'appStoreReviewDetails', id: rd.id } } } } });
  out.reserve = res.error ? res : { id: res.data.id, ops: res.data.attributes.uploadOperations?.length };
  if (res.data) {
    for (const op of res.data.attributes.uploadOperations) {
      const h = Object.fromEntries((op.requestHeaders||[]).map(x=>[x.name,x.value]));
      const r = await fetch(op.url, { method: op.method, headers: h, body: buf.subarray(op.offset, op.offset+op.length) });
      if (!r.ok) { out.uploadError = `${r.status} ${await r.text()}`; break; }
    }
    if (!out.uploadError) {
      const md5 = createHash('md5').update(buf).digest('hex');
      const c = await api('PATCH', `/v1/appStoreReviewAttachments/${res.data.id}`, { data:{ type:'appStoreReviewAttachments', id: res.data.id, attributes:{ uploaded:true, sourceFileChecksum: md5 } } });
      out.commit = c.error ? c : c.data.attributes.assetDeliveryState;
    }
  }
  const notes = (rd.attributes.notes||'').replace(/VIDEO_LINK_PENDING/g, `${VIDEO_LINK} (also attached to this review as ${VIDEO_NAME})`);
  const n = await api('PATCH', `/v1/appStoreReviewDetails/${rd.id}`, { data:{ type:'appStoreReviewDetails', id: rd.id, attributes:{ notes } } });
  out.notesAfter = n.error ? n : n.data.attributes.notes;
  if (!out.uploadError && !n.error) {
    const sub = await api('PATCH', `/v1/reviewSubmissions/${SUB}`, { data:{ type:'reviewSubmissions', id: SUB, attributes:{ submitted:true } } });
    out.resubmit = sub.error ? sub : sub.data.attributes.state;
  }
}
if (STAGE === 'resubmit') {
  out.resolve = [];
  for (const i of (s.included||[]).filter(i=>i.attributes.state==='REJECTED')) {
    const r = await api('PATCH', `/v1/reviewSubmissionItems/${i.id}`, { data:{ type:'reviewSubmissionItems', id:i.id, attributes:{ resolved:true } } });
    out.resolve.push(r.error ? r : r.data.attributes);
  }
  const sub = await api('PATCH', `/v1/reviewSubmissions/${SUB}`, { data:{ type:'reviewSubmissions', id: SUB, attributes:{ submitted:true } } });
  out.resubmit = sub.error ? sub : sub.data.attributes.state;
  const s2 = await api('GET', `/v1/reviewSubmissions/${SUB}?include=items`);
  out.after = s2.data ? { state: s2.data.attributes.state, items: s2.included?.map(i=>({id:i.id,state:i.attributes.state})) } : s2;
}
if (STAGE === 'v101' && rd) {
  const NEWV = '1.0.1', BUILD = '114';
  const bl = await api('GET', `/v1/builds?filter[app]=${APP}&filter[version]=${BUILD}&filter[preReleaseVersion.version]=${NEWV}`);
  const build = bl.data?.[0]; out.build = build ? { id: build.id, state: build.attributes.processingState } : bl;
  const vs = await api('GET', `/v1/apps/${APP}/appStoreVersions?filter[versionString]=${NEWV}`);
  let nv = vs.data?.[0];
  if (!nv) { const c = await api('POST', '/v1/appStoreVersions', { data: { type: 'appStoreVersions', attributes: { platform: 'IOS', versionString: NEWV, releaseType: 'AFTER_APPROVAL' }, relationships: { app: { data: { type: 'apps', id: APP } } } } }); out.createVersion = c.error ? c : 'ok'; nv = c.data; }
  out.newVersion = nv && { id: nv.id, state: nv.attributes.appStoreState };
  if (nv && build?.attributes?.processingState === 'VALID' && ['PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED','REJECTED'].includes(nv.attributes.appStoreState)) {
    out.attach = await api('PATCH', `/v1/appStoreVersions/${nv.id}/relationships/build`, { data: { type: 'builds', id: build.id } });
    const locs = await api('GET', `/v1/appStoreVersions/${nv.id}/appStoreVersionLocalizations`);
    out.locs = [];
    for (const l of locs.data || []) { const r = await api('PATCH', `/v1/appStoreVersionLocalizations/${l.id}`, { data: { type: 'appStoreVersionLocalizations', id: l.id, attributes: { whatsNew: 'A brand-new Smash Yard app icon.' } } }); out.locs.push(l.attributes.locale + ':' + (r.error ? JSON.stringify(r.detail) : 'ok')); }
    const o = rd.attributes;
    const attrs = { contactFirstName: o.contactFirstName, contactLastName: o.contactLastName, contactPhone: o.contactPhone, contactEmail: o.contactEmail, demoAccountRequired: false, notes: (o.notes || '').replace(', $2.99)', ')') };
    const cur = (await api('GET', `/v1/appStoreVersions/${nv.id}/appStoreReviewDetail`)).data;
    const c = cur ? await api('PATCH', `/v1/appStoreReviewDetails/${cur.id}`, { data: { type: 'appStoreReviewDetails', id: cur.id, attributes: attrs } })
                  : await api('POST', '/v1/appStoreReviewDetails', { data: { type: 'appStoreReviewDetails', attributes: attrs, relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: nv.id } } } } });
    out.reviewDetail = c.error ? c : 'ok';
    const sub = await api('POST', '/v1/reviewSubmissions', { data: { type: 'reviewSubmissions', attributes: { platform: 'IOS' }, relationships: { app: { data: { type: 'apps', id: APP } } } } });
    out.sub = sub.error ? sub : sub.data.id;
    if (sub.data) {
      const it = await api('POST', '/v1/reviewSubmissionItems', { data: { type: 'reviewSubmissionItems', relationships: { reviewSubmission: { data: { type: 'reviewSubmissions', id: sub.data.id } }, appStoreVersion: { data: { type: 'appStoreVersions', id: nv.id } } } } });
      out.item = it.error ? it : 'ok';
      if (!it.error) { const s2 = await api('PATCH', `/v1/reviewSubmissions/${sub.data.id}`, { data: { type: 'reviewSubmissions', id: sub.data.id, attributes: { submitted: true } } }); out.submitted = s2.error ? s2 : s2.data.attributes.state; }
    }
  }
}
try {
  const v1 = await api('GET', `/v1/appStoreVersions/39b8d2ef-a6c4-4eee-88c4-5acedbddfa22`);
  const s1 = await api('GET', `/v1/reviewSubmissions/9bde6889-4ed8-4c73-a6ad-789ce8529e48`);
  out.v101 = { versionState: v1?.data?.attributes?.appStoreState || v1?.data?.attributes?.appVersionState, submissionState: s1?.data?.attributes?.state };
} catch (e) { out.v101 = { error: String(e).slice(0, 300) }; }
console.log(JSON.stringify(out, null, 2));
