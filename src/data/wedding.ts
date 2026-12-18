import rawDetails from '../../wedding-details.json';

export interface CeremonySession {
  timeOfDay: string;
  name: string;
  subtitle: string;
  description: string;
  attire: string;
  accent: 'marigold' | 'peacock' | 'sandalwood' | 'crimson';
  illustration: {
    webp: string;
    png: string;
    alt: string;
    width: number;
    height: number;
  };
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
    illustration: {
      webp: './images/haldi.webp',
      png: './images/haldi.png',
      alt: 'Watercolor illustration of brass bowls filled with turmeric, marigold blossoms, and banana leaves for the Haldi ceremony',
      width: 836,
      height: 472,
    },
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
    illustration: {
      webp: './images/sangeet.webp',
      png: './images/sangeet.png',
      alt: 'Watercolor illustration of a couple dancing with dholak and tabla drums under festive lights for Sangeet night',
      width: 836,
      height: 469,
    },
    startHour24: 19,
    startMinute: 0,
    durationHours: 4,
  },
  Grahshanti: {
    subtitle: 'Sacred Vedic Harmony & Ancestral Blessings',
    description:
      'A serene morning invocation of peace, sacred mantras, henna adornments, and the ceremonial Mandap Mahurat—seeking divine grace and harmony for the couple’s new beginning.',
    attire: 'Traditional Silk, Bandhani & Warm Pastels',
    accent: 'sandalwood',
    illustration: {
      webp: './images/mehendi.webp',
      png: './images/mehendi.png',
      alt: 'Watercolor illustration of henna-adorned bridal hands with bangles and floral vines',
      width: 834,
      height: 450,
    },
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
    illustration: {
      webp: './images/wedding.webp',
      png: './images/wedding.png',
      alt: 'Watercolor illustration of an ornate floral wedding mandap with the sacred havan fire',
      width: 834,
      height: 493,
    },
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
    couplePhotoWebpPath: './images/couple.webp',
    pictureFramePath: './images/pictureFrame.png',
    pictureFrameWebpPath: './images/pictureFrame.webp',
    countdownTopPath: './images/countdown-top.png',
    countdownTopWebpPath: './images/countdown-top.webp',
    countdownBottomPath: './images/countdown-bottom.png',
    countdownBottomWebpPath: './images/countdown-bottom.webp',
    messageTopPath: './images/message-top.png',
    messageTopWebpPath: './images/message-top.webp',
    messageBottomPath: './images/message-bottom.png',
    messageBottomWebpPath: './images/message-bottom.webp',
    venueBannerPath: './images/Venue.png',
    venueBannerWebpPath: './images/venue.webp',
    venueQrPath: './images/venue-qr.jpeg',
    ganeshaPath: './images/Ganesha.png',
    ganeshaWebpPath: './images/ganesha.webp',
    heroTemplePath: './images/hero.png',
    heroTempleWebpPath: './images/hero.webp',
    heroTempleMobileWebpPath: './images/hero-mobile.webp',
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
        illustration: {
          webp: './images/wedding.webp',
          png: './images/wedding.png',
          alt: 'Watercolor wedding ceremony illustration',
          width: 834,
          height: 493,
        },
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
