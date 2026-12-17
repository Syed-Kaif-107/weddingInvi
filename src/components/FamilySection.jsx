import { MoonStar } from 'lucide-react';
import { weddingConfig } from '../weddingConfig';
import { GoldDivider, SectionHeader } from './Decorative';
import ScrollReveal from './ScrollReveal';
import './FamilySection.css';

export default function FamilySection() {
  const { groom, bride, groomFamily, brideFamily } = weddingConfig;

  return (
    <section className="family-section" id="families" aria-label="Family Details">
      <ScrollReveal>
        <SectionHeader
          arabic="أَهْلُ الْعَرُوسَيْن"
          english="With Family Blessings"
          subtitle="Honouring Both Families"
        />
      </ScrollReveal>

      <div className="family-grid">
        {/* Groom's Family */}
        <ScrollReveal delay={0.1}>
          <div className="family-card">
            <div className="family-card-top-bar" />
            <span className="family-role-tag">{groomFamily.label}</span>
            <div className="family-couple-name">{groom.name}</div>
            <GoldDivider symbol={<MoonStar size={20} strokeWidth={1.5} aria-hidden="true" />} />
            <div className="family-parents">{groomFamily.parents}</div>
            <div className="family-location">{groomFamily.location}</div>
          </div>
        </ScrollReveal>

        {/* Bride's Family */}
        <ScrollReveal delay={0.2}>
          <div className="family-card">
            <div className="family-card-top-bar" />
            <span className="family-role-tag">{brideFamily.label}</span>
            <div className="family-couple-name">{bride.name}</div>
            <GoldDivider symbol="✦" />
            <div className="family-parents">{brideFamily.parents}</div>
            <div className="family-location">{brideFamily.location}</div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

