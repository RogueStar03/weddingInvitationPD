import rawDetails from '../../wedding-details.json';

export interface CeremonySession {
  timeOfDay: string;
  name: string;
  subtitle: string;
  description: string;
  attire: string;
  accent: 'marigold' | 'peacock' | 'sandalwood' | 'crimson';
  startHour24: number;
  startMinute: number;
  durationHours: number;
}

export interface WeddingDay {
  date: string;
  displayDate: string;
  dayLabel: string;
  sessions: CeremonySession[];
}

const SESSION_META: Record<
  string,
  Omit<CeremonySession, 'timeOfDay' | 'name'>
> = {
  Haldi: {
    subtitle: 'Ubtan, Marigold Showers & Joyful Blessings',
    description:
      'A sunlit morning of sacred turmeric, fragrant jasmine, folk melodies, and warm laughter as family and friends shower Priyanshi & Darshit with auspicious golden blessings.',
    attire: 'Shades of Marigold, Mustard & Ivory',
    accent: 'marigold',
    startHour24: 9,
    startMinute: 30,
    durationHours: 3,
  },
  Sangeet: {
    subtitle: 'Rhythm, Melodies & Family Celebrations',
    description:
      'As dusk settles over Ankleshwar, join both Kayasth families for an enchanting evening of soulful music, choreographed dances, sparkling lights, and joyous celebration.',
    attire: 'Peacock Jewel Tones & Festive Sparkle',
    accent: 'peacock',
    startHour24: 19,
    startMinute: 0,
    durationHours: 4,
  },
  Grahshanti: {
    subtitle: 'Sacred Vedic Harmony & Ancestral Blessings',
    description:
      'A serene morning invocation of peace, sacred mantras, and the ceremonial Mandap Mahurat—seeking divine grace and harmony for the couple’s new beginning.',
    attire: 'Traditional Silk, Bandhani & Warm Pastels',
    accent: 'sandalwood',
    startHour24: 9,
    startMinute: 0,
    durationHours: 3,
  },
  Wedding: {
    subtitle: 'Baraat Welcome, Varmala & Saptapadi Pheras',
    description:
      'The grand union of Priyanshi & Darshit—celebrating the Baraat welcome, garland exchange, sacred fire vows, and eternal togetherness surrounded by loved ones.',
    attire: 'Crimson, Antique Gold & Traditional Heritage',
    accent: 'crimson',
    startHour24: 18,
    startMinute: 30,
    durationHours: 5,
  },
};

export const weddingData = {
  couple: rawDetails.couple,
  venue: {
    ...rawDetails.venue,
    qrCodePath: './images/venue-qr.jpeg',
    embedQuery: encodeURIComponent(
      `${rawDetails.venue.name}, ${rawDetails.venue.address}`
    ),
  },
  media: {
    couplePhotoPath: './images/couple.jpeg',
    venueQrPath: './images/venue-qr.jpeg',
    songPath: (rawDetails.media as { song?: string }).song ?? null,
  },
  // Wedding ceremony main target in IST (+05:30): 26th Jan 2027 Evening
  weddingTimestampIso: '2027-01-26T18:30:00+05:30',
  days: rawDetails.events.map((day, idx): WeddingDay => ({
    date: day.date,
    displayDate: day.displayDate,
    dayLabel: idx === 0 ? 'Day I — Utsav Eve' : 'Day II — Shubh Vivah',
    sessions: day.sessions.map((s) => {
      const meta = SESSION_META[s.name] ?? {
        subtitle: 'Sacred Wedding Celebration',
        description: 'Join us with your blessings and warm presence.',
        attire: 'Traditional Festive Attire',
        accent: 'crimson' as const,
        startHour24: s.timeOfDay.toLowerCase().includes('morning') ? 9 : 18,
        startMinute: 30,
        durationHours: 3,
      };
      return {
        timeOfDay: s.timeOfDay,
        name: s.name,
        ...meta,
      };
    }),
  })),
};
