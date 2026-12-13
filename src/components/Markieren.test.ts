import { expect, test } from "vite-plus/test";
import { check, describe, generate, mistakes, reason, show, solution, wrong, type Props } from "./Markieren.ts";

const props: Props = {
  aufgaben: [
    {
      aufgabe: "Tippe die Wörter an, die die Alliteration bilden.",
      stelle: "Phaedrus 4,3,2",
      woerter: ["Ūvam", "appetēbat", "summīs", "saliēns", "vīribus."],
      deutsch: "griff nach der Traube und sprang mit allen Kräften.",
      loesung: [2, 3],
      fehler: [{ woerter: [2, 3, 4], meldung: "vīribus beginnt mit einem anderen Laut." }],
      weitere: "Hier steckt noch ein Stilmittel.",
    },
    {
      aufgabe: "Tippe die Wörter an, die die Anapher bilden.",
      stelle: "Phaedrus 3,8,15–16",
      woerter: ["Tū", "fōrmam", "nē", "corrumpās", "tū", "faciem"],
      deutsch: "Du sollst … du sollst …",
      loesung: [0, 4],
    },
  ],
  zuWenig: "Es fehlt ein Wort.",
  zuViel: "Ein Wort gehört nicht dazu.",
  nichts: "Tippe zuerst Wörter an.",
};

test("the tasks come in turn; the solution is right, the wrong answer is wrong", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    expect(task.nummer).toBe(((seed - 1) % 2) + 1);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const answer of mistakes(task)) if (answer !== undefined) expect(check(task, answer)).toBe(false);
  }
});

test("the order of tapping does not count; missing or extra words are wrong", () => {
  const task = generate(1, props);
  expect(check(task, [3, 2])).toBe(true);
  expect(check(task, [2])).toBe(false);
  expect(check(task, [1, 2, 3])).toBe(false);
  expect(check(task, undefined)).toBe(false);
});

test("each wrong answer gets the message that fits it, never the solution", () => {
  const task = generate(1, props);
  expect(reason(task, [4, 3, 2], props)).toBe("vīribus beginnt mit einem anderen Laut.");
  expect(reason(task, [2], props)).toBe("Es fehlt ein Wort.");
  expect(reason(task, [0, 2], props)).toBe("Ein Wort gehört nicht dazu.");
  // a typical mistake among other words still gets its own message
  expect(reason(task, [1, 2, 3, 4], props)).toBe("vīribus beginnt mit einem anderen Laut.");
  expect(reason(task, [], props)).toBe("Tippe zuerst Wörter an.");
  expect(reason(task, undefined, props)).toBe("Tippe zuerst Wörter an.");
});

test("describe and show give the task and its words", () => {
  const task = generate(2, props);
  expect(describe(task, props, "de").solution).toBe("**Tū** fōrmam nē corrumpās **tū** faciem");
  expect(show([0, 4], task)).toBe("Tū · tū");
  expect(show([], task)).toBe("kein Wort");
  expect(show([2, 3], generate(1, props))).toBe("summīs · saliēns");
  expect(show([4], generate(1, props))).toBe("vīribus");
  expect(mistakes(task)).toEqual([undefined]);
});
