
import type { ZodiacSign, Month } from './types';

export const MONTHS: Month[] = [
  { value: 1, name: 'January', days: 31 },
  { value: 2, name: 'February', days: 29 },
  { value: 3, name: 'March', days: 31 },
  { value: 4, name: 'April', days: 30 },
  { value: 5, name: 'May', days: 31 },
  { value: 6, name: 'June', days: 30 },
  { value: 7, name: 'July', days: 31 },
  { value: 8, name: 'August', days: 31 },
  { value: 9, name: 'September', days: 30 },
  { value: 10, name: 'October', days: 31 },
  { value: 11, name: 'November', days: 30 },
  { value: 12, name: 'December', days: 31 },
];

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    name: 'Aries',
    symbol: '♈',
    dateRange: 'Mar 21 - Apr 19',
    startMonth: 3, startDay: 21, endMonth: 4, endDay: 19,
    description: 'Aries loves to be number one. They are bold, ambitious, and dive headfirst into even the most challenging situations.'
  },
  {
    name: 'Taurus',
    symbol: '♉',
    dateRange: 'Apr 20 - May 20',
    startMonth: 4, startDay: 20, endMonth: 5, endDay: 20,
    description: 'Taurus is an earth sign represented by the bull. They enjoy relaxing in serene, bucolic environments surrounded by soft sounds and soothing aromas.'
  },
  {
    name: 'Gemini',
    symbol: '♊',
    dateRange: 'May 21 - Jun 20',
    startMonth: 5, startDay: 21, endMonth: 6, endDay: 20,
    description: 'Gemini is a mutable air sign, represented by the celestial twins. This sign is all about communication, curiosity, and adaptability.'
  },
  {
    name: 'Cancer',
    symbol: '♋',
    dateRange: 'Jun 21 - Jul 22',
    startMonth: 6, startDay: 21, endMonth: 7, endDay: 22,
    description: 'Cancer is a cardinal water sign. Represented by the crab, this crustacean seamlessly weaves between the sea and shore, representing their ability to exist in both emotional and material realms.'
  },
  {
    name: 'Leo',
    symbol: '♌',
    dateRange: 'Jul 23 - Aug 22',
    startMonth: 7, startDay: 23, endMonth: 8, endDay: 22,
    description: 'Leo is a fixed fire sign. They are the kings and queens of the celestial jungle. They’re delighted to embrace their royal status: vivacious, theatrical, and passionate.'
  },
  {
    name: 'Virgo',
    symbol: '♍',
    dateRange: 'Aug 23 - Sep 22',
    startMonth: 8, startDay: 23, endMonth: 9, endDay: 22,
    description: 'Virgo is a mutable earth sign. They are logical, practical, and systematic in their approach to life. This earth sign is a perfectionist at heart.'
  },
  {
    name: 'Libra',
    symbol: '♎',
    dateRange: 'Sep 23 - Oct 22',
    startMonth: 9, startDay: 23, endMonth: 10, endDay: 22,
    description: 'Libra is a cardinal air sign. Represented by the scales, this sign is obsessed with symmetry and strives to create equilibrium in all areas of life.'
  },
  {
    name: 'Scorpio',
    symbol: '♏',
    dateRange: 'Oct 23 - Nov 21',
    startMonth: 10, startDay: 23, endMonth: 11, endDay: 21,
    description: 'Scorpio is a fixed water sign. They are known for their passion, determination, and magnetic personality. Elusive and mysterious, this water sign uses emotional energy as fuel.'
  },
  {
    name: 'Sagittarius',
    symbol: '♐',
    dateRange: 'Nov 22 - Dec 21',
    startMonth: 11, startDay: 22, endMonth: 12, endDay: 21,
    description: 'Sagittarius is a mutable fire sign. Represented by the archer, they are always on a quest for knowledge, launching their pursuits like blazing arrows.'
  },
  {
    name: 'Capricorn',
    symbol: '♑',
    dateRange: 'Dec 22 - Jan 19',
    startMonth: 12, startDay: 22, endMonth: 1, endDay: 19,
    description: 'Capricorn is a cardinal earth sign. They are masters of self-control and have the ability to lead the way, skilled at navigating both the material and emotional realms.'
  },
  {
    name: 'Aquarius',
    symbol: '♒',
    dateRange: 'Jan 20 - Feb 18',
    startMonth: 1, startDay: 20, endMonth: 2, endDay: 18,
    description: 'Aquarius is the last air sign of the zodiac. Despite the "aqua" in its name, they are innovative, progressive, and shamelessly revolutionary.'
  },
  {
    name: 'Pisces',
    symbol: '♓',
    dateRange: 'Feb 19 - Mar 20',
    startMonth: 2, startDay: 19, endMonth: 3, endDay: 20,
    description: 'Pisces is a mutable water sign. As the final sign, Pisces has absorbed every lesson — the joys and the pains, the hopes and the fears — learned by all other signs.'
  },
];
