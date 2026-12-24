package md.victor.deutsch.voicecheck;

import android.content.Context;
import android.content.pm.PackageManager;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.MissingResourceException;
import java.util.Set;

/**
 * Rostește un text într-o altă limbă decât germana (aici: româna), cu un motor separat de cel german.
 * Motorul comun poate rămâne pe vocea germană când limba cerută lipsește; aici se verifică vocea
 * înainte de a vorbi, iar dacă nu există, nu se citește nimic: { missing: true }.
 */
@CapacitorPlugin(name = "SpeakLang")
public class SpeakLangPlugin extends Plugin {

    private static final String GOOGLE = "com.google.android.tts";

    private final Handler ui = new Handler(Looper.getMainLooper());
    private TextToSpeech tts;
    private boolean ready;
    private PluginCall waiting; // cât pornește motorul
    private PluginCall speaking;
    private int turn;

    @PluginMethod
    public void speak(PluginCall call) {
        ui.post(() -> {
            finish(false);
            if (ready) {
                begin(call);
                return;
            }
            if (waiting != null) waiting.resolve(new JSObject());
            waiting = call;
            if (tts == null) open(installed(getContext(), GOOGLE) ? GOOGLE : null);
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        ui.post(() -> {
            if (waiting != null) waiting.resolve(new JSObject());
            waiting = null;
            if (ready) tts.stop();
            finish(false);
            call.resolve();
        });
    }

    private void open(String engine) {
        tts = new TextToSpeech(getContext(), (status) -> ui.post(() -> opened(engine, status)), engine);
    }

    private void opened(String engine, int status) {
        if (status != TextToSpeech.SUCCESS) {
            if (tts != null) tts.shutdown();
            tts = null;
            if (engine != null) open(null);
            else if (waiting != null) {
                missing(waiting);
                waiting = null;
            }
            return;
        }
        tts.setOnUtteranceProgressListener(
            new UtteranceProgressListener() {
                @Override
                public void onStart(String id) {}

                @Override
                public void onDone(String id) {
                    ended(id);
                }

                @Override
                public void onError(String id) {
                    ended(id);
                }

                @Override
                public void onStop(String id, boolean interrupted) {
                    ended(id);
                }
            }
        );
        ready = true;
        PluginCall c = waiting;
        waiting = null;
        if (c != null) begin(c);
    }

    private void begin(PluginCall call) {
        Locale locale = Locale.forLanguageTag(call.getString("lang", "ro-RO"));
        if (!choose(locale)) {
            missing(call);
            return;
        }
        tts.setSpeechRate(call.getFloat("rate", 1f));
        speaking = call;
        turn++;
        if (tts.speak(call.getString("text", ""), TextToSpeech.QUEUE_FLUSH, null, String.valueOf(turn)) != TextToSpeech.SUCCESS) finish(false);
    }

    /** Pune vocea limbii cerute; false dacă motorul nu o are. */
    private boolean choose(Locale locale) {
        if (tts.setLanguage(locale) >= TextToSpeech.LANG_AVAILABLE && speaks(tts.getVoice(), locale)) return true;
        Set<Voice> all = tts.getVoices();
        if (all == null) return false;
        for (Voice v : all) {
            boolean absent = v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED);
            if (speaks(v, locale) && !absent && tts.setVoice(v) == TextToSpeech.SUCCESS) return true;
        }
        return false;
    }

    private static boolean speaks(Voice v, Locale l) {
        return v != null && v.getLocale() != null && iso3(v.getLocale()).equals(iso3(l));
    }

    // unele motoare scriu „ron”, altele „ro”
    private static String iso3(Locale l) {
        try {
            return l.getISO3Language();
        } catch (MissingResourceException e) {
            return l.getLanguage();
        }
    }

    private void ended(String id) {
        ui.post(() -> {
            if (id.equals(String.valueOf(turn))) finish(true);
        });
    }

    private void finish(boolean done) {
        PluginCall c = speaking;
        speaking = null;
        if (c != null) c.resolve(new JSObject().put("done", done));
    }

    private static void missing(PluginCall call) {
        call.resolve(new JSObject().put("missing", true));
    }

    private static boolean installed(Context c, String pkg) {
        try {
            c.getPackageManager().getPackageInfo(pkg, 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    @Override
    protected void handleOnDestroy() {
        ready = false;
        if (tts != null) tts.shutdown();
        tts = null;
    }
}
