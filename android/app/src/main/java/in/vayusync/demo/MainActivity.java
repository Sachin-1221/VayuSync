package in.vayusync.demo;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.view.View;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public final class MainActivity extends Activity {
    private WebView web;
    private boolean competition;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.WHITE);
        getWindow().setNavigationBarColor(Color.WHITE);
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        // The dedicated Judge package can never launch personal mode.
        competition = getPackageName().endsWith(".judge") || getIntent().getBooleanExtra("competition", false);
        web = new WebView(this);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setBlockNetworkLoads(true);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(!competition);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String url = request.getUrl().toString();
                if (url.equals("vayusync://print") && request.isForMainFrame() && !competition) {
                    PrintManager pm = (PrintManager)getSystemService(PRINT_SERVICE);
                    String name = "VayuSync report";
                    pm.print(name, web.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
                }
                return !url.startsWith("file:///android_asset/index.html"
                    + (competition ? "?competition=1" : "") + "#");
            }
        });
        setContentView(web);
        if (competition) {
            web.loadUrl("file:///android_asset/index.html?competition=1");
        } else if (state == null || web.restoreState(state) == null) {
            web.loadUrl("file:///android_asset/index.html");
        }
    }
    @Override protected void onSaveInstanceState(Bundle state) {
        if (!competition) web.saveState(state);
        super.onSaveInstanceState(state);
    }
    @Override public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
    @Override protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
