package com.birco.knockoutzoo;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KidozPlugin.class); // kids-only bottom banner (off unless KOZ_BANNER_ADS=on)
        super.onCreate(savedInstanceState);
    }
}
