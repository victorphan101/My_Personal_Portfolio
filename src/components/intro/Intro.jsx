import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './intro.css';

const SEEN_KEY = 'primetime-intro-seen';

/** Play once per browser session, only when landing on the home page, never for reduced-motion users. */
export function shouldPlayIntro(pathname) {
  if (pathname !== '/') return false;
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.sessionStorage.getItem(SEEN_KEY)) return false;
  } catch (e) {
    // storage blocked: still play, it just won't be remembered
  }
  return true;
}

const ease = [0.22, 1, 0.36, 1];

// phase timeline (ms): 0 draw "VP" → 950 P stretches into "Prime" + shot clock → 1550 "Time" → 2350 buzzer → 2700 exit
const TIMELINE = { prime: 950, time: 1550, buzzer: 2350, done: 2750 };

const Letters = ({ text, delay = 0 }) =>
  text.split('').map((ch, i) => (
    <motion.span
      key={`${text}-${i}`}
      className="intro__letter"
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.45, ease, delay: delay + i * 0.05 }}
    >
      {ch}
    </motion.span>
  ));

const Intro = ({ onDone }) => {
  const [phase, setPhase] = useState('draw');
  const [clock, setClock] = useState(3);
  const doneRef = useRef(false);

  const finish = useRef(() => {});
  finish.current = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch (e) {
      /* ignore */
    }
    onDone();
  };

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('prime'), TIMELINE.prime),
      setTimeout(() => setClock(2), TIMELINE.prime + 450),
      setTimeout(() => setPhase('time'), TIMELINE.time),
      setTimeout(() => setClock(1), TIMELINE.time + 300),
      setTimeout(() => {
        setClock(0);
        setPhase('buzzer');
      }, TIMELINE.buzzer),
      setTimeout(() => finish.current(), TIMELINE.done),
    ];
    const skip = () => finish.current();
    window.addEventListener('keydown', skip);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', skip);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const dark = phase !== 'draw';

  return (
    <motion.div
      className={`intro ${dark ? 'intro--dark' : ''}`}
      onClick={() => finish.current()}
      role="presentation"
      initial={{ opacity: 1 }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="intro__stage">
        {phase === 'draw' ? (
          <svg className="intro__monogram" viewBox="0 0 260 140" aria-label="VP">
            <motion.text
              x="50%"
              y="54%"
              textAnchor="middle"
              dominantBaseline="middle"
              initial={{ strokeDashoffset: 420, fillOpacity: 0 }}
              animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
              transition={{
                strokeDashoffset: { duration: 0.75, ease: 'easeInOut' },
                fillOpacity: { duration: 0.3, delay: 0.6 },
              }}
            >
              VP
            </motion.text>
          </svg>
        ) : (
          <motion.h1 layoutId="brand" className="intro__word" aria-label="PrimeTime">
            <span className="intro__letter">P</span>
            <Letters text="rime" />
            {phase !== 'prime' && <Letters text="Time" />}
          </motion.h1>
        )}

        <AnimatePresence>
          {dark && (
            <motion.div
              className="intro__clock"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, scale: phase === 'buzzer' ? 1.15 : 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease }}
            >
              <span className="intro__clock-label">SHOT CLOCK</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={clock}
                  className="intro__clock-value"
                  initial={{ y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -18, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  :0{clock}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {phase === 'buzzer' && (
        <motion.div
          className="intro__flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.35, times: [0, 0.25, 1] }}
        />
      )}

      <span className="intro__skip">Click or press any key to skip</span>
    </motion.div>
  );
};

export default Intro;
