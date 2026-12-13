import { expect, test } from "vite-plus/test";
import { anlaut, findeStelle, legende, markenIn, vorlesen, type Karte, type Stelle } from "./LupenText.ts";

const karten: Karte[] = [
  { id: "alliteration", name: "Alliteration", zeichen: "≈", aussehen: "blau" },
  { id: "hyperbaton", name: "Hyperbaton", zeichen: "⌒", aussehen: "braun" },
  { id: "lehre", name: "Lehre", zeichen: "▌", aussehen: "Balken" },
];

const stelle: Stelle = {
  id: "probe",
  stelle: "Phaedrus 1,1,9",
  zeilen: [
    {
      woerter: [
        { w: "Repulsus" },
        { w: "ille" },
        { w: "vēritātis", m: "alliteration" },
        { w: "vīribus", m: "alliteration" },
      ],
      deutsch: "Jener, zurückgeschlagen von der Kraft der Wahrheit:",
    },
    {
      woerter: [
        { w: "turbulentam", m: "hyperbaton", g: "1" },
        { w: "aquam", m: "hyperbaton", g: "1" },
      ],
      deutsch: "x",
      art: "lehre",
    },
  ],
};

test("the legend names each mark once, in the order it appears, with the name of its card", () => {
  expect(markenIn(stelle)).toEqual(["alliteration", "lehre", "hyperbaton"]);
  expect(legende(stelle, karten).map((e) => e.name)).toEqual(["Alliteration", "Lehre", "Hyperbaton"]);
});

test("an unknown passage, mark or card stops the build with its name", () => {
  expect(() => findeStelle([stelle], "fehlt")).toThrow(/fehlt/);
  const falsch: Stelle = { id: "f", stelle: "", zeilen: [{ woerter: [{ w: "a", m: "reim" }], deutsch: "" }] };
  expect(() => markenIn(falsch)).toThrow(/reim/);
  expect(() => legende(stelle, karten.slice(0, 1))).toThrow(/lehre/);
});

test("the initial of an alliteration is the first sound: qu, ch and a silent h count with it", () => {
  expect(anlaut("vēritātis")).toEqual({ anlaut: "v", rest: "ēritātis" });
  expect(anlaut("quīdam")).toEqual({ anlaut: "qu", rest: "īdam" });
  expect(anlaut("Hominēs")).toEqual({ anlaut: "Ho", rest: "minēs" });
  expect(anlaut("ūvam")).toEqual({ anlaut: "ū", rest: "vam" });
});

test("a screen reader hears the mark and its group after the word", () => {
  expect(vorlesen({ w: "ille" }, karten)).toBe("ille");
  expect(vorlesen({ w: "vīribus", m: "alliteration" }, karten)).toBe("vīribus (Alliteration)");
  expect(vorlesen({ w: "aquam", m: "hyperbaton", g: "1" }, karten)).toBe("aquam (Hyperbaton 1)");
});
