// Smash Yard Google Play API helper. MODE from store/PLAY_MODE.txt: probe | icon | release
// probe: read-only (tracks, listing icon). icon: replace the listing icon with smash-yard/app/store/play-icon-512.png.
// release: upload store/play-release/smash-yard-signed.aab to production at 100% (file must exist on the branch).
import { createSign } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
const PKG = 'com.birco.smashyard';
const MODE = readFileSync('store/PLAY_MODE.txt', 'utf8').trim();
const sa = JSON.parse(process.env.PLAY_SERVICE_ACCOUNT_JSON || '{}');
const out = { mode: MODE, at: new Date().toISOString(), hasKey: !!sa.client_email };
const b64u = (b) => Buffer.from(b).toString('base64url');
async function token() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const c = b64u(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const s = createSign('RSA-SHA256'); s.update(`${h}.${c}`);
  const jwt = `${h}.${c}.${b64u(s.sign(sa.private_key))}`;
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}` });
  const j = await r.json(); if (!j.access_token) throw new Error('token: ' + JSON.stringify(j)); return j.access_token;
}
let T;
async function api(method, path, body, raw) {
  const base = raw ? 'https://androidpublisher.googleapis.com/upload/androidpublisher/v3/applications/' : 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/';
  const r = await fetch(base + PKG + path, { method, headers: { authorization: 'Bearer ' + T, ...(raw ? { 'content-type': raw } : body ? { 'content-type': 'application/json' } : {}) }, body: raw ? body : body ? JSON.stringify(body) : undefined });
  const t = await r.text(); let j; try { j = JSON.parse(t); } catch { j = t; }
  return r.ok ? j : { error: r.status, detail: j?.error?.message ?? j };
}
try {
  T = await token();
  const e = await api('POST', '/edits', {}); if (e.error) throw new Error('edit: ' + JSON.stringify(e));
  const E = `/edits/${e.id}`;
  out.tracks = (await api('GET', `${E}/tracks`)).tracks?.map(t => ({ track: t.track, releases: t.releases?.map(r => ({ status: r.status, codes: r.versionCodes, name: r.name })) }));
  out.iconBefore = await api('GET', `${E}/listings/en-US/icon`);
  if (MODE === 'icon') {
    await api('DELETE', `${E}/listings/en-US/icon`);
    out.upload = await api('POST', `${E}/listings/en-US/icon?uploadType=media`, readFileSync('smash-yard/app/store/play-icon-512.png'), 'image/png');
  }
  if (MODE === 'release') {
    const f = 'store/play-release/smash-yard-signed.aab';
    if (!existsSync(f)) throw new Error('no ' + f);
    const b = await api('POST', `${E}/bundles?uploadType=media`, readFileSync(f), 'application/octet-stream');
    out.bundle = b.error ? b : { versionCode: b.versionCode, sha256: b.sha256 };
    if (!b.error) {
      out.track = await api('PUT', `${E}/tracks/production`, { track: 'production', releases: [{ name: readFileSync('store/play-release/RELEASE_NAME.txt', 'utf8').trim(), versionCodes: [String(b.versionCode)], status: 'completed', releaseNotes: [{ language: 'en-US', text: 'New Smash Yard app icon.' }] }] });
    }
  }
  out.commit = MODE === 'probe' ? await api('DELETE', E) : await api('POST', `${E}:commit`);
} catch (err) { out.fatal = String(err.message || err); }
console.log(JSON.stringify(out, null, 2));
