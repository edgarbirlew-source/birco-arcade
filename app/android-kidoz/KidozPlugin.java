package com.birco.arcade.drive;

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
 * Blast Buggies kid-safe bottom banner (Edgar 2026-12-11), same Kidoz setup as Gameucate IQ and Smash Yard, banner only.
 * The game page (birco/banner.js + adAllowed() in index.html) decides WHEN: main menu and results only, never in a round,
 * Online VS, a pop-up or the Full Game sheet. Keys come from BuildConfig (CI secrets KIDOZ_PUBLISHER_ID / KIDOZ_SECURITY_TOKEN);
 * with no keys or the switch off, init answers enabled:false and nothing loads.
 */
@CapacitorPlugin(name = "Kidoz")
public class KidozPlugin extends Plugin {
    private boolean ready = false;
    private KidozBannerView banner;

    private static boolean configured() {
        return BuildConfig.KIDOZ_ADS && !BuildConfig.KIDOZ_PUBLISHER_ID.isEmpty() && !BuildConfig.KIDOZ_SECURITY_TOKEN.isEmpty();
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

    @PluginMethod
    public void hideBanner(PluginCall call) {
        getActivity().runOnUiThread(() -> { if (banner != null) banner.close(); call.resolve(); });
    }
}
