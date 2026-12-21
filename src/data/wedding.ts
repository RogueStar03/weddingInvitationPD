import rawDetails from '../../wedding-details.json';

export interface CeremonySession {
  id: string;
  timeOfDay: 'morning' | 'evening';
  timeBadgeLabel: string;
  timeDisplay: string;
  name: string;
  verse: string;
  venueNote?: {
    title: string;
    address: string;
  };
  accent: 'marigold' | 'peacock' | 'sandalwood' | 'crimson';
  illustration: {
    webp: string;
    png: string;
    alt: string;
    width: number;
    height: number;
    compact?: boolean;
  };
  startHour24: number;
  startMinute: number;
  durationHours: number;
}

export interface WeddingDay {
  date: string;
  displayDate: string;
  dayLabel: string;
  tabLabel: string;
  samvatLine: string;
  sessions: CeremonySession[];
}

export interface FamilyPair {
  left: string;
  right: string;
}

const GUJARATI_DAYS: WeddingDay[] = [
  {
    date: '2027-01-25',
    displayDate: '25 જાન્યુઆરી 2027',
    dayLabel: 'દિવસ 1 — સોમવાર',
    tabLabel: 'દિવસ 1 • 25 જાન્યુઆરી 2027',
    samvatLine: 'સંવત 2083 ના પોષ વદ ચોથ ને સોમવાર તા. 25/01/2027 ના શુભ દિને',
    sessions: [
      {
        id: 'ganesh-sthapana',
        timeOfDay: 'morning',
        timeBadgeLabel: 'સવારે 9:30 કલાકે',
        timeDisplay: 'સવારે 9:30 કલાકે.',
        name: 'ગણેશ સ્થાપના',
        verse:
          '” ॥ વક્રતુંડ મહાકાય, સૂર્યકોટિ સમપ્રભ, નિર્વિઘ્નં કુરુમેદેવ, સર્વકાર્યેષુ સર્વદા ॥ ગણપતિ બાપાના પાવન આશીર્વાદ સાથે લગ્નોત્સવનો શુભારંભ...”',
        accent: 'crimson',
        illustration: {
          webp: './images/ganesh-sthapana.webp',
          png: './images/ganesh-sthapana.png',
          alt: 'ગણેશ સ્થાપનાનું વૉટરકલર ચિત્ર',
          width: 589,
          height: 506,
        },
        startHour24: 9,
        startMinute: 30,
        durationHours: 1,
      },
      {
        id: 'pithi',
        timeOfDay: 'morning',
        timeBadgeLabel: 'સવારે 10:30 કલાકે',
        timeDisplay: 'સવારે 10:30 કલાકે.',
        name: 'પીઠી',
        verse:
          '” હળદરના રંગે રંગાશે લાડકડીના ગાલ, સ્નેહીજનોના આશીર્વાદ થી ખીલશે ખુશીઓની મશાલ”',
        accent: 'marigold',
        illustration: {
          webp: './images/haldi.webp',
          png: './images/haldi.png',
          alt: 'પીઠી પ્રસંગનું વૉટરકલર ચિત્ર',
          width: 836,
          height: 472,
        },
        startHour24: 10,
        startMinute: 30,
        durationHours: 2.5,
      },
      {
        id: 'garba-sangeet',
        timeOfDay: 'evening',
        timeBadgeLabel: 'સાંજે 6:00 કલાકે',
        timeDisplay: 'સાંજે 6:00 કલાકે.',
        name: 'ગરબા-સંગીત સંધ્યા',
        verse:
          '” સૂર હશે સંગીતના, તાલ હશે ઢોલના, રંગ હશે ગરબાના અને ઉમંગ હશે દિલના... સ્નેહીજનોના સંગાથે સજશે મહેફીલ, આવો લગ્નોત્સવની સાંજને બનાવીએ યાદગાર !”',
        venueNote: {
          title: '॥ રમઝટ સ્થળ ॥',
          address: 'રમણ મુળજી હોલ, ભરૂચી નાકા, અંકલેશ્વર.',
        },
        accent: 'peacock',
        illustration: {
          webp: './images/sangeet.webp',
          png: './images/sangeet.png',
          alt: 'ગરબા-સંગીત સંધ્યાનું વૉટરકલર ચિત્ર',
          width: 836,
          height: 469,
        },
        startHour24: 18,
        startMinute: 0,
        durationHours: 4,
      },
    ],
  },
  {
    date: '2027-01-26',
    displayDate: '26 જાન્યુઆરી 2027',
    dayLabel: 'દિવસ 2 — મંગળવાર',
    tabLabel: 'દિવસ 2 • 26 જાન્યુઆરી 2027',
    samvatLine: 'સંવત 2083 ના પોષ વદ પાંચમ ને મંગળવાર તા. 26/01/2027 ના શુભ દિને',
    sessions: [
      {
        id: 'mandap-muhurat',
        timeOfDay: 'morning',
        timeBadgeLabel: 'સવારે 7:30 કલાકે',
        timeDisplay: 'સવારે 7:30 કલાકે.',
        name: 'મંડપ મુહુર્ત',
        verse: '” ઢોલીડાના ઢોલે, શરણાઈના શૂરે, રૂડા માંડવડા રોપાશે...”',
        accent: 'sandalwood',
        illustration: {
          webp: './images/mandap-muhurat.webp',
          png: './images/mandap-muhurat.png',
          alt: 'મંડપ મુહુર્તનું વૉટરકલર ચિત્ર',
          width: 743,
          height: 538,
        },
        startHour24: 7,
        startMinute: 30,
        durationHours: 0.5,
      },
      {
        id: 'grahshanti',
        timeOfDay: 'morning',
        timeBadgeLabel: 'સવારે 8:00 કલાકે',
        timeDisplay: 'સવારે 8:00 કલાકે.',
        name: 'ગ્રહશાંતિ',
        verse:
          '” વેદ મંત્રોના પવિત્ર ગુંજારવ સાથે, કુળદેવીના આશીર્વાદ ની સાથે, સુખ, શાંતિ અને સમૃદ્ધિના સંકલ્પ સાથે, આવો ઉજવીએ ગ્રહશાંતિનો પાવન પ્રસંગ...”',
        accent: 'sandalwood',
        illustration: {
          webp: './images/grahshanti.webp',
          png: './images/grahshanti.png',
          alt: 'ગ્રહશાંતિ હવનનું વૉટરકલર ચિત્ર',
          width: 667,
          height: 477,
        },
        startHour24: 8,
        startMinute: 0,
        durationHours: 3,
      },
      {
        id: 'priti-bhojan',
        timeOfDay: 'evening',
        timeBadgeLabel: 'સાંજે 6:30 કલાકે',
        timeDisplay: 'સાંજે 6:30 કલાકે.',
        name: 'પ્રીતિ ભોજન',
        verse:
          '” લગ્નના આ મંગલમય અવસરે, આપશ્રી સહ પરિવાર પધારી અમારા આનંદના સહભાગી બની, પ્રીતિ ભોજન સ્વીકારો.”',
        accent: 'marigold',
        illustration: {
          webp: './images/priti-bhojan.webp',
          png: './images/priti-bhojan.png',
          alt: 'પ્રીતિ ભોજન પ્રસંગનું વૉટરકલર ચિત્ર',
          width: 690,
          height: 417,
        },
        startHour24: 18,
        startMinute: 30,
        durationHours: 3,
      },
      {
        id: 'hast-melap',
        timeOfDay: 'evening',
        timeBadgeLabel: 'સાંજે 7:00 કલાકે',
        timeDisplay: 'સાંજે 7:00 કલાકે.',
        name: 'હસ્ત મેળાપ',
        verse:
          '” શુભ ઘડી, શુભ મુહુર્તે, વેદ મંત્રોના પવિત્ર નાદ સાથે, સ્નેહ અને સંસ્કારના બંધને બંધાશે બે પવિત્ર હૃદય...”',
        accent: 'crimson',
        illustration: {
          webp: './images/wedding.webp',
          png: './images/wedding.png',
          alt: 'હસ્ત મેળાપ અને લગ્ન મંડપનું વૉટરકલર ચિત્ર',
          width: 834,
          height: 493,
        },
        startHour24: 19,
        startMinute: 0,
        durationHours: 3.5,
      },
    ],
  },
];

