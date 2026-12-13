// The logic of Kartei.vue: the Stilmittel-Kartei of the app, which grows page by page. Each card of
// src/data/kartei.yaml is new on this page, already collected, or still empty (a card of a later page or chapter).
// Pure functions, tested in Kartei.test.ts.

/** A card of src/data/kartei.yaml. */
export interface Karte {
  id: string;
  name: string;
  merkmal: string;
  kapitel: number;
  zeichen: string;
}

export type Zustand = "neu" | "gesammelt" | "leer";

export interface KarteMitZustand extends Karte {
  zustand: Zustand;
}

/** Each card with its state on this page; an id in `neu` or `bisher` that is no card stops the build. */
export function zustaende(
  karten: readonly Karte[],
  neu: readonly string[],
  bisher: readonly string[],
): KarteMitZustand[] {
  for (const id of [...neu, ...bisher]) {
    if (!karten.some((k) => k.id === id))
      throw new Error(`Kartei: keine Karte mit der id "${id}" in src/data/kartei.yaml`);
  }
  const doppelt = neu.find((id) => bisher.includes(id));
  if (doppelt !== undefined) throw new Error(`Kartei: die Karte "${doppelt}" steht in neu und in bisher`);
  return karten.map((karte) => ({
    ...karte,
    zustand: neu.includes(karte.id) ? "neu" : bisher.includes(karte.id) ? "gesammelt" : "leer",
  }));
}

/** How many cards are new, collected and empty. */
export function zaehle(karten: readonly KarteMitZustand[]): Record<Zustand, number> {
  const zahl: Record<Zustand, number> = { neu: 0, gesammelt: 0, leer: 0 };
  for (const karte of karten) zahl[karte.zustand] += 1;
  return zahl;
}

/** A text of the props with {neu}, {gesammelt}, {leer} and {kapitel} filled in. */
export function fuelle(text: string, werte: Partial<Record<Zustand | "kapitel", number>>): string {
  return text.replace(/\{(neu|gesammelt|leer|kapitel)\}/g, (_, name: Zustand | "kapitel") => String(werte[name] ?? ""));
}
