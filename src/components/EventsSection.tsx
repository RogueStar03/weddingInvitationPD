import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CalendarPlus,
  Download,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { CeremonySession, weddingData } from '../data/wedding';
import { buildGoogleCalendarUrl, downloadSessionIcs } from '../utils/calendar';
import { JharokhaDivider } from './RoyalMotifs';
import { WatercolorPicture } from './WatercolorDecor';

const ACCENT_STYLES: Record<
  CeremonySession['accent'],
  {
    badgeBg: string;
    border: string;
    headerColor: string;
    surfaceTint: string;
    dividerColor: string;
  }
> = {
  marigold: {
    badgeBg: 'bg-[#E08A1E]/12 text-[#9A5804] border-[#E08A1E]/35',
    border: 'border-[#D99B38]/45',
    headerColor: 'text-[#8C4E08]',
    surfaceTint: 'from-[#FDF5E2] to-[#FAF3E3]',
    dividerColor: 'border-[#D99B38]/25',
  },
  peacock: {
    badgeBg: 'bg-[#0F4C5C]/10 text-[#0F4C5C] border-[#0F4C5C]/30',
    border: 'border-[#4B707B]/40',
    headerColor: 'text-[#0F4C5C]',
    surfaceTint: 'from-[#F4F6F6] to-[#FAF3E3]',
    dividerColor: 'border-[#4B707B]/20',
  },
  sandalwood: {
    badgeBg: 'bg-[#586B52]/12 text-[#475942] border-[#586B52]/30',
    border: 'border-[#6D8065]/40',
    headerColor: 'text-[#475942]',
    surfaceTint: 'from-[#F5F7F1] to-[#FAF3E3]',
    dividerColor: 'border-[#6D8065]/22',
  },
  crimson: {
    badgeBg: 'bg-[#7D1128]/10 text-[#7D1128] border-[#7D1128]/30',
    border: 'border-[#9B4154]/40',
    headerColor: 'text-[#7D1128]',
    surfaceTint: 'from-[#FBF1F2] to-[#FAF3E3]',
    dividerColor: 'border-[#9B4154]/22',
  },
};

export const EventsSection: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<'all' | string>('all');

  const visibleDays =
    selectedDay === 'all'
      ? weddingData.days
      : weddingData.days.filter((d) => d.date === selectedDay);

  return (
    <section
      id="events"
      className="relative scroll-mt-20 py-14 sm:py-20 px-4 sm:px-6 bg-[#FAF3E3]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#966B20] font-semibold">
            Program Timeline
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            Our Celebrations
          </h2>
          <JharokhaDivider label="25th & 26th January 2027" />
          <p className="font-serif italic text-lg sm:text-xl text-[#5C3A28] max-w-2xl mx-auto">
            Each ritual brings cherished moments of colour, music, sacred mantras, and joyful celebration hosted at{' '}
            <span className="font-semibold not-italic text-[#7D1128]">
              {weddingData.venue.name}
            </span>
            .
          </p>
        </motion.div>

        {/* Interactive Day Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10 sm:mb-12">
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
                className={`relative rounded-full px-5 py-2 text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#7D1128] text-[#FAF3E3] border-[#7D1128]'
                    : 'bg-[#FFFBF2] text-[#5C3A28] border-[#C8963E]/50 hover:bg-[#F3E6CC]'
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="space-y-12"
          >
            {visibleDays.map((day) => (
              <div key={day.date}>
                {/* Day Header Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-7 border-b border-[#C8963E]/35">
                  <div>
                    <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#966B20] font-semibold">
                      {day.dayLabel}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3B241C]">
                      {day.displayDate}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#FFFBF2] border border-[#C8963E]/45 px-4 py-1.5 text-xs font-medium text-[#7D1128]">
                    <Sparkles className="w-3.5 h-3.5 text-[#C8963E]" />
                    {weddingData.venue.name}
                  </span>
                </div>

                {/* Ceremonies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
                  {day.sessions.map((session, sIdx) => {
                    const style = ACCENT_STYLES[session.accent];
                    const isMorning = session.timeOfDay
                      .toLowerCase()
                      .includes('morning');

                    return (
                      <motion.article
                        key={`${day.date}-${session.name}`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: sIdx * 0.08 }}
                        className={`relative rounded-3xl bg-gradient-to-b ${style.surfaceTint} border ${style.border} p-5 sm:p-7 flex flex-col justify-between overflow-hidden`}
                      >
                        <div>
                          {/* Unique Ceremony Watercolor Illustration */}
                          <div className="relative mb-5">
                            <div className="flex justify-end mb-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${style.badgeBg}`}
                              >
                                {isMorning ? (
                                  <Sun className="w-3.5 h-3.5" />
                                ) : (
                                  <Moon className="w-3.5 h-3.5" />
                                )}
                                {session.timeOfDay}
                              </span>
                            </div>

                            <div className="w-full max-w-[360px] mx-auto">
                              <WatercolorPicture
                                webpSrc={session.illustration.webp}
                                fallbackSrc={session.illustration.png}
                                alt={session.illustration.alt}
                                width={session.illustration.width}
                                height={session.illustration.height}
                                imgClassName="object-contain"
                              />
                            </div>
                          </div>

                          {/* Title & Subtitle */}
                          <div className="text-center sm:text-left">
                            <h4
                              className={`font-serif text-2xl sm:text-3xl font-bold ${style.headerColor}`}
                            >
                              {session.name}
                            </h4>
                            <p className="mt-1 font-serif italic text-base sm:text-lg text-[#5C3A28] font-medium">
                              {session.subtitle}
                            </p>

                            <p className="mt-3 text-sm sm:text-base text-[#462E22] leading-relaxed">
                              {session.description}
                            </p>

                            {/* Attire Palette */}
                            <div
                              className={`mt-4 pt-3.5 border-t ${style.dividerColor} flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-[#5C3A28]`}
                            >
                              <span className="uppercase tracking-[0.16em] font-semibold text-[#966B20]">
                                Attire:
                              </span>
                              <span className="font-medium text-[#2B1810]">
                                {session.attire}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Calendar Actions */}
                        <div className="mt-5 pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                          <a
                            href={buildGoogleCalendarUrl(day.date, session)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[#7D1128] text-[#FAF3E3] hover:bg-[#610C1E] transition-colors"
                          >
                            <CalendarPlus className="w-3.5 h-3.5 text-[#F3D37A]" />
                            Google Calendar
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              downloadSessionIcs(day.date, session)
                            }
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-[#C8963E]/70 text-[#7D1128] bg-[#FFFBF2] hover:bg-[#F3E6CC] transition-colors cursor-pointer"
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
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
