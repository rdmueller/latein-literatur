import { expect, test } from "vite-plus/test";
import { fuelle, zaehle, zustaende, type Karte } from "./Kartei.ts";

const karten: Karte[] = [
  { id: "lehre", name: "Lehre", merkmal: "m", kapitel: 1, zeichen: "▌" },
  { id: "alliteration", name: "Alliteration", merkmal: "m", kapitel: 1, zeichen: "≈" },
  { id: "anapher", name: "Anapher", merkmal: "m", kapitel: 1, zeichen: "▭" },
  { id: "caesar", name: "Caesar erzählt", merkmal: "m", kapitel: 2, zeichen: "…" },
];

test("each card is new, collected or still empty", () => {
  const stand = zustaende(karten, ["alliteration", "anapher"], ["lehre"]);
  expect(stand.map((k) => k.zustand)).toEqual(["gesammelt", "neu", "neu", "leer"]);
  expect(zaehle(stand)).toEqual({ neu: 2, gesammelt: 1, leer: 1 });
});

test("an unknown card or a card both new and collected stops the build", () => {
  expect(() => zustaende(karten, ["reim"], [])).toThrow(/reim/);
  expect(() => zustaende(karten, ["lehre"], ["lehre"])).toThrow(/lehre/);
});

test("the texts get their numbers", () => {
  expect(fuelle("{neu} neu, {gesammelt} gesammelt, {leer} leer", { neu: 2, gesammelt: 1, leer: 7 })).toBe(
    "2 neu, 1 gesammelt, 7 leer",
  );
  expect(fuelle("kommt in Kapitel {kapitel}", { kapitel: 2 })).toBe("kommt in Kapitel 2");
});
