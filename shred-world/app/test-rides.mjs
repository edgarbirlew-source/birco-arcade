// node test-rides.mjs <adb> <folder for pictures>: rides in the real app on an emulator and checks what comes after each ride:
// nothing after the first, AdMob's test ad after the second, and a BIRCO card once AdMob has none. Needs a build with web debugging on.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [adb, out] = process.argv.slice(2), APP = 'com.birco.shredworld', wait = (s) => new Promise((r) => setTimeout(r, s * 1000));
const sh = (...a) => execFileSync(adb, a, { timeout: 60000, maxBuffer: 3e7 }), picture = (n) => { try { writeFileSync(`${out}/${n}.png`, sh('exec-out', 'screencap', '-p')); } catch { console.log(`::warning::no picture ${n}`); } };
const t0 = Date.now(), log = (...a) => console.log(`${Math.round((Date.now() - t0) / 1000)} s`, ...a);
sh('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${String(sh('shell', 'pidof', APP)).trim()}`);
const page = (await (await fetch('http://127.0.0.1:9333/json')).json()).find((p) => p.type === 'page' && p.url.startsWith('https://localhost'));
const ws = new WebSocket(page.webSocketDebuggerUrl), open = new Map(); let id = 0;
await new Promise((done, no) => { ws.onopen = done; ws.onerror = no; });
ws.onmessage = (m) => { const d = JSON.parse(m.data); open.get(d.id)?.(d); open.delete(d.id); };
/** Runs a line in the game. While a full-screen ad is open the game sleeps, so no answer is an answer too. */
const js = (expression) => Promise.race([new Promise((done) => { open.set(++id, (d) => done(d.result?.result?.value)); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression } })); }), wait(20).then(() => undefined)]);
const google = () => /topResumedActivity.*AdActivity/.test(String(sh('shell', 'dumpsys', 'activity', 'activities')));
const until = async (what, f, s) => { for (const end = Date.now() + s * 1000; Date.now() < end; await wait(2)) { const x = await f(); if (x) return x; } throw new Error(`waited ${s} s for ${what}; screen ${await js('document.body.dataset.screen')}`); };
const screen = (name) => until(name, async () => (await js('document.body.dataset.screen')) === name, 90);

async function ride(button) {
  await js(`document.getElementById('${button}').click()`); await screen('play'); log('riding');
  const end = await until('the end of the ride', async () => (google() ? 'google' : await js("document.querySelector('.bc') ? 'card' : document.body.dataset.screen === 'panel' ? 'results' : ''")), 840);
  log('after the ride:', end); return end;
}
const must = (got, want) => { if (got !== want) throw new Error(`expected ${want}, got ${got}`); };
try {
  await js("document.getElementById('play').click()"); await screen('map');
  must(await ride('map-ride'), 'results'); await wait(3); picture('android-results');
  must(await ride('panel-main'), 'google'); const shown = Date.now(); await wait(12); picture('android-between');
  await until('the ad to close', async () => { sh('shell', 'input', 'keyevent', '4'); await wait(4); return !google(); }, 90); await screen('panel'); log('back at the results');
  await js('window.BircoStore.ads.google = async () => false'); // from here on AdMob has no ad to give
  let end; do end = await ride('panel-main'); while (end === 'results' && Date.now() - shown < 400000);
  must(end, 'card'); await wait(2); picture('android-card');
  await js("document.querySelector('.bc .go').click()"); await wait(2); picture('android-grownup'); must(await js("document.querySelector('.bc h2').textContent"), 'Ask a grown-up');
  await js("document.querySelector('.bc .x').click()"); await screen('panel'); must(await js("String(Boolean(document.querySelector('.bc')))"), 'false');
  log('rides ok');
} catch (e) { picture('android-rides-failed'); console.log(`::error::${e.message}`); process.exitCode = 1; }
ws.close();
