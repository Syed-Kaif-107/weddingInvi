import { Download, RotateCcw, MoonStar } from 'lucide-react';
import { weddingConfig } from '../weddingConfig';
import { GoldDivider } from './Decorative';
import ScrollReveal from './ScrollReveal';
import './Footer.css';

// Generate ICS calendar content (IST)
function generateICS() {
  const { nikkah, groom, bride } = weddingConfig;

  const datePart = nikkah.date.replace(/-/g, '');
  const dtStr = `${datePart}T110000`;
  const endStr = `${datePart}T140000`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${dtStr}`,
    `DTEND;TZID=Asia/Kolkata:${endStr}`,
    `SUMMARY:Nikah Ceremony — ${groom.name} & ${bride.name}`,
    `DESCRIPTION:You are cordially invited to the Nikah & Valima Ceremony of ${groom.name} (${groom.occupation}) & ${bride.name} (${bride.occupation}).`,
    `LOCATION:${nikkah.venue}\\, ${nikkah.address}`,
    'STATUS:CONFIRMED',
    `UID:nikah-${groom.name.replace(/\s/g,'')}-${bride.name.replace(/\s/g,'')}@wedding`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  return ics;
}

function downloadICS() {
  const ics = generateICS();
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'save-the-date-nikah.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function Footer({ onReopen }) {
  const { compliments, groom, bride, nikkah, coupleInitials } = weddingConfig;

  return (
    <>
      {/* Closing message & family compliments section */}
      <section className="closing-section" id="closing" aria-label="Family Compliments and Closing Prayer">
        <ScrollReveal>
          <div className="closing-card">
            <div className="compliments-label">{compliments.heading}</div>
            <div className="compliments-family">{compliments.family}</div>
            <div className="compliments-subfamily">{compliments.subfamily}</div>

            <GoldDivider symbol={<MoonStar size={20} strokeWidth={1.5} aria-hidden="true" />} />

            <div className="closing-arabic">حضوركم وأدعيتكم هي أعظم هدية</div>
            <div className="closing-english">
              “{compliments.prayer}”
            </div>
            <div className="closing-ameen">{compliments.ameen}</div>
            <div className="closing-subtext">
              Your presence and duas are our greatest gift.
            </div>

            <div className="action-buttons">
              <button
                className="action-btn action-btn--gold"
                onClick={downloadICS}
                aria-label="Download Save the Date calendar file"
              >
                <Download size={14} aria-hidden="true" />
                Save the Date
              </button>
              <button
                className="action-btn action-btn--outline"
                onClick={onReopen}
                aria-label="Reopen the invitation envelope"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reopen Invitation
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-initials">{coupleInitials}</div>
        <span className="footer-crescent" aria-hidden="true">
          <MoonStar size={22} strokeWidth={1.5} />
        </span>
        <div className="footer-text">Made with love and duas</div>
        <GoldDivider />
        <div className="footer-text" style={{ marginTop: '0.5rem', opacity: 0.7 }}>
          {groom.name} ({groom.occupation}) &amp; {bride.name} ({bride.occupation}) — {new Date(nikkah.date).getFullYear()}
        </div>
      </footer>
    </>
  );
}