export const weddingData = {
  couple: {
    bride: {
      name: 'પ્રિયાંશી',
      displayTitle: 'ચિ. પ્રિયાંશી',
      father: 'સંજયકુમાર ચંપકભાઈ કાયસ્થ',
      mother: 'પ્રતિમાબેન સંજયકુમાર કાયસ્થ',
    },
    groom: {
      name: 'દર્શિતકુમાર',
      displayTitle: 'ચિ. દર્શિતકુમાર',
      father: 'હેમંતભાઈ કંચનલાલ કાયસ્થ',
      mother: 'પ્રતિક્ષાબેન હેમંતભાઈ કાયસ્થ',
      city: 'વડોદરા નિવાસી',
    },
  },
  venue: {
    ...rawDetails.venue,
    nameGu: 'રમણ મુળજી હોલ, અંકલેશ્વર',
    hallShortGu: 'રમણ મુળજી હોલ',
    cityGu: 'અંકલેશ્વર, ગુજરાત',
    addressGu: 'રમણ મુળજી હોલ, એન. ડી. નગર પાસે, ભરૂચી નાકા, અંકલેશ્વર - 393001.',
    mapBadgeGu: 'રમણ મુળજી હોલ • ભરૂચી નાકા, અંકલેશ્વર',
    qrCodePath: './images/venue-qr.jpeg',
    embedQuery: encodeURIComponent(
      `${rawDetails.venue.name}, ${rawDetails.venue.address}`
    ),
  },
  residence: {
    title: 'નિમંત્રક',
    names: [
      'શ્રી સંજયકુમાર ચંપકભાઈ કાયસ્થ',
      'અ.સૌ. પ્રતિમાબેન સંજયકુમાર કાયસ્થ',
      'ચિ. અભિષેક સંજયકુમાર કાયસ્થ',
    ],
    address:
      'A-5, શિવદર્શન બંગ્લોઝ, રવિદર્શનની બાજુમાં, નવીદીવીની સામે, ભરૂચીનાકા, અંકલેશ્વર - 393001.',
    phones: ['9825362684', '9638796077'],
  },
  mosaal: {
    title: '॥ હરખના હૈયે આવકારતા મોસાળ ॥',
    verse:
      'ચિ. પ્રિયાંશીના મામેરાની રૂડી છાબો લઈને, આનંદની સીમા પાર કરી બહેનના આંગણે અવસર આવ્યો છે અનેરો, ચાલો રૂડા મામેરા શોભાવીએ.',
    pairs: [
      {
        left: 'સ્વ. શ્રી ભૂપેન્દ્રભાઈ નટવરલાલ કાયસ્થ',
        right: 'સ્વ. જ્યોત્સનાબેન ભૂપેન્દ્રભાઈ કાયસ્થ',
      },
      {
        left: 'સ્વ. સ્નેહલભાઈ ભૂપેન્દ્રભાઈ કાયસ્થ',
        right: 'સ્વ. સ્મીતાબેન ભૂપેન્દ્રભાઈ કાયસ્થ',
      },
      {
        left: 'શ્રી અજયકુમાર હસમુખલાલ કાયસ્થ',
        right: 'અ.સૌ. મનીષાબેન અજયકુમાર કાયસ્થ',
      },
      {
        left: 'શ્રી રાજલકુમાર અલ્પેશભાઈ કાયસ્થ',
        right: 'અ.સૌ. યેશાબેન રાજલકુમાર કાયસ્થ',
      },
      {
        left: 'ચિ. કુશ અજયભાઈ કાયસ્થ',
        right: 'ચિ. ક્રિશ અજયભાઈ કાયસ્થ',
      },
    ] as FamilyPair[],
  },
  mithoTahuko: {
    title: '॥ મીઠો ટહુકો ॥',
    abhishek:
      'પાંપણની જાજમ પાથરી પ્રતિક્ષા કરીશું આપના આગમનની, પારકી થઈ રહી છે, પોતાની આંખડી ભીની થઈ સહુની -"દીદી" જાય છે મુકીને મમતા પિયરની, - અભિષેક...',
    kids:
      'હસતી અને હસાવતી, સુંદર અને સોહામણી, માણેક કરતા મોંઘી, સોના કરતા સવાયી, રૂપા કરતા રૂડી એવી મારી લાડલી વ્હાલસોયી માસી અને ફોઈ ... - હેત્વી, અન્વી, ક્રિશીવ, પ્રિયાંશ, ધ્રિત, રૂદ્રાંશ,',
  },
  blessingPoem: {
    heading: '॥ આશીર્વચન તને વ્હાલી દિકરી... પ્રિયાંશી... ॥',
    stanza1: [
      'તને પાંખો તો આપી છે, હવે ક્ષિતિજે ઉડવાની મોકળાશ મળે....',
      'પ્રભુતામા પગલા પડતા જ તને આનંદની અઢળક ભીનાશ મળે...',
      'અમારા આંગણે ઉગેલા પુષ્પ થકી, હવે સાસરે સર્વત્ર સુવાસ મળે...',
      'તુ લક્ષ્મી તો છે જ, તારા રૂપે અષ્ટલક્ષ્મીનો અમને અવતાર મળે...',
    ],
    stanza2: [
      'પારણે થી પાનેતર સુધી પહોંચેલ મારી વ્હાલી દીકરીને...',
      'અમારી પ્રાર્થનાનો સાક્ષાત્કાર છે તુ, ઘરને સજીવ કરતી મીઠો સહવાસ છે તુ,',
      'કોણ કહે છે દીકરી પારકી થાપણ છે ?',
      'પિયર અને સાસરાના JOINT ACCOUNT માં મુકેલ પારસમણી નો પ્રકાશ છે તુ...',
      'ગુણો નો કરિયાવર આપું છું તને, બાકી સંસ્કારોની સાચી ભીનાશ છે તુ...',
      'હંમેશા યાદ રાખજે, મમ્મીનો પડછાયો અને અમારી આત્માનો ધબકાર છે તુ...',
    ],
    signature: '- મમ્મી, પપ્પા, અભિ.',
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
    songPath: encodeURI(
      './audio/Lakhi Re Kankotari  Harissh Patel  Official Kankotari Song 2025  Traditional Wedding Vibes - HARISSH PATEL-128k.mp3'
    ),
  },
  // Hast Melap ceremony target in IST (+05:30): 26th Jan 2027, 7:00 PM
  weddingTimestampIso: '2027-01-26T19:00:00+05:30',
  days: GUJARATI_DAYS,
};
