package com.birco.knockoutzoo;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import net.kidoz.ads.banner.KidozBannerAdCallback;
import net.kidoz.ads.banner.KidozBannerView;
import net.kidoz.sdk.Kidoz;
import net.kidoz.sdk.KidozError;
import net.kidoz.sdk.KidozInitializationListener;

/**
 * Kids-only Kidoz bottom banner for Knockout Zoo (Edgar 2026-12-12: kids apps get kids ads only, same setup as Gameucate).
 * BANNER ONLY: no interstitial, no video. The shared BIRCO module (birco-growth.js) decides WHEN: menus + results only,
 * never in a fight, the shop, the lobbies or a purchase sheet. Keys come from BuildConfig (CI secrets); with no keys or
 * KOZ_BANNER_ADS off, init answers enabled:false and nothing loads.
 */
@CapacitorPlugin(name = "Kidoz")
public class KidozPlugin extends Plugin {
    private boolean ready = false;
    private KidozBannerView banner;

    private static boolean configured() {
        return BuildConfig.KOZ_BANNER_ADS && !BuildConfig.KIDOZ_PUBLISHER_ID.isEmpty() && !BuildConfig.KIDOZ_SECURITY_TOKEN.isEmpty();
    }

    private static JSObject enabled(boolean on) { JSObject r = new JSObject(); r.put("enabled", on); return r; }

    @PluginMethod
    public void init(PluginCall call) {
        if (!configured()) { call.resolve(enabled(false)); return; }
        if (ready) { call.resolve(enabled(true)); return; }
        getActivity().runOnUiThread(() -> Kidoz.initialize(getActivity(), BuildConfig.KIDOZ_PUBLISHER_ID, BuildConfig.KIDOZ_SECURITY_TOKEN,
            new KidozInitializationListener() {
                @Override public void onInitSuccess() { ready = true; call.resolve(enabled(true)); }
                @Override public void onInitError(KidozError error) { ready = false; call.resolve(enabled(false)); }
            }));
    }

    @PluginMethod
    public void showBanner(PluginCall call) {
        if (!ready) { call.resolve(); return; }
        getActivity().runOnUiThread(() -> {
            if (banner == null) {
                banner = new KidozBannerView(getActivity());
                banner.setBannerPosition(KidozBannerView.Position.BOTTOM_CENTER);
                banner.setBannerCallback(new KidozBannerAdCallback() {
                    @Override public void onAdLoaded() { }
                    @Override public void onAdFailedToLoad(KidozError error) { }
                    @Override public void onAdShown() { notifyListeners("banner", enabled(true)); }
                    @Override public void onAdFailedToShow(KidozError error) { notifyListeners("banner", enabled(false)); }
                    @Override public void onAdImpression() { }
                    @Override public void onAdClosed() { notifyListeners("banner", enabled(false)); }
                });
            }
            banner.load();
            call.resolve();
        });
    }

    // close() takes the banner off screen and stops it, so nothing loads while a game screen is up
    @PluginMethod
    public void hideBanner(PluginCall call) {
        getActivity().runOnUiThread(() -> { if (banner != null) banner.close(); call.resolve(); });
    }
}
