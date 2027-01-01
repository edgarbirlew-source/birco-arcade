#!/usr/bin/env bash
# Says whether ads loaded in an app that ran on an Android emulator, from its log (the "BircoAds:" lines of birco/native/monetize.js).
# It warns and never fails the build: a new ad unit can be empty for a while, and that must not block a release.
# Usage: bash ci/check-ads.sh logcat.txt
log=${1:?usage: check-ads.sh logcat.txt}
lines=$(grep -o "BircoAds: .*" "$log" | tr -d '\r')
echo "${lines:-no BircoAds lines in the log}"
warn(){ echo "::warning title=Ads::$1"; }
last=$(grep -E "BircoAds: (start failed|consent)" <<<"$lines" | tail -1)
if [ -z "$lines" ]; then warn "The app never tried to start ads."
elif [[ $last == *"start failed"* ]]; then warn "No ads: Google's ad start failed (${last##* s: }). If it says no form is configured, this app needs a privacy message in AdMob."
elif [[ $last == *"no ads allowed"* ]]; then warn "No ads: Google's consent check did not allow them."
else
  for kind in "rewarded" "between-levels"; do
    if grep -q "$kind ad loaded" <<<"$lines"; then echo "OK: a $kind ad loaded"
    elif bad=$(grep "$kind ad failed to load: " <<<"$lines"); then bad=$(tail -1 <<<"$bad"); warn "No $kind ad loaded: ${bad#*to load: }"
    fi
  done
  grep -q "ad loaded" <<<"$lines" || warn "No ad loaded at all."
fi
exit 0
