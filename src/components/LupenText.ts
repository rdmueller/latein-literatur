// The logic of LupenText.vue: a Latin passage line by line, each line with its German translation, in which words
// carry a mark of the Wirkungs-Lupe (a stylistic device, or a whole line as the moral of a fable). Each mark has its
// colour and its own line or form, so that it never depends on colour alone, and a legend names each mark shown with
// the name of its card in the Stilmittel-Kartei. Pure functions, tested in LupenText.test.ts; the component only
// renders what they give.

/** The marks the component can draw. Each has its style in LupenText.vue. */
export const MARKEN = [
  "lehre",
  "alliteration",
  "anapher",
  "antithese",
  "klimax",
  "metapher",
  "hyperbaton",
  "ellipse",
  "parallelismus",
  "chiasmus",
  "trikolon",
] as const;

export type Marke = (typeof MARKEN)[number];

/** A word of a line: the word as printed, its mark and its group sign (a number or letter shown raised). */
export interface Wort {
  w: string;
  m?: string;
  g?: string;
}

/** A line of the passage, with its translation; art "lehre" marks the whole line as the moral of the fable. */
export interface Zeile {
  woerter: Wort[];
  deutsch: string;
  art?: string;
}

/** A passage of src/data/stellen.yaml. */
export interface Stelle {
  id: string;
  stelle: string;
  zeilen: Zeile[];
}

/** A card of src/data/kartei.yaml, as far as the legend needs it. */
export interface Karte {
  id: string;
  name: string;
  zeichen: string;
  aussehen: string;
}

/** A line of the legend: the mark, its name from the Kartei and its sign. */
export interface LegendenEintrag {
  marke: Marke;
  name: string;
  zeichen: string;
  aussehen: string;
}

const istMarke = (wert: string): wert is Marke => (MARKEN as readonly string[]).includes(wert);

/** The passage with this id; an unknown id stops the build with its name. */
export function findeStelle(stellen: readonly Stelle[], id: string): Stelle {
  const stelle = stellen.find((s) => s.id === id);
  if (!stelle) throw new Error(`LupenText: keine Stelle mit der id "${id}" in src/data/stellen.yaml`);
  return stelle;
}

/** The marks a passage uses, in the order they first appear; an unknown mark stops the build. */
export function markenIn(stelle: Stelle): Marke[] {
  const gefunden: Marke[] = [];
  const nimm = (wert: string | undefined) => {
    if (wert === undefined) return;
    if (!istMarke(wert)) throw new Error(`LupenText: unbekannte Marke "${wert}" in der Stelle "${stelle.id}"`);
    if (!gefunden.includes(wert)) gefunden.push(wert);
  };
  for (const zeile of stelle.zeilen) {
    nimm(zeile.art);
    for (const wort of zeile.woerter) nimm(wort.m);
  }
  return gefunden;
}

/** The legend of a passage: each mark it uses with the name and sign of its card. */
export function legende(stelle: Stelle, karten: readonly Karte[]): LegendenEintrag[] {
  return markenIn(stelle).map((marke) => {
    const karte = karten.find((k) => k.id === marke);
    if (!karte) throw new Error(`LupenText: keine Karteikarte für die Marke "${marke}" in src/data/kartei.yaml`);
    return { marke, name: karte.name, zeichen: karte.zeichen, aussehen: karte.aussehen };
  });
}

/**
 * The first sound of a word as it is written, for the bold initial of an alliteration: "qu" and "ch", "ph", "th"
 * count as one sound; a leading "h" is silent and stays with the vowel after it.
 */
export function anlaut(wort: string): { anlaut: string; rest: string } {
  const treffer = /^(qu|ch|ph|th|h?[a-zA-ZāēīōūĀĒĪŌŪȳ])/i.exec(wort);
  const teil = treffer ? (treffer[1] ?? "") : "";
  return { anlaut: teil, rest: wort.slice(teil.length) };
}

/** What a screen reader hears for a marked word: the word, then the name of its mark and its group sign. */
export function vorlesen(wort: Wort, karten: readonly Karte[]): string {
  if (wort.m === undefined) return wort.w;
  const name = karten.find((k) => k.id === wort.m)?.name ?? wort.m;
  return wort.g === undefined ? `${wort.w} (${name})` : `${wort.w} (${name} ${wort.g})`;
}
