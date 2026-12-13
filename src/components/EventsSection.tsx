import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarPlus,
  Download,
  Flame,
  Music2,
  Sparkles,
  Sun,
  Moon,
  Crown,
} from 'lucide-react';
import { CeremonySession, weddingData } from '../data/wedding';
import { buildGoogleCalendarUrl, downloadSessionIcs } from '../utils/calendar';
import { CornerFiligree, JharokhaDivider } from './RoyalMotifs';

const ACCENT_STYLES: Record<
  CeremonySession['accent'],
  {
    badgeBg: string;
    border: string;
    iconBg: string;
    headerColor: string;
    glow: string;
  }
> = {
  marigold: {
    badgeBg: 'bg-[#E08A1E]/15 text-[#9A5804] border-[#E08A1E]/40',
    border: 'border-[#E08A1E]/55',
    iconBg: 'from-[#F6C253] to-[#D97706] text-[#2B1810]',
    headerColor: 'text-[#9A5804]',
    glow: 'from-[#F6C253]/25 to-transparent',
  },
  peacock: {
    badgeBg: 'bg-[#0F4C5C]/12 text-[#0F4C5C] border-[#0F4C5C]/35',
    border: 'border-[#0F4C5C]/50',
    iconBg: 'from-[#16697A] to-[#09323D] text-[#FAF3E3]',
    headerColor: 'text-[#0F4C5C]',
    glow: 'from-[#0F4C5C]/18 to-transparent',
  },
  sandalwood: {
    badgeBg: 'bg-[#C8963E]/18 text-[#7C5314] border-[#C8963E]/45',
    border: 'border-[#C8963E]/60',
    iconBg: 'from-[#E5B95C] to-[#966B20] text-[#2B1810]',
    headerColor: 'text-[#7C5314]',
    glow: 'from-[#E5B95C]/22 to-transparent',
  },
  crimson: {
    badgeBg: 'bg-[#7D1128]/12 text-[#7D1128] border-[#7D1128]/35',
    border: 'border-[#7D1128]/55',
    iconBg: 'from-[#9E1936] to-[#5A0B1D] text-[#FFF4D2]',
    headerColor: 'text-[#7D1128]',
    glow: 'from-[#7D1128]/20 to-transparent',
  },
};

function getCeremonyIcon(name: string) {
  switch (name) {
    case 'Haldi':
      return <Sun className="w-6 h-6" />;
    case 'Sangeet':
      return <Music2 className="w-6 h-6" />;
    case 'Grahshanti':
      return <Flame className="w-6 h-6" />;
    default:
      return <Crown className="w-6 h-6" />;
  }
}

