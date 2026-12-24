package md.victor.deutsch.voicecheck;

import android.Manifest;
import android.content.ComponentName;
import android.os.Build;
import android.util.Base64;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.util.List;

/** start → stop (sunetul, ca WAV) → recognize (textul din aceeași înregistrare). */
@CapacitorPlugin(name = "VoiceCheck", permissions = @Permission(alias = "microphone", strings = { Manifest.permission.RECORD_AUDIO }))
public class VoiceCheckPlugin extends Plugin {

    private Recording rec;
    private byte[] last;

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("microphone") != PermissionState.GRANTED) requestPermissionForAlias("microphone", call, "allowed");
        else begin(call);
    }

    @PermissionCallback
    private void allowed(PluginCall call) {
        if (getPermissionState("microphone") == PermissionState.GRANTED) begin(call);
        else call.reject("Microphone permission denied");
    }

    private synchronized void begin(PluginCall call) {
        drop();
        try {
            rec = new Recording();
            call.resolve();
        } catch (RuntimeException e) {
            call.reject(e.getMessage() == null ? "Microfonul nu merge." : e.getMessage(), e);
        }
    }

    /** { audio } = WAV în base64; { silent: true } = nu s-a auzit nimic. */
    @PluginMethod
    public synchronized void stop(PluginCall call) {
        JSObject res = new JSObject();
        last = null;
        if (rec != null) {
            try {
                last = rec.stop();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
            rec = null;
        }
        if (last != null && last.length > 0) {
            res.put("audio", Base64.encodeToString(Recording.wav(last), Base64.NO_WRAP));
            res.put("silent", Recording.peak(last) < 200);
        }
        call.resolve(res);
    }

    /**
     * { engine } = al câtelea motor; întoarce { matches, error, next } (next = următorul motor sau -1).
     * { unsupported: true } = Android mai vechi de 13 sau niciun motor.
     */
    @PluginMethod
    public void recognize(PluginCall call) {
        final byte[] pcm = last;
        final int k = call.getInt("engine", 0);
        if (pcm == null) {
            call.reject("Nu există nicio înregistrare.");
            return;
        }
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            unsupported(call);
            return;
        }
        List<ComponentName> all = Recognizer.engines(getContext());
        if (k >= all.size()) {
            unsupported(call);
            return;
        }
        String lang = call.getString("language", "de-DE");
        int next = k + 1 < all.size() ? k + 1 : -1;
        getActivity().runOnUiThread(() ->
            Recognizer.run(getContext(), all.get(k), pcm, lang, true, (m, error) -> {
                // unele motoare nu știu de sesiunea pe segmente: încă o dată, simplu
                if (m.isEmpty() && error != 0 && error != Recognizer.TIMEOUT) {
                    Recognizer.run(getContext(), all.get(k), pcm, lang, false, (m2, e2) -> answer(call, m2, e2, next));
                } else answer(call, m, error, next);
            })
        );
    }

    private static void unsupported(PluginCall call) {
        JSObject res = new JSObject();
        res.put("unsupported", true);
        call.resolve(res);
    }

    private static void answer(PluginCall call, List<String> m, int error, int next) {
        JSObject res = new JSObject();
        res.put("matches", new JSArray(m));
        res.put("error", error);
        res.put("next", next);
        call.resolve(res);
    }

    private void drop() {
        if (rec == null) return;
        try {
            rec.stop();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        rec = null;
    }

    @Override
    protected synchronized void handleOnDestroy() {
        drop();
    }
}
