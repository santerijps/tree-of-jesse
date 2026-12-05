import type { Lang } from './routes';

/**
 * UI strings. `{n}` is replaced with a number. Plural forms: `_one` / `_other`.
 * Finnish strings are to be reviewed by a native speaker before launch.
 */
const strings = {
  en: {
    siteTitle: 'The Tree of Jesse',
    siteTagline: 'Daily readings for the Nativity Fast',
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    navHome: 'Home',
    navCalendar: 'Calendar',
    navReadings: 'All readings',
    navNativityFast: 'The Nativity Fast',
    navTreeOfJesse: 'The Tree of Jesse',
    navAbout: 'About',
    switchLanguage: 'Suomeksi',
    darkMode: 'Dark mode',
    footerSource: 'Reading plan: Antiochian Orthodox Christian Archdiocese of North America.',
    footerAbout: 'Sources, credits and accessibility',

    fastDayLong: 'Day {n} of the Nativity Fast',
    fastDayShort: 'Day {n}',
    christmasDayLong: 'Day {n} of the Twelve Days of Christmas',
    christmasDayShort: 'Christmas, day {n}',
    fastName: 'The Nativity Fast',
    christmasName: 'The Twelve Days of Christmas',

    todayHeading: "Today's reading",
    readToday: "Read today's passage",
    chooseDay: 'Choose a day',
    chooseDayIntro: 'Read the passage for any day of the Nativity Fast and the Twelve Days of Christmas.',
    untilNativity_one: '{n} day until the Nativity of Christ',
    untilNativity_other: '{n} days until the Nativity of Christ',
    nativityToday: 'Christ is born! Glorify Him!',
    outOfSeasonHeading: 'The Nativity Fast begins on 15 November',
    outOfSeasonText:
      'Forty days of fasting, prayer and Scripture lead the Church to the Nativity of Christ. Until then, you can read any day of the Tree of Jesse.',
    untilFast_one: '{n} day until the fast begins',
    untilFast_other: '{n} days until the fast begins',
    fastBeginsToday: 'The Nativity Fast begins today.',
    progressLabel: 'Progress through the fast',
    progressValue: 'Day {n} of 40',
    untilTheophany_one: '{n} day until Theophany',
    untilTheophany_other: '{n} days until Theophany',
    yesterdayReading: "Yesterday's reading:",
    startDayOne: 'Start with day 1',
    browseAll: 'Browse all readings',

    today: 'Today',
    legendHeading: 'Key',
    legendPast: 'Days already passed',
    legendToday: 'Today',
    legendFuture: 'Days to come',
    calendarIntro:
      'The Nativity Fast runs from 15 November to 24 December, followed by the Twelve Days of Christmas until 5 January. Choose a day to read its passage.',
    treeIntro:
      "From the root of Jesse to the Nativity: one ornament for each day, from the Creation at the root to the Twelve Days of Christmas at the top. Choose an ornament to read that day's passage.",
    treeGoToday: "Go to today's ornament",
    treeGoRoot: 'Start from the root (day 1)',
    treeListLabel: 'Days on the Tree of Jesse',

    dayNav: 'Days',
    previousDay: 'Previous day',
    nextDay: 'Next day',
    readingPending: 'The reading for this day is being prepared.',
    pagePending: 'This page is being prepared.',
    bibleText: 'Bible text',
    symbolLabel: 'Symbol: {x}',
    readingTime: 'Reading time about {n} min',
    readingOptions: 'Reading options',
    verseNumbers: 'Verse numbers',
    print: 'Print',
    inThisReading: 'In this reading',
    keyboardHint: 'Tip: the ← and → keys move between days.',
    dayNavHeading: 'Continue reading',
    commentaryHeading: 'About this reading',
    commentaryDraft: 'This commentary is a draft awaiting review by an Orthodox priest or deacon.',
    source_web: 'World English Bible (public domain)',
    source_pr1933: 'Pyhä Raamattu 1933/1938 (public domain)',
    source_biblia1776: 'Biblia 1776 (public domain)',
    missingPart: 'Part of this reading is not yet available in this translation: {refs}.',

    notFoundTitle: 'Page not found',
    notFoundText: 'The page you were looking for does not exist.',
    backHome: 'Go to the home page',
  },
  fi: {
    siteTitle: 'Iisain puu',
    siteTagline: 'Päivittäiset lukukappaleet joulupaaston ajaksi',
    skipToContent: 'Siirry sisältöön',
    mainNav: 'Päävalikko',
    navHome: 'Etusivu',
    navCalendar: 'Kalenteri',
    navReadings: 'Kaikki lukukappaleet',
    navNativityFast: 'Joulupaasto',
    navTreeOfJesse: 'Iisain puu',
    navAbout: 'Tietoa',
    switchLanguage: 'In English',
    darkMode: 'Tumma tila',
    footerSource: 'Lukusuunnitelma: Pohjois-Amerikan antiokialainen ortodoksinen arkkihiippakunta.',
    footerAbout: 'Lähteet, tekijät ja saavutettavuus',

    fastDayLong: 'Joulupaaston {n}. päivä',
    fastDayShort: '{n}. päivä',
    christmasDayLong: 'Joulun {n}. päivä',
    christmasDayShort: 'Joulun {n}. päivä',
    fastName: 'Joulupaasto',
    christmasName: 'Joulun kaksitoista päivää',

    todayHeading: 'Päivän lukukappale',
    readToday: 'Lue päivän lukukappale',
    chooseDay: 'Valitse päivä',
    chooseDayIntro: 'Lue minkä tahansa joulupaaston tai joulun kahdentoista päivän lukukappale.',
    untilNativity_one: '{n} päivä Kristuksen syntymän juhlaan',
    untilNativity_other: '{n} päivää Kristuksen syntymän juhlaan',
    nativityToday: 'Kristus syntyy, kiittäkää!',
    outOfSeasonHeading: 'Joulupaasto alkaa 15. marraskuuta',
    outOfSeasonText:
      'Neljäkymmentä päivää paastoa, rukousta ja pyhien kirjoitusten lukemista valmistaa kirkkoa Kristuksen syntymän juhlaan. Sitä odotellessa voit lukea Iisain puun minkä tahansa päivän.',
    untilFast_one: '{n} päivä joulupaaston alkuun',
    untilFast_other: '{n} päivää joulupaaston alkuun',
    fastBeginsToday: 'Joulupaasto alkaa tänään.',
    progressLabel: 'Joulupaaston eteneminen',
    progressValue: 'Päivä {n}/40',
    untilTheophany_one: '{n} päivä Teofaniaan',
    untilTheophany_other: '{n} päivää Teofaniaan',
    yesterdayReading: 'Eilinen lukukappale:',
    startDayOne: 'Aloita ensimmäisestä päivästä',
    browseAll: 'Selaa kaikkia lukukappaleita',

    today: 'Tänään',
    legendHeading: 'Selitteet',
    legendPast: 'Menneet päivät',
    legendToday: 'Tänään',
    legendFuture: 'Tulevat päivät',
    calendarIntro:
      'Joulupaasto kestää 15. marraskuuta – 24. joulukuuta, ja sitä seuraavat joulun kaksitoista päivää 5. tammikuuta asti. Valitse päivä lukeaksesi sen lukukappaleen.',
    treeIntro:
      'Iisain juuresta Kristuksen syntymään: jokaiselle päivälle oma koriste, luomisesta puun juurella joulun kahteentoista päivään latvassa. Valitse koriste lukeaksesi päivän lukukappaleen.',
    treeGoToday: 'Siirry tämän päivän koristeeseen',
    treeGoRoot: 'Aloita juurelta (päivä 1)',
    treeListLabel: 'Iisain puun päivät',

    dayNav: 'Päivät',
    previousDay: 'Edellinen päivä',
    nextDay: 'Seuraava päivä',
    readingPending: 'Tämän päivän lukukappaletta valmistellaan.',
    pagePending: 'Tätä sivua valmistellaan.',
    bibleText: 'Raamatunteksti',
    symbolLabel: 'Symboli: {x}',
    readingTime: 'Lukuaika noin {n} min',
    readingOptions: 'Lukuasetukset',
    verseNumbers: 'Jakeiden numerot',
    print: 'Tulosta',
    inThisReading: 'Tässä lukukappaleessa',
    keyboardHint: 'Vinkki: nuolinäppäimillä ← ja → siirryt päivästä toiseen.',
    dayNavHeading: 'Jatka lukemista',
    commentaryHeading: 'Lukukappaleesta',
    commentaryDraft: 'Tämä selitys on luonnos, jonka ortodoksinen pappi tai diakoni vielä tarkistaa.',
    source_web: 'World English Bible (tekijänoikeusvapaa)',
    source_pr1933: 'Pyhä Raamattu 1933/1938 (tekijänoikeusvapaa)',
    source_biblia1776: 'Biblia 1776 (tekijänoikeusvapaa)',
    missingPart: 'Osa tästä lukukappaleesta ei ole vielä saatavilla tässä käännöksessä: {refs}.',

    notFoundTitle: 'Sivua ei löytynyt',
    notFoundText: 'Etsimääsi sivua ei ole olemassa.',
    backHome: 'Siirry etusivulle',
  },
} as const;

export type UiKey = keyof (typeof strings)['en'];

export function useStrings(lang: Lang) {
  const dict = strings[lang];
  return function t(key: UiKey, n?: number): string {
    return n === undefined ? dict[key] : dict[key].replace('{n}', String(n));
  };
}

/** Picks `${key}_one` or `${key}_other` and fills in n. */
export function plural(lang: Lang, key: string, n: number): string {
  const dict = strings[lang] as Record<string, string>;
  const form = new Intl.PluralRules(lang).select(n) === 'one' ? 'one' : 'other';
  return (dict[`${key}_${form}`] ?? '').replace('{n}', String(n));
}

export function rawStrings(lang: Lang) {
  return strings[lang];
}

const locales: Record<Lang, string> = { en: 'en-GB', fi: 'fi-FI' };

/** "15 November" / "15. marraskuuta" — no year, since the dates repeat every year. */
export function formatMonthDay(lang: Lang, month: number, day: number): string {
  return new Intl.DateTimeFormat(locales[lang], { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2001, month - 1, day)),
  );
}

export function locale(lang: Lang): string {
  return locales[lang];
}