export const EventsSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<'all' | string>('all');

  const visibleDays =
    selectedDay === 'all'
      ? weddingData.days
      : weddingData.days.filter((d) => d.date === selectedDay);

  return (
    <section id="events" className="relative scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            Program Timeline
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            Auspicious Ceremonies
          </h2>
          <JharokhaDivider label="25th & 26th January 2027" />
          <p className="font-[var(--font-serif)] italic text-lg sm:text-xl text-[#5C3A28] max-w-2xl mx-auto">
            Each ritual brings cherished moments of colour, music, sacred mantras, and joyful celebration hosted by the bride’s family at{' '}
            <span className="font-semibold not-italic text-[#0F4C5C]">
              {weddingData.venue.name}
            </span>
            .
          </p>
        </motion.div>

        {/* Interactive Day Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { id: 'all', label: 'All Celebrations' },
            ...weddingData.days.map((d) => ({
              id: d.date,
              label: `${d.dayLabel.split('—')[0].trim()} • ${d.displayDate}`,
            })),
          ].map((tab) => {
            const active = selectedDay === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedDay(tab.id)}
                className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#7D1128] text-[#FAF3E3] border-[#7D1128] shadow-[0_8px_22px_rgba(125,17,40,0.28)]'
                    : 'bg-[#FAF3E3]/80 text-[#5C3A28] border-[#C8963E]/55 hover:bg-[#F3E6CC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Day Chapters & Ceremony Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedDay}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="space-y-14"
          >
            {visibleDays.map((day) => (
              <div key={day.date}>
                {/* Day Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-7 border-b border-[#C8963E]/40">
                  <div>
                    <span className="text-xs uppercase tracking-[0.26em] text-[#966B20] font-semibold">
                      {day.dayLabel}
                    </span>
                    <h3 className="font-[var(--font-serif)] text-2xl sm:text-3xl font-bold text-[#2B1810]">
                      {day.displayDate}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#F3E6CC] border border-[#C8963E]/50 px-4 py-1.5 text-xs font-medium text-[#7D1128]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C8963E]" />
                    {weddingData.venue.name}
                  </span>
                </div>

                {/* Sessions Timeline Grid */}
                <div className="relative pl-6 sm:pl-10">
                  {/* Vertical Gold Timeline Spine */}
                  <div className="absolute left-2 sm:left-3.5 top-4 bottom-4 w-px bg-gradient-to-b from-[#C8963E]/20 via-[#C8963E] to-[#C8963E]/20" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {day.sessions.map((session, sIdx) => {
                    const style = ACCENT_STYLES[session.accent];
                    const isMorning = session.timeOfDay
                      .toLowerCase()
                      .includes('morning');

                    return (
                      <motion.article
                        key={`${day.date}-${session.name}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: sIdx * 0.08 }}
                        whileHover={{ y: -5 }}
                        className={`relative rounded-3xl bg-[#FAF3E3]/95 border-2 ${style.border} p-6 sm:p-8 shadow-[0_18px_40px_rgba(43,24,16,0.08)] overflow-hidden flex flex-col justify-between`}
                      >
                        {/* Timeline diamond node on left */}
                        <span
                          aria-hidden="true"
                          className="hidden md:block absolute -left-[2.05rem] top-10 w-3 h-3 rotate-45 bg-[#E5B95C] border border-[#7D1128]"
                        />
                        <div
                          className={`pointer-events-none absolute top-0 inset-x-0 h-28 bg-gradient-to-b ${style.glow}`}
                        />
                        <CornerFiligree position="tr" color="#C8963E" />

                        <div className="relative z-10">
                          {/* Top Row: Ceremony Icon + Time of Day Badge */}
                          <div className="flex items-start justify-between gap-4 mb-5">
                            <div
                              className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${style.iconBg} flex items-center justify-center shadow-md`}
                            >
                              {getCeremonyIcon(session.name)}
                            </div>

                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase ${style.badgeBg}`}
                            >
                              {isMorning ? (
                                <Sun className="w-3.5 h-3.5" />
                              ) : (
                                <Moon className="w-3.5 h-3.5" />
                              )}
                              {session.timeOfDay}
                            </span>
                          </div>

                          {/* Title & Subtitle */}
                          <h4
                            className={`font-[var(--font-display)] text-2xl sm:text-3xl font-bold ${style.headerColor}`}
                          >
                            {session.name}
                          </h4>
                          <p className="mt-1 font-[var(--font-serif)] italic text-lg text-[#5C3A28] font-medium">
                            {session.subtitle}
                          </p>

                          <p className="mt-3 text-sm sm:text-base text-[#462E22] leading-relaxed">
                            {session.description}
                          </p>

                          {/* Attire Inspiration */}
                          <div className="mt-5 pt-4 border-t border-[#C8963E]/30 flex flex-wrap items-center gap-2 text-xs text-[#5C3A28]">
                            <span className="uppercase tracking-[0.16em] font-semibold text-[#966B20]">
                              Attire Palette:
                            </span>
                            <span className="font-medium text-[#2B1810]">
                              {session.attire}
                            </span>
                          </div>
                        </div>

                        {/* Calendar Actions */}
                        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
                          <a
                            href={buildGoogleCalendarUrl(day.date, session)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[#7D1128] text-[#FAF3E3] hover:bg-[#610C1E] transition-colors shadow-sm"
                          >
                            <CalendarPlus className="w-3.5 h-3.5 text-[#F3D37A]" />
                            Google Calendar
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              downloadSessionIcs(day.date, session)
                            }
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-[#C8963E] text-[#7D1128] bg-[#FAF3E3] hover:bg-[#F3E6CC] transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Save .ICS
                          </button>
                        </div>
                      </motion.article>
                    );
                  })}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
