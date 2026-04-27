import { useEffect, useMemo, useRef } from 'react';
import './IntroAnimation.css';

const DURATION_MS = 4300;

export default function IntroAnimation({ onComplete }) {
  const completeTimerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const audioStartedRef = useRef(false);
  const dustSpecks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: 8 + Math.random() * 84,
        top: 10 + Math.random() * 78,
        delay: Math.random() * 2.5,
        duration: 4 + Math.random() * 3,
        scale: 0.5 + Math.random() * 1.1
      })),
    []
  );

  useEffect(() => {
    function initSubtleAudio() {
      if (audioStartedRef.current) return;
      audioStartedRef.current = true;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ac = new AudioCtx();
      audioCtxRef.current = ac;
      const master = ac.createGain();
      master.gain.value = 0.06;
      master.connect(ac.destination);
      const t0 = ac.currentTime + 0.03;

      const hum = ac.createOscillator();
      hum.type = 'triangle';
      hum.frequency.setValueAtTime(38, t0);
      hum.frequency.linearRampToValueAtTime(50, t0 + 2.4);
      hum.frequency.linearRampToValueAtTime(44, t0 + 4.1);
      const humGain = ac.createGain();
      humGain.gain.setValueAtTime(0.0001, t0);
      humGain.gain.exponentialRampToValueAtTime(0.045, t0 + 1.2);
      humGain.gain.exponentialRampToValueAtTime(0.012, t0 + 4.3);
      hum.connect(humGain).connect(master);
      hum.start(t0);
      hum.stop(t0 + 4.5);

      const crackle = ac.createBufferSource();
      const crackleBuffer = ac.createBuffer(1, ac.sampleRate * 1.6, ac.sampleRate);
      const channel = crackleBuffer.getChannelData(0);
      for (let i = 0; i < channel.length; i += 1) {
        channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.62));
      }
      crackle.buffer = crackleBuffer;
      const crackleFilter = ac.createBiquadFilter();
      crackleFilter.type = 'highpass';
      crackleFilter.frequency.value = 2400;
      const crackleGain = ac.createGain();
      crackleGain.gain.setValueAtTime(0.0001, t0 + 2.0);
      crackleGain.gain.exponentialRampToValueAtTime(0.022, t0 + 2.35);
      crackleGain.gain.exponentialRampToValueAtTime(0.0009, t0 + 3.1);
      crackle.connect(crackleFilter).connect(crackleGain).connect(master);
      crackle.start(t0 + 2.0);
      crackle.stop(t0 + 3.1);

      const whoosh = ac.createOscillator();
      whoosh.type = 'sine';
      whoosh.frequency.setValueAtTime(160, t0 + 2.15);
      whoosh.frequency.exponentialRampToValueAtTime(100, t0 + 3.25);
      const whooshGain = ac.createGain();
      whooshGain.gain.setValueAtTime(0.0001, t0 + 2.15);
      whooshGain.gain.exponentialRampToValueAtTime(0.019, t0 + 2.55);
      whooshGain.gain.exponentialRampToValueAtTime(0.0008, t0 + 3.3);
      whoosh.connect(whooshGain).connect(master);
      whoosh.start(t0 + 2.15);
      whoosh.stop(t0 + 3.3);
    }
    window.addEventListener('pointerdown', initSubtleAudio, { once: true });
    window.addEventListener('keydown', initSubtleAudio, { once: true });
    completeTimerRef.current = window.setTimeout(onComplete, DURATION_MS);

    return () => {
      window.removeEventListener('pointerdown', initSubtleAudio);
      window.removeEventListener('keydown', initSubtleAudio);
      if (completeTimerRef.current) window.clearTimeout(completeTimerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [onComplete]);

  return (
    <div className="intro-shell" aria-hidden="true">
      <main className="intro-stage">
        <section className="intro-cinema-frame" aria-label="VedDeep Digital cinematic intro">
          <div className="intro-dust-layer">
            {dustSpecks.map((speck) => (
              <span
                key={speck.id}
                className="intro-dust-speck"
                style={{
                  left: `${speck.left}%`,
                  top: `${speck.top}%`,
                  animationDelay: `${speck.delay}s`,
                  animationDuration: `${speck.duration}s`,
                  transform: `scale(${speck.scale})`
                }}
              />
            ))}
          </div>
          <div className="intro-impact-beam" />
          <div className="intro-impact-ring" />
          <div className="intro-flash-wipe" />
          <div className="intro-home-reveal" />
          <div className="intro-cd-wrap">
            <div className="intro-cd" />
          </div>
          <div className="intro-vignette" />
        </section>
      </main>
    </div>
  );
}
