// iPhone side of the game's ad bridge (car-game src/ads.js): window.CCCAds, answered with window.__cgAd(event, json).
// Same rules as the Android app: 13+ audience, not child-directed, ads rated Teen or below, Google's consent form where the
// law needs it, then Apple's tracking question. No banner on iPhone: it would cover the game's buttons.
import { Capacitor } from '@capacitor/core';
import { StatusBar } from '@capacitor/status-bar';
import { AdMob, InterstitialAdPluginEvents, RewardAdPluginEvents, AdmobConsentStatus, MaxAdContentRating } from '@capacitor-community/admob';
import cfg from '../monetization.json';

if (Capacitor.isNativePlatform()) {
  const ids = cfg.admob.ios;
  const send = (ev, d = {}) => window.__cgAd && window.__cgAd(ev, JSON.stringify(d));
  let ready = false, privacy = false, inter = null, reward = null;
  const loadInter = () => { inter = AdMob.prepareInterstitial({ adId: ids.interstitial }).then(() => true, () => { inter = null; setTimeout(loadInter, 60000); return false; }); };
  const loadReward = () => { reward = AdMob.prepareRewardVideoAd({ adId: ids.rewarded }).then(() => true, () => { reward = null; setTimeout(loadReward, 60000); return false; }); };
  const on = (e, f) => AdMob.addListener(e, f);
  on(InterstitialAdPluginEvents.Showed, () => send('interstitial', { state: 'shown' }));
  on(InterstitialAdPluginEvents.Dismissed, () => { send('interstitial', { state: 'closed' }); loadInter(); });
  on(InterstitialAdPluginEvents.FailedToShow, () => { send('interstitial', { state: 'failed' }); loadInter(); });
  on(RewardAdPluginEvents.Showed, () => send('rewarded', { state: 'shown' }));
  on(RewardAdPluginEvents.Rewarded, () => send('reward', { amount: 1 }));
  on(RewardAdPluginEvents.Dismissed, () => { send('rewarded', { state: 'closed' }); loadReward(); });
  on(RewardAdPluginEvents.FailedToShow, () => { send('rewarded', { state: 'failed' }); loadReward(); });

  window.CCCAds = {
    info: () => JSON.stringify({ native: true, platform: 'ios', test: false, privacy, audience: '13+' }),
    banner: () => {},
    interstitial: async () => { if (!ready || !inter || !(await inter)) return send('interstitial', { state: 'failed' }); inter = null; AdMob.showInterstitial().catch(() => { send('interstitial', { state: 'failed' }); loadInter(); }); },
    rewarded: async () => { if (!ready || !reward || !(await reward)) return send('rewarded', { state: 'failed' }); reward = null; AdMob.showRewardVideoAd().catch(() => { send('rewarded', { state: 'failed' }); loadReward(); }); },
    privacy: () => AdMob.showPrivacyOptionsForm().catch(() => {}),
  };

  const start = async () => {
    try {
      let info = await AdMob.requestConsentInfo({ tagForUnderAgeOfConsent: false });
      if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) info = await AdMob.showConsentForm();
      privacy = info.privacyOptionsRequirementStatus === 'REQUIRED';
      const btn = document.getElementById('adPrivacy');
      if (privacy && btn) { btn.style.display = ''; btn.onclick = () => window.CCCAds.privacy(); }
      if (!info.canRequestAds) return;
      const t = await AdMob.trackingAuthorizationStatus().catch(() => null);
      if (t && t.status === 'notDetermined') await AdMob.requestTrackingAuthorization().catch(() => {});
      await AdMob.initialize({ tagForChildDirectedTreatment: false, tagForUnderAgeOfConsent: false, maxAdContentRating: MaxAdContentRating.Teen });
      ready = true; loadInter(); loadReward();
    } catch (e) { console.warn('ads off', e && e.message); }
  };
  StatusBar.hide().catch(() => {});
  addEventListener('load', () => setTimeout(start, 1500)); // after the game is on screen, so Apple's question is seen
}
