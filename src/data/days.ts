/**
 * The Tree of Jesse reading plan.
 *
 * Source: "Advent Reading for the Jesse Tree", Antiochian Orthodox Christian Archdiocese of
 * North America (2020). Titles and symbols follow the source; Finnish titles are ours and are
 * to be reviewed.
 *
 * References use USFM book codes and the format "BOOK c:v-c:v", "BOOK c:v-v", "BOOK c" (whole
 * chapter) or "BOOK c-c" (whole chapters), always in English (WEB / NRSVA) numbering. The Finnish
 * source files use the same numbering for lookup and record the original Finnish numbers, so
 * Finnish pages still show Finnish numbering (e.g. Isaiah 9:6–7 is shown as Jesaja 9:5–6).
 * `refsFi` is only needed where the Finnish text must be looked up differently: the
 * deuterocanonical readings, which come from Biblia 1776 and follow its own numbering.
 *
 * Corrections to the source are marked "FIX:".
 */

import type { SeasonKind } from '../lib/season';

export interface DayEntry {
  kind: SeasonKind;
  n: number;
  /** File name (without .svg) of the day's symbol. */
  symbol: string;
  title: { en: string; fi: string };
  symbolName: { en: string; fi: string };
  refs: string[];
  /** Finnish lookup references, only when they differ from `refs`. */
  refsFi?: string[];
  /** A short note shown under the reference, e.g. about verse numbering. */
  refNote?: { en: string; fi: string };
}

const fast = (
  n: number,
  symbol: string,
  title: [string, string],
  symbolName: [string, string],
  refs: string[],
  extra: Partial<DayEntry> = {},
): DayEntry => ({
  kind: 'fast',
  n,
  symbol,
  title: { en: title[0], fi: title[1] },
  symbolName: { en: symbolName[0], fi: symbolName[1] },
  refs,
  ...extra,
});

const christmas = (...args: Parameters<typeof fast>): DayEntry => ({ ...fast(...args), kind: 'christmas' });

