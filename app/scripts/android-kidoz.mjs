// Adds the Kidoz kid-safe bottom banner to the generated Android project (run after `npx cap sync android`).
// Same setup as Gameucate IQ, Smash Yard and Knockout Zoo. Only runs when the build switch BB_BANNER_ADS is "on";
// otherwise the app carries no banner SDK at all. Keys come from the build environment (GitHub secrets
// KIDOZ_PUBLISHER_ID, KIDOZ_SECURITY_TOKEN), never from git. usage (from app/): node scripts/android-kidoz.mjs
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

if (process.env.BB_BANNER_ADS !== 'on') { console.log('BB_BANNER_ADS is not on: no banner SDK in this build'); process.exit(0); }
const JAVA = 'android/app/src/main/java/com/birco/arcade/drive';
copyFileSync('android-kidoz/KidozPlugin.java', `${JAVA}/KidozPlugin.java`);
writeFileSync(`${JAVA}/MainActivity.java`, `package com.birco.arcade.drive;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KidozPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
`);
const gradle = 'android/app/build.gradle';
writeFileSync(gradle, readFileSync(gradle, 'utf8') + `
// Kidoz kid-safe banner (scripts/android-kidoz.mjs). Keys only from the build environment.
android {
    buildFeatures { buildConfig true }
    defaultConfig {
        buildConfigField "String", "KIDOZ_PUBLISHER_ID", "\\"\${System.getenv('KIDOZ_PUBLISHER_ID') ?: ''}\\""
        buildConfigField "String", "KIDOZ_SECURITY_TOKEN", "\\"\${System.getenv('KIDOZ_SECURITY_TOKEN') ?: ''}\\""
        buildConfigField "boolean", "KIDOZ_ADS", "\${(System.getenv('BB_BANNER_ADS') ?: '') == 'on'}"
    }
}
dependencies {
    implementation 'net.kidoz.sdk:kidoz-android-native:11.0.0'
}
`);
// Families policy: kids' apps must not send the advertising ID; remove it even if a library (AdMob) asks for it.
const man = 'android/app/src/main/AndroidManifest.xml';
let m = readFileSync(man, 'utf8');
if (!m.includes('xmlns:tools')) m = m.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
if (!m.includes('permission.AD_ID')) m = m.replace('</manifest>', '    <uses-permission android:name="com.google.android.gms.permission.AD_ID" tools:node="remove" />\n</manifest>');
writeFileSync(man, m);
console.log('Kidoz banner added to the Android project');
