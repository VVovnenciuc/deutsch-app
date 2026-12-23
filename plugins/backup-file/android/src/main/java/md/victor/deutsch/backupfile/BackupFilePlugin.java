package md.victor.deutsch.backupfile;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.provider.DocumentsContract;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/**
 * Două apeluri separate: createFile (utilizatorul alege locul) și write (conținutul).
 * Conținutul nu trece prin createFile, fiindcă Capacitor pune opțiunile apelului în starea
 * activității, iar un backup mare ar depăși limita Android (TransactionTooLargeException).
 */
@CapacitorPlugin(name = "BackupFile")
public class BackupFilePlugin extends Plugin {

    private static final int MAX_BYTES = 20 * 1024 * 1024;

    @PluginMethod
    public void createFile(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType("application/json");
        intent.putExtra(Intent.EXTRA_TITLE, call.getString("name", "backup.json"));
        try {
            startActivityForResult(call, intent, "fileCreated");
        } catch (ActivityNotFoundException e) {
            call.reject("Telefonul nu are o aplicație de fișiere.", e);
        }
    }

    @ActivityCallback
    private void fileCreated(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        JSObject res = new JSObject();
        // fără „uri” = utilizatorul a renunțat
        if (result.getResultCode() == Activity.RESULT_OK && data != null && data.getData() != null) {
            res.put("uri", data.getData().toString());
        }
        call.resolve(res);
    }

    /** Alege un fișier și întoarce conținutul lui: { text }. Fără „text” = utilizatorul a renunțat. */
    @PluginMethod
    public void openFile(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        // orice tip: unele telefoane și Drive nu recunosc .json, iar fișierul ar apărea gri
        intent.setType("*/*");
        try {
            startActivityForResult(call, intent, "fileOpened");
        } catch (ActivityNotFoundException e) {
            call.reject("Telefonul nu are o aplicație de fișiere.", "NO_PICKER", e);
        }
    }

    @ActivityCallback
    private void fileOpened(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || data == null || data.getData() == null) {
            call.resolve(new JSObject());
            return;
        }
        Uri uri = data.getData();
        // în alt fir: un fișier din Drive se descarcă abia acum
        new Thread(() -> {
            try (InputStream in = getContext().getContentResolver().openInputStream(uri)) {
                if (in == null) throw new IOException("openInputStream");
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                byte[] buf = new byte[16384];
                int n;
                while ((n = in.read(buf)) > 0) {
                    out.write(buf, 0, n);
                    if (out.size() > MAX_BYTES) {
                        call.reject("Fișierul e prea mare ca să fie un backup Deutsch Lernen.");
                        return;
                    }
                }
                JSObject res = new JSObject();
                res.put("text", new String(out.toByteArray(), StandardCharsets.UTF_8));
                call.resolve(res);
            } catch (Exception e) {
                call.reject("Fișierul nu a putut fi citit (" + e.getClass().getSimpleName() + "). Dacă e în Drive, verifică internetul.", e);
            }
        }).start();
    }

    @PluginMethod
    public void write(PluginCall call) {
        String target = call.getString("uri");
        String text = call.getString("data");
        if (target == null || text == null) {
            call.reject("Lipsesc datele de salvat.");
            return;
        }
        Uri uri = Uri.parse(target);
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            if (out == null) throw new IOException("openOutputStream");
            out.write(text.getBytes(StandardCharsets.UTF_8));
        } catch (Exception e) {
            // nu lăsa în urmă un fișier gol sau incomplet
            try {
                DocumentsContract.deleteDocument(getContext().getContentResolver(), uri);
            } catch (Exception ignored) {}
            call.reject("Fișierul nu a putut fi scris.", e);
            return;
        }
        call.resolve();
    }
}
