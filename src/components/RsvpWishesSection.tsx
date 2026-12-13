import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Heart,
  MessageCircleHeart,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { CornerFiligree, JharokhaDivider } from './RoyalMotifs';

interface BlessingEntry {
  id: string;
  name: string;
  side: string;
  guests: string;
  attending: boolean;
  events: string[];
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'priyanshi_darshit_rsvp_blessings_v1';

const DEFAULT_BLESSINGS: BlessingEntry[] = [
  {
    id: 'seed-1',
    name: 'Sanjaykumar & Pratimaben Kayasth',
    side: 'Bride’s Parents • Ankleshwar',
    guests: 'Hosts',
    attending: true,
    events: ['Haldi', 'Sangeet', 'Grahshanti', 'Wedding'],
    message:
      'With immense joy in our hearts, we look forward to welcoming you and celebrating our daughter Priyanshi’s wedding with Darshit.',
    createdAt: 'From the Hosts',
  },
];

const ALL_CEREMONIES = ['Haldi', 'Sangeet', 'Grahshanti', 'Wedding'];

export const RsvpWishesSection: React.FC<{ onCelebrate: () => void }> = ({
  onCelebrate,
}) => {
  const [name, setName] = useState('');
  const [side, setSide] = useState('Family & Relatives');
  const [guests, setGuests] = useState('2');
  const [attending, setAttending] = useState(true);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([
    'Sangeet',
    'Wedding',
  ]);
  const [message, setMessage] = useState('');
  const [submittedEntry, setSubmittedEntry] = useState<BlessingEntry | null>(
    null
  );
  const [copiedMsg, setCopiedMsg] = useState(false);

  const [blessings, setBlessings] = useState<BlessingEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BlessingEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage read errors
    }
    return DEFAULT_BLESSINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blessings));
    } catch {
      // ignore storage write errors
    }
  }, [blessings]);

  const toggleEvent = (ev: string) => {
    setSelectedEvents((prev) =>
      prev.includes(ev) ? prev.filter((item) => item !== ev) : [...prev, ev]
    );
  };

  const buildWhatsappSummary = (entry: BlessingEntry) => {
    const status = entry.attending
      ? `Joyfully attending (${entry.guests} guest${entry.guests === '1' ? '' : 's'})`
      : 'Sending warm blessings from afar';
    const ceremonies =
      entry.attending && entry.events.length > 0
        ? `\nCeremonies: ${entry.events.join(', ')}`
        : '';
    return `Namaste! Wedding RSVP for Priyanshi & Darshit (Bride's Family Invitation):\n\nName: ${entry.name}\nRelation: ${entry.side}\nResponse: ${status}${ceremonies}\nBlessings: "${entry.message}"`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const entry: BlessingEntry = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      side,
      guests,
      attending,
      events: attending ? selectedEvents : [],
      message:
        message.trim() ||
        'Wishing Priyanshi & Darshit a lifetime of love, laughter, and happiness!',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
    };

    setBlessings((prev) => [entry, ...prev]);
    setSubmittedEntry(entry);
    setName('');
    setMessage('');
    onCelebrate();
  };

  const handleCopyRsvp = async (entry: BlessingEntry) => {
    try {
      await navigator.clipboard.writeText(buildWhatsappSummary(entry));
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <section id="rsvp" className="relative scroll-mt-20 py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#966B20] font-semibold">
            Your Gracious Presence
          </p>
          <h2 className="mt-2 font-[var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#7D1128]">
            RSVP &amp; Guest Blessings
          </h2>
          <JharokhaDivider label="Bless The Couple" />
          <p className="font-[var(--font-serif)] italic text-lg sm:text-xl text-[#5C3A28] max-w-2xl mx-auto">
            Let our family know when to welcome you and leave a heartfelt blessing for Priyanshi &amp; Darshit.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Royal RSVP Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 relative rounded-3xl bg-[#FAF3E3] border-2 border-[#C8963E]/65 p-6 sm:p-8 shadow-[0_20px_50px_rgba(43,24,16,0.1)] overflow-hidden"
          >
            <CornerFiligree position="tl" color="#C8963E" />
            <CornerFiligree position="tr" color="#C8963E" />

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-1.5"
                >
                  Your Full Name *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aarav & Meera Patel"
                  className="w-full rounded-xl bg-white/85 border border-[#C8963E]/60 px-4 py-3 text-sm text-[#2B1810] placeholder:text-[#9C7E69] focus:outline-none focus:ring-2 focus:ring-[#7D1128]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rsvp-side"
                    className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-1.5"
                  >
                    Relation
                  </label>
                  <select
                    id="rsvp-side"
                    value={side}
                    onChange={(e) => setSide(e.target.value)}
                    className="w-full rounded-xl bg-white/85 border border-[#C8963E]/60 px-3.5 py-3 text-sm text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#7D1128]"
                  >
                    <option value="Family & Relatives">
                      Family &amp; Relatives
                    </option>
                    <option value="Friend of Priyanshi">
                      Friend of Priyanshi
                    </option>
                    <option value="Family Friend / Well-Wisher">
                      Family Friend / Well-Wisher
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-1.5"
                  >
                    Number of Guests
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#966B20] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="rsvp-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full rounded-xl bg-white/85 border border-[#C8963E]/60 pl-10 pr-3.5 py-3 text-sm text-[#2B1810] focus:outline-none focus:ring-2 focus:ring-[#7D1128]"
                    >
                      {['1', '2', '3', '4', '5', '6+'].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Attendance Toggle */}
              <div>
                <span className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-2">
                  Will You Join Us?
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setAttending(true)}
                    className={`rounded-xl py-2.5 px-3 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      attending
                        ? 'bg-[#7D1128] text-[#FAF3E3] border-[#7D1128] shadow'
                        : 'bg-white/75 text-[#5C3A28] border-[#C8963E]/50'
                    }`}
                  >
                    Joyfully Attending
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending(false)}
                    className={`rounded-xl py-2.5 px-3 text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      !attending
                        ? 'bg-[#0F4C5C] text-[#FAF3E3] border-[#0F4C5C] shadow'
                        : 'bg-white/75 text-[#5C3A28] border-[#C8963E]/50'
                    }`}
                  >
                    Sending Blessings
                  </button>
                </div>
              </div>

              {/* Ceremony Checkboxes */}
              {attending && (
                <div>
                  <span className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-2">
                    Ceremonies Attending
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ALL_CEREMONIES.map((ev) => {
                      const active = selectedEvents.includes(ev);
                      return (
                        <button
                          key={ev}
                          type="button"
                          onClick={() => toggleEvent(ev)}
                          className={`rounded-xl py-2 px-2.5 text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#C8963E]/25 border-[#966B20] text-[#7D1128]'
                              : 'bg-white/65 border-[#C8963E]/40 text-[#6F523E]'
                          }`}
                        >
                          {active ? '✓ ' : ''}
                          {ev}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold mb-1.5"
                >
                  Blessing or Note for Priyanshi &amp; Darshit
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Wishing Priyanshi & Darshit a lifetime of love, laughter, and happiness!"
                  className="w-full rounded-xl bg-white/85 border border-[#C8963E]/60 px-4 py-3 text-sm text-[#2B1810] placeholder:text-[#9C7E69] focus:outline-none focus:ring-2 focus:ring-[#7D1128]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold tracking-wide bg-gradient-to-r from-[#7D1128] via-[#961834] to-[#7D1128] text-[#FAF3E3] shadow-[0_12px_28px_rgba(125,17,40,0.3)] hover:brightness-110 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#F3D37A]" />
                <span>Post Blessing &amp; Confirm RSVP</span>
              </button>
            </form>

            {/* Post-submit WhatsApp & Copy Card */}
            <AnimatePresence>
              {submittedEntry && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 rounded-2xl bg-[#0F4C5C]/10 border border-[#0F4C5C]/35 p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#0F4C5C]">
                        Dhanyawad, {submittedEntry.name}! Your blessing is on the wall.
                      </p>
                      <p className="text-xs text-[#462E22] mt-1">
                        Share your confirmation directly with the family on WhatsApp:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(
                            buildWhatsappSummary(submittedEntry)
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[#128C7E] text-white hover:bg-[#0D7065] transition-colors"
                        >
                          <MessageCircleHeart className="w-3.5 h-3.5" />
                          Share via WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopyRsvp(submittedEntry)}
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border border-[#0F4C5C]/40 text-[#0F4C5C] bg-white/80 hover:bg-white cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {copiedMsg ? 'Copied!' : 'Copy RSVP Text'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Royal Guest Blessings Wall */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C8963E]" />
                <h3 className="font-[var(--font-serif)] text-2xl font-bold text-[#7D1128]">
                  Wall of Blessings
                </h3>
              </div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#966B20] font-semibold">
                {blessings.length} {blessings.length === 1 ? 'Wish' : 'Wishes'}
              </span>
            </div>

            <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
              {blessings.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative rounded-2xl bg-[#FAF3E3]/95 border border-[#C8963E]/55 p-5 shadow-[0_10px_28px_rgba(43,24,16,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-[var(--font-serif)] text-xl font-bold text-[#2B1810] flex items-center gap-2">
                        <Heart className="w-4 h-4 text-[#7D1128] fill-[#7D1128]/20" />
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#966B20] font-medium mt-0.5">
                        {item.side}
                        {item.attending && item.events.length > 0
                          ? ` • Attending ${item.events.join(', ')}`
                          : ''}
                      </p>
                    </div>
                    <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F3E6CC] text-[#7D1128] font-semibold shrink-0">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="mt-3 font-[var(--font-serif)] italic text-base sm:text-lg text-[#462E22] leading-relaxed">
                    “{item.message}”
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
