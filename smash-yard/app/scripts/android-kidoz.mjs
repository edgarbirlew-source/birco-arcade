// Adds the Kidoz kid-safe banner to the generated Android project (run after `npx cap add android`).
// Only runs when the build switch SY_ADS is "on"; otherwise the app carries no ad SDK at all.
// Keys come from the build environment (GitHub secrets KIDOZ_PUBLISHER_ID, KIDOZ_SECURITY_TOKEN), never from git.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

if (process.env.SY_ADS !== 'on') { console.log('SY_ADS is not on: no ad SDK in this build'); process.exit(0); }
const JAVA = 'android/app/src/main/java/com/birco/smashyard';
copyFileSync('android-kidoz/KidozPlugin.java', `${JAVA}/KidozPlugin.java`);
writeFileSync(`${JAVA}/MainActivity.java`, `package com.birco.smashyard;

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
        buildConfigField "boolean", "KIDOZ_ADS", "\${(System.getenv('SY_ADS') ?: '') == 'on'}"
    }
}
dependencies {
    implementation 'net.kidoz.sdk:kidoz-android-native:11.0.0'
}
`);
// Families policy: kids' apps must not send the advertising ID; remove it even if a library asks for it.
const man = 'android/app/src/main/AndroidManifest.xml';
let m = readFileSync(man, 'utf8');
if (!m.includes('xmlns:tools')) m = m.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
m = m.replace('</manifest>', '    <uses-permission android:name="com.google.android.gms.permission.AD_ID" tools:node="remove" />\n</manifest>');
writeFileSync(man, m);
console.log('Kidoz banner added to the Android project');
