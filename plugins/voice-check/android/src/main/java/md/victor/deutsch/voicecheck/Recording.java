package md.victor.deutsch.voicecheck;

import android.annotation.SuppressLint;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.MediaRecorder;
import java.io.ByteArrayOutputStream;

/** Înregistrare PCM 16 kHz, mono, 16 biți (formatul cerut de recunoașterea vocală), ținută doar în memorie. */
class Recording {

    static final int RATE = 16000;
    private static final int MAX_BYTES = RATE * 2 * 120;

    private final AudioRecord mic;
    private final Thread thread;
    private final ByteArrayOutputStream out = new ByteArrayOutputStream();
    private volatile boolean on = true;

    @SuppressLint("MissingPermission")
    Recording() {
        int min = AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        mic = new AudioRecord(
            MediaRecorder.AudioSource.VOICE_RECOGNITION,
            RATE,
            AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT,
            Math.max(min, RATE)
        );
        if (mic.getState() != AudioRecord.STATE_INITIALIZED) {
            mic.release();
            throw new IllegalStateException("Microfonul e ocupat. Încearcă din nou.");
        }
        mic.startRecording();
        if (mic.getRecordingState() != AudioRecord.RECORDSTATE_RECORDING) {
            mic.release();
            throw new IllegalStateException("Microfonul e ocupat. Încearcă din nou.");
        }
        thread = new Thread(this::pump, "voice-check-mic");
        thread.start();
    }

    private void pump() {
        byte[] buf = new byte[3200];
        while (on && out.size() < MAX_BYTES) {
            int n = mic.read(buf, 0, buf.length);
            if (n < 0) break;
            out.write(buf, 0, n);
        }
        try {
            mic.stop();
        } catch (IllegalStateException e) {
            // era deja oprit
        }
        mic.release();
    }

    /** Oprește și întoarce sunetul, adus la un volum bun. */
    byte[] stop() throws InterruptedException {
        on = false;
        thread.join(2000);
        return louder(out.toByteArray());
    }

    /** Vocea înregistrată încet se amplifică (cel mult de 8 ori), fără să distorsioneze. */
    static byte[] louder(byte[] pcm) {
        int peak = peak(pcm);
        if (peak < 200) return pcm;
        float gain = Math.min(8f, 26000f / peak);
        if (gain <= 1.1f) return pcm;
        byte[] res = new byte[pcm.length];
        for (int i = 0; i + 1 < pcm.length; i += 2) {
            int s = Math.round(((pcm[i] & 0xff) | (pcm[i + 1] << 8)) * gain);
            res[i] = (byte) s;
            res[i + 1] = (byte) (s >> 8);
        }
        return res;
    }

    static int peak(byte[] pcm) {
        int p = 0;
        for (int i = 0; i + 1 < pcm.length; i += 2) p = Math.max(p, Math.abs((pcm[i] & 0xff) | (pcm[i + 1] << 8)));
        return p;
    }

    static byte[] wav(byte[] pcm) {
        java.nio.ByteBuffer b = java.nio.ByteBuffer.allocate(44 + pcm.length).order(java.nio.ByteOrder.LITTLE_ENDIAN);
        b.put(ascii("RIFF")).putInt(36 + pcm.length).put(ascii("WAVEfmt ")).putInt(16);
        b.putShort((short) 1).putShort((short) 1).putInt(RATE).putInt(RATE * 2).putShort((short) 2).putShort((short) 16);
        b.put(ascii("data")).putInt(pcm.length).put(pcm);
        return b.array();
    }

    private static byte[] ascii(String s) {
        return s.getBytes(java.nio.charset.StandardCharsets.US_ASCII);
    }
}
