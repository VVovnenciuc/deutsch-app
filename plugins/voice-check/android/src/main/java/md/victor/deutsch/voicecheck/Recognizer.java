package md.victor.deutsch.voicecheck;

import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ResolveInfo;
import android.media.AudioFormat;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.ParcelFileDescriptor;
import android.provider.Settings;
import android.speech.RecognitionListener;
import android.speech.RecognitionService;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import androidx.annotation.RequiresApi;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

/**
 * Recunoaște vorbirea dintr-o înregistrare deja făcută (Android 13+, EXTRA_AUDIO_SOURCE), nu direct din microfon:
 * Android nu lasă înregistrarea și recunoașterea să folosească microfonul în același timp.
 */
@RequiresApi(Build.VERSION_CODES.TIRAMISU)
class Recognizer implements RecognitionListener {

    interface Done {
        /** error = 0 dacă a mers; matches poate fi gol (nu s-a înțeles nimic) */
        void done(List<String> matches, int error);
    }

    static final int TIMEOUT = -1;
    private static final String GOOGLE = "com.google.android.";

    private final Handler ui = new Handler(Looper.getMainLooper());
    private final Done cb;
    private final List<List<String>> segments = new ArrayList<>();
    private List<String> partial = new ArrayList<>();
    private SpeechRecognizer sr;
    private ParcelFileDescriptor read;
    private boolean finished;

    private Recognizer(Done cb) {
        this.cb = cb;
    }

    /** Motoarele de recunoaștere din telefon: întâi cele Google, apoi cel implicit, apoi restul. */
    static List<ComponentName> engines(Context c) {
        String def = Settings.Secure.getString(c.getContentResolver(), "voice_recognition_service");
        List<ComponentName> google = new ArrayList<>();
        List<ComponentName> other = new ArrayList<>();
        for (ResolveInfo r : c.getPackageManager().queryIntentServices(new Intent(RecognitionService.SERVICE_INTERFACE), 0)) {
            ComponentName n = new ComponentName(r.serviceInfo.packageName, r.serviceInfo.name);
            List<ComponentName> to = n.getPackageName().startsWith(GOOGLE) ? google : other;
            if (n.equals(def == null ? null : ComponentName.unflattenFromString(def))) to.add(0, n);
            else to.add(n);
        }
        google.addAll(other);
        return google;
    }

    /** De chemat de pe firul principal. segmented = ascultă până la capătul înregistrării, și peste pauze. */
    static void run(Context c, ComponentName engine, byte[] pcm, String lang, boolean segmented, Done cb) {
        Recognizer r = new Recognizer(cb);
        try {
            r.start(c, engine, pcm, lang, segmented);
        } catch (Exception e) {
            r.finish(SpeechRecognizer.ERROR_CLIENT);
        }
    }

    private void start(Context c, ComponentName engine, byte[] pcm, String lang, boolean segmented) throws IOException {
        ParcelFileDescriptor[] pipe = ParcelFileDescriptor.createPipe();
        read = pipe[0];
        feed(pipe[1], pcm);
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang);
        i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, c.getPackageName());
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE, read);
        i.putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_CHANNEL_COUNT, 1);
        i.putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_ENCODING, AudioFormat.ENCODING_PCM_16BIT);
        i.putExtra(RecognizerIntent.EXTRA_AUDIO_SOURCE_SAMPLING_RATE, Recording.RATE);
        if (segmented) i.putExtra(RecognizerIntent.EXTRA_SEGMENTED_SESSION, RecognizerIntent.EXTRA_AUDIO_SOURCE);
        sr = SpeechRecognizer.createSpeechRecognizer(c, engine);
        sr.setRecognitionListener(this);
        sr.startListening(i);
        ui.postDelayed(() -> finish(TIMEOUT), 6000 + pcm.length / (Recording.RATE * 2) * 1000L);
    }

    /** Scrie sunetul în conductă, cu puțină liniște la capete, ca primul și ultimul cuvânt să nu se piardă. */
    private static void feed(ParcelFileDescriptor to, byte[] pcm) {
        new Thread(
            () -> {
                try (OutputStream o = new ParcelFileDescriptor.AutoCloseOutputStream(to)) {
                    o.write(new byte[Recording.RATE * 2 * 3 / 10]);
                    o.write(pcm);
                    o.write(new byte[Recording.RATE * 2]);
                } catch (IOException e) {
                    // motorul a închis conducta mai devreme: rezultatul sau eroarea vin prin ascultător
                }
            },
            "voice-check-feed"
        ).start();
    }

    private void finish(int error) {
        if (finished) return;
        finished = true;
        ui.removeCallbacksAndMessages(null);
        if (sr != null) sr.destroy();
        try {
            if (read != null) read.close();
        } catch (IOException e) {
            // deja închisă
        }
        List<String> m = joined();
        boolean silent = error == SpeechRecognizer.ERROR_NO_MATCH || error == SpeechRecognizer.ERROR_SPEECH_TIMEOUT;
        cb.done(m, m.isEmpty() && !silent ? error : 0);
    }

    /** Varianta k a propoziției = varianta k a fiecărui segment (sau prima, dacă segmentul are mai puține). */
    private List<String> joined() {
        List<List<String>> all = new ArrayList<>(segments);
        if (all.isEmpty() && !partial.isEmpty()) all.add(partial);
        int n = 0;
        for (List<String> s : all) n = Math.max(n, s.size());
        List<String> res = new ArrayList<>();
        for (int k = 0; k < n; k++) {
            StringBuilder b = new StringBuilder();
            for (List<String> s : all) b.append(b.length() > 0 ? " " : "").append(s.get(k < s.size() ? k : 0).trim());
            if (!res.contains(b.toString())) res.add(b.toString());
        }
        return res;
    }

    private static List<String> texts(Bundle b) {
        List<String> res = new ArrayList<>();
        List<String> l = b == null ? null : b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (l != null) for (String s : l) if (s != null && !s.trim().isEmpty()) res.add(s);
        return res;
    }

    private void add(Bundle b) {
        List<String> t = texts(b);
        if (!t.isEmpty()) segments.add(t);
        partial = new ArrayList<>();
    }

    @Override
    public void onResults(Bundle b) {
        add(b);
        finish(0);
    }

    @Override
    public void onSegmentResults(Bundle b) {
        add(b);
    }

    @Override
    public void onEndOfSegmentedSession() {
        finish(0);
    }

    @Override
    public void onPartialResults(Bundle b) {
        List<String> t = texts(b);
        if (!t.isEmpty()) partial = t;
    }

    @Override
    public void onError(int error) {
        finish(error);
    }

    @Override
    public void onReadyForSpeech(Bundle b) {}

    @Override
    public void onBeginningOfSpeech() {}

    @Override
    public void onRmsChanged(float v) {}

    @Override
    public void onBufferReceived(byte[] b) {}

    @Override
    public void onEndOfSpeech() {}

    @Override
    public void onEvent(int t, Bundle b) {}
}