export const days: DayEntry[] = [
  // Creation and the Fall
  fast(1, 'sun', ['The Creation of the World', 'Maailman luominen'], ['the sun', 'aurinko'], ['GEN 1:1-2:4']),
  fast(2, 'first-people', ['The Creation of Man', 'Ihmisen luominen'], ['two people', 'kaksi ihmistä'], ['GEN 2:4-25']),
  fast(3, 'fruit', ['Expulsion from Paradise', 'Karkotus paratiisista'], ['the fruit', 'hedelmä'], ['GEN 3:1-24']),

  // Noah and the Patriarchs
  fast(4, 'rainbow', ['Noah', 'Nooa'], ['a rainbow', 'sateenkaari'], ['GEN 6:9-22', 'GEN 7', 'GEN 8']),
  fast(5, 'stars', ['Abraham', 'Abraham'], ['a sky full of stars', 'tähtitaivas'], [
    'GEN 12:1-7',
    'GEN 15:1-6',
    'GEN 17:1-9',
  ]),
  fast(6, 'altar', ['The Sacrifice of Isaac', 'Iisakin uhraaminen'], ['an altar', 'alttari'], ['GEN 22:1-18']),
  fast(7, 'ladder', ["Jacob's Ladder", 'Jaakobin tikapuut'], ['a ladder', 'tikapuut'], ['GEN 28:10-17']),
  fast(8, 'coat', ['Joseph and His Brothers', 'Joosef ja hänen veljensä'], ['the coat of many colours', 'kirjava viitta'], [
    'GEN 37:3-35',
  ]),
  fast(9, 'cow', ["Joseph's Elevation", 'Joosefin korotus'], ['a cow', 'lehmä'], ['GEN 41', 'GEN 42', 'GEN 43', 'GEN 45:1-16']),
  fast(10, 'lion', ["Israel's Blessing for Judah", 'Jaakobin siunaus Juudalle'], ['a lion', 'leijona'], [
    'GEN 49:1-2',
    'GEN 49:8-12',
  ]),

  // Moses and the Exodus
  fast(11, 'basket', ['The Infant Moses', 'Mooses-lapsi'], ['a basket', 'kaislakori'], ['EXO 1:8-22', 'EXO 2:1-10']),
  fast(12, 'burning-bush', ['Moses and the Burning Bush', 'Mooses ja palava pensas'], ['the burning bush', 'palava pensas'], [
    'EXO 3:1-20',
  ]),
  // FIX: the source line is garbled ("6:29- 7:6; 14- 8:15"); read as 7:14–8:15.
  fast(13, 'frog', ['The Plagues', 'Egyptin vitsaukset'], ['a frog', 'sammakko'], [
    'EXO 6:29-7:6',
    'EXO 7:14-8:15',
    'EXO 11:1',
    'EXO 12:1-13',
    'EXO 12:28-32',
  ]),
  fast(14, 'parted-sea', ['Israel Passes Through the Red Sea', 'Israel kulkee Punaisenmeren läpi'], ['the parted sea', 'jakautunut meri'], [
    'EXO 13:20-22',
    'EXO 14',
    'EXO 15:1-19',
  ]),
  fast(15, 'staff', ['Water in the Wilderness', 'Vesi erämaassa'], ["Moses' staff", 'Mooseksen sauva'], [
    'EXO 15:20-16:1',
    'EXO 17:1-7',
  ]),
  fast(16, 'tablets', ['The Commandments', 'Käskyt'], ['the stone tablets', 'kivitaulut'], ['EXO 24:12-18']),

  // Judges and Kings
  fast(17, 'wheat', ['Ruth', 'Ruut'], ['a sheaf of wheat', 'viljalyhde'], ['RUT 1-4']),
  fast(18, 'horn', ['The Birth of Samuel', 'Samuelin syntymä'], ['a horn', 'sarvi'], ['1SA 1:1-2:10']),
  fast(19, 'lamp', ['Samuel and Eli', 'Samuel ja Eeli'], ['a lamp', 'lamppu'], ['1SA 3:1-20']),
  fast(20, 'sheep', ['David the Anointed King', 'Daavid, voideltu kuningas'], ['a sheep', 'lammas'], ['1SA 16:1-13']),
  fast(21, 'sling', ['David and Goliath', 'Daavid ja Goljat'], ['a sling', 'linko'], ['1SA 17:1-11', '1SA 17:32-54']),
  fast(22, 'footstool', ['David the Psalmist', 'Psalmien Daavid'], ['a footstool', 'astinlauta'], ['PSA 110'], {
    refNote: {
      en: 'Psalm 109 in the Septuagint numbering used in Orthodox service books.',
      fi: 'Ortodoksisissa jumalanpalveluskirjoissa käytetyssä Septuagintan numeroinnissa psalmi 109.',
    },
  }),
  fast(23, 'crown', ['King Solomon', 'Kuningas Salomo'], ['a crown', 'kruunu'], [
    '1KI 1:32-40',
    '1KI 2:1-4',
    '1KI 2:10',
    '1KI 2:12',
    '1KI 3:5-14',
  ]),

  // The Prophets
  fast(24, 'burning-altar', ['The Prophet Elijah', 'Profeetta Elia'], ['the burning altar stones', 'palavat alttarikivet'], [
    '1KI 18-19',
    '2KI 2:1-14',
  ]),
  fast(25, 'whale', ['The Prophet Jonah', 'Profeetta Joona'], ['a whale', 'valas'], ['JON 1:1-4:11']),
  // Biblia 1776 follows a different text of Tobit (chapter 11 has 18 verses there).
  fast(26, 'fish', ['Tobias', 'Tobias'], ['a fish', 'kala'], ['TOB 6:1-9:6', 'TOB 11:2-19', 'TOB 12:6', 'TOB 12:11-22'], {
    refsFi: ['TOB 6:1-9:6', 'TOB 11:2-18', 'TOB 12:6', 'TOB 12:11-22'],
  }),
  fast(27, 'scroll', ['Emmanuel', 'Immanuel'], ['a scroll', 'kirjakäärö'], ['ISA 7:10-16', 'ISA 8:1-4', 'ISA 8:8-10']),
  fast(28, 'throne', ['Rejoicing Foretold', 'Ennustettu ilo'], ['a throne', 'valtaistuin'], ['ISA 9:6-7', 'ISA 11:1-10']),
  fast(29, 'kings-camels', ['The Visit of Kings Foretold', 'Kuninkaiden tulo ennustetaan'], ['kings with camels', 'kuninkaat kameleineen'], [
    'ISA 60:1-7',
  ]),
  fast(30, 'stone-statue', ['Daniel', 'Daniel'], ['a stone smashing a statue', 'kivi murskaa kuvapatsaan'], [
    'DAN 2:31-36',
    'DAN 2:44-45',
  ]),
  // Daniel 3:1–88 in the Septuagint numbering: 3:1–23, then the Prayer of Azariah and the Song of
  // the Three Youths (3:24–88). WEB has the Greek Daniel; in Finnish, 3:1–23 comes from 1933/38
  // and the prayer and song from Biblia 1776 (verses 1–62 there = Septuagint 3:24–88).
  fast(31, 'flames', ['The Three Holy Youths', 'Kolme pyhää nuorukaista'], ['flames', 'liekit'], ['DAN 3:1-88'], {
    refsFi: ['DAN 3:1-23', 'AZA 1:1-62'],
    refNote: {
      en: 'Verse numbers follow the Septuagint, which includes the Prayer of Azariah and the Song of the Three Youths.',
      fi: 'Jakeiden numerointi Septuagintan mukaan; luku sisältää Asarjan rukouksen ja kolmen nuorukaisen kiitosvirren.',
    },
  }),
  fast(32, 'ark', ["God's Dwelling", 'Jumalan asumus'], ['the Ark of the Covenant', 'liitonarkki'], ['EXO 40', '1KI 8']),
  fast(33, 'mountain-cave', ['The Prayer of the Prophet Habakkuk', 'Profeetta Habakukin rukous'], ['a mountain with a cave', 'vuori ja luola'], [
    'HAB 3:2-19',
  ]),
  fast(34, 'open-book', ['The Wisdom, Word and Power of God', 'Jumalan viisaus, sana ja voima'], ['an open book', 'avoin kirja'], [
    'BAR 3:36-37',
    'BAR 4:1-4',
  ], {
    // Biblia 1776 numbers the passage 3:36–38 (as the source plan does); WEB numbers it 3:36–37.
    refsFi: ['BAR 3:36-38', 'BAR 4:1-4'],
  }),
  // The source gives Micah 5:1–4 (Septuagint/Hebrew numbering); English Bibles number it 5:2–5.
  fast(35, 'star-of-david', ['The Birth and the Star Foretold', 'Syntymä ja tähti ennustetaan'], ['the star of David', 'Daavidin tähti'], [
    'MIC 5:2-5',
  ]),

  // The Gospel
  fast(36, 'censer', ['Zechariah', 'Sakarias'], ['a censer', 'suitsutusastia'], ['LUK 1:5-25']),
  fast(37, 'angel', ['The Annunciation', 'Jumalansynnyttäjän ilmestys'], ['an angel', 'enkeli'], ['LUK 1:24-38']),
  fast(38, 'theotokos', ['The Visitation', 'Maria Elisabetin luona'], ['the Theotokos', 'Jumalansynnyttäjä'], ['LUK 1:39-56']),
  fast(39, 'joseph', ['Joseph the Betrothed', 'Joosef, Marian kihlattu'], ['Joseph', 'Joosef'], ['MAT 1']),
  // FIX: the source says "Luke 1:1-5"; the journey to Bethlehem is Luke 2:1–5.
  fast(40, 'manger', ['The Journey to Bethlehem', 'Matka Betlehemiin'], ['a manger', 'seimi'], ['LUK 2:1-5']),

  // The Twelve Days of Christmas
  christmas(1, 'infant', ['The Nativity of Christ', 'Kristuksen syntymä'], ['the Christ Child', 'Kristus-lapsi'], ['LUK 2:6-7']),
  christmas(2, 'radiant-light', ['The Light of the World', 'Maailman valo'], ['radiant light', 'säteilevä valo'], [
    'JHN 1:1-5',
    'JHN 1:10-14',
  ]),
  christmas(3, 'angel-trumpet', ["The Angels' Announcement", 'Enkelien ilmoitus'], ['an angel with a trumpet', 'enkeli ja pasuuna'], [
    'LUK 2:8-14',
  ]),
  christmas(4, 'shepherd-standing', ['The Shepherds Prepare', 'Paimenet lähtevät'], ['a standing shepherd', 'seisova paimen'], [
    'LUK 2:15',
  ]),
  christmas(5, 'shepherd-kneeling', ['The Shepherds Visit', 'Paimenet seimen ääressä'], ['a kneeling shepherd', 'polvistuva paimen'], [
    'LUK 2:16-20',
  ]),
  christmas(6, 'star-bethlehem', ['The Star of Bethlehem', 'Betlehemin tähti'], ['the star', 'tähti'], ['MAT 2:1-2']),
  // The source gives no symbol for this day; a palace was agreed.
  christmas(7, 'palace', ['The Wise Men Visit Herod', 'Tietäjät Herodeksen luona'], ["Herod's palace", 'Herodeksen palatsi'], [
    'MAT 2:3-7',
  ]),
  christmas(8, 'banner', ['The Naming of Jesus', 'Jeesuksen nimenanto'], ['a banner with the Name', 'viiri ja nimi'], [
    'LUK 2:20-21',
    'GEN 17:1-14',
  ]),
  // The source gives no symbol for this day; the three gifts were agreed.
  christmas(9, 'gifts', ['The Visit of the Wise Men', 'Tietäjien vierailu'], ['the three gifts', 'kolme lahjaa'], ['MAT 2:9-12']),
  christmas(10, 'sword', ['The Flight into Egypt', 'Pako Egyptiin'], ['a sword', 'miekka'], ['MAT 2:13-23']),
  christmas(11, 'dove', ['The Song of Zechariah', 'Sakariaan kiitosvirsi'], ['a dove', 'kyyhky'], ['LUK 1:57-64', 'LUK 1:67-80']),
  christmas(12, 'sandal', ['John the Baptist', 'Johannes Kastaja'], ['a sandal', 'sandaali'], ['LUK 3:1-22']),
];

export function findDay(kind: SeasonKind, n: number): DayEntry {
  const day = days.find((d) => d.kind === kind && d.n === n);
  if (!day) throw new Error(`No reading for ${kind} day ${n}`);
  return day;
}
