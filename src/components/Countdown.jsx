import { useState, useEffect, useRef } from 'react';
import { MoonStar } from 'lucide-react';
import { weddingConfig } from '../weddingConfig';
import { GoldDivider } from './Decorative';
import ScrollReveal from './ScrollReveal';
import './Countdown.css';

function pad(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function getTimeState(targetISO) {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { timeLeft: null, isPast: diff < -86400000 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days    = Math.floor(totalSeconds / 86400);
  const hours   = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { timeLeft: { days, hours, minutes, seconds }, isPast: false };
}

function TimerUnit({ value, label }) {
  const [flip, setFlip] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current !== value) {
      setFlip(true);
      prev.current = value;
      const t = setTimeout(() => setFlip(false), 300);
      return () => clearTimeout(t);
    }
  }, [value]);

  return (
    <div className="timer-unit">
      <div className="timer-number-wrapper">
        <span className={`timer-number${flip ? ' flip' : ''}`}>{pad(value)}</span>
      </div>
      <span className="timer-label">{label}</span>
    </div>
  );
}

function Separator() {
  return (
    <div className="timer-separator" aria-hidden="true">
      <span /><span />
    </div>
  );
}

export default function Countdown() {
  const [{ timeLeft, isPast }, setTimeState] = useState(() =>
    getTimeState(weddingConfig.nikkah.timeISO)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeState(getTimeState(weddingConfig.nikkah.timeISO));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const isCompleted = timeLeft === null;

  return (
    <section className="countdown-section" id="countdown" aria-label="Countdown to Nikah">
      <ScrollReveal>
        <div className="countdown-heading">Counting Down To Our Nikah</div>
        <div className="countdown-subheading">
          {weddingConfig.nikkah.displayDate} • {weddingConfig.nikkah.hijriDate} — {weddingConfig.nikkah.time} IST
        </div>

        <GoldDivider symbol={<MoonStar size={20} strokeWidth={1.5} aria-hidden="true" />} />

        {isCompleted ? (
          <div>
            <div className="countdown-completed">الحمد لله</div>
            <div className="countdown-completed-sub">
              {isPast
                ? 'Alhamdulillah, our Nikah has taken place. May Allah bless our union.'
                : 'Alhamdulillah, today is our Nikah!'}
            </div>
          </div>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off" aria-label="Countdown timer">
            <TimerUnit value={timeLeft.days}    label="Days"    />
            <Separator />
            <TimerUnit value={timeLeft.hours}   label="Hours"   />
            <Separator />
            <TimerUnit value={timeLeft.minutes} label="Minutes" />
            <Separator />
            <TimerUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}

