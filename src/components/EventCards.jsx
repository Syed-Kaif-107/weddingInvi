
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  MoonStar
} from 'lucide-react';

import { weddingConfig } from '../weddingConfig';
import { GoldDivider, SectionHeader } from './Decorative';
import ScrollReveal from './ScrollReveal';
import './EventCards.css';

function EventCard({ type, data }) {
  const isNikah = type === 'nikah';

  return (
    <div className={`event-card event-card--${isNikah ? 'nikkah' : 'reception'}`}>
      <div className="event-card-heading">
        {data.title}
      </div>

      <div className="event-card-subheading">
        {data.subtitle}
      </div>

      {/* Updated Islamic Moon Icon */}
      <GoldDivider
        symbol={
          isNikah ? (
            <MoonStar
              size={20}
              strokeWidth={1.5}
              aria-label="Islamic moon and star"
            />
          ) : (
            '✦'
          )
        }
      />

      <ul className="event-details">

        {/* Date */}
        <li className="event-detail-item">
          <Calendar
            className="event-detail-icon"
            aria-hidden="true"
          />
          <div className="event-detail-content">
            <div className="event-detail-label">Date</div>
            <div className="event-detail-value">
              {data.displayDate}
            </div>
          </div>
        </li>

        {/* Hijri Date */}
        {data.hijriDate && (
          <li className="event-detail-item">
            <MoonStar
              className="event-detail-icon"
              aria-hidden="true"
            />
            <div className="event-detail-content">
              <div className="event-detail-label">Islamic Date</div>
              <div className="event-detail-value">
                {data.hijriDate}
              </div>
            </div>
          </li>
        )}

        {/* Time */}
        <li className="event-detail-item">
          <Clock
            className="event-detail-icon"
            aria-hidden="true"
          />
          <div className="event-detail-content">
            <div className="event-detail-label">Time</div>
            <div className="event-detail-value">
              {data.time}
            </div>
          </div>
        </li>

        {/* Venue */}
        <li className="event-detail-item">
          <MapPin
            className="event-detail-icon"
            aria-hidden="true"
          />
          <div className="event-detail-content">
            <div className="event-detail-label">Venue</div>

            <div className="event-detail-value venue-name">
              {data.venue}
            </div>

            <div
              className="event-detail-value"
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-mid)',
                marginTop: '0.2rem'
              }}
            >
              {data.address}
            </div>
          </div>
        </li>

      </ul>

      {/* Google Maps Button */}
      <a
        href={data.mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`maps-btn${isNikah ? '' : ' maps-btn--gold'}`}
        aria-label={`View ${isNikah ? 'Nikah' : 'Valima'} location on Google Maps`}
      >
        <MapPin size={14} aria-hidden="true" />

        {isNikah ? 'View Nikah Location' : 'View Valima Location'}

        <ExternalLink size={13} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function EventCards() {
  return (
    <section
      className="events-section"
      id="events"
      aria-label="Event Details"
    >
      <ScrollReveal>
        <SectionHeader
          english="Wedding Ceremonies"
          subtitle="All the details you need"
        />
      </ScrollReveal>

      <div className="events-grid">
        <ScrollReveal delay={0.1}>
          <EventCard
            type="nikah"
            data={weddingConfig.nikkah}
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <EventCard
            type="valima"
            data={weddingConfig.valima}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
