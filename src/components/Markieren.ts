// The logic of Markieren.vue: a Latin passage as a row of words; the learner taps the words that form one stylistic
// device and presses "Prüfen" of the page. An answer is the set of the words tapped, by their place in the passage;
// it is right when it is exactly the words of the device. Typical wrong sets have their own message from the props;
// a set with words missing or too many gets the general message of the props. Pure functions, which the build tests
// over fixed seeds (the exercise contract), and Markieren.test.ts.

/** A typical wrong set of words and the app's message for it. */
export interface Fehler {
  woerter: number[];
  meldung: string;
}

/** A task of the props: one passage and the words of one device in it. */
export interface Aufgabe {
  /** What to mark, e.g. "Tippe die Wörter an, die die Alliteration bilden." */
  aufgabe: string;
  /** Where the passage is from, e.g. "Phaedrus 4,3,2". */
  stelle: string;
  /** The words of the passage, as printed. */
  woerter: string[];
  /** The German translation of the passage. */
  deutsch: string;
  /** The places (from 0) of the words that form the device. */
  loesung: number[];
  /** Typical wrong sets with their messages. */
  fehler?: Fehler[];
  /** Shown with the solution: further devices at the same place, or nothing. */
  weitere?: string;
}

/** The props the logic needs. */
export interface Props {
  aufgaben: Aufgabe[];
  /** The message when words of the device are missing. */
  zuWenig: string;
  /** The message when words are marked that do not belong to it. */
  zuViel: string;
  /** The message when nothing is marked. */
  nichts: string;
}

/** A task: the task of the props, with its number. */
export type Task = Aufgabe & { nummer: number };

/** The places of the words tapped, in ascending order. */
export type Answer = number[];

const sortiert = (liste: readonly number[]) => [...new Set(liste)].sort((a, b) => a - b);
const gleich = (a: readonly number[], b: readonly number[]) => {
  const x = sortiert(a);
  const y = sortiert(b);
  return x.length === y.length && x.every((wert, i) => wert === y[i]);
};

/** The task of `seed`: the tasks of the props in turn. */
export function generate(seed: number, props: Props): Task {
  const anzahl = props.aufgaben.length;
  const nummer = (((Math.max(1, Math.floor(seed)) - 1) % anzahl) + anzahl) % anzahl;
  const aufgabe = props.aufgaben[nummer];
  if (!aufgabe) throw new Error("Markieren: keine Aufgabe in den Props");
  return { ...aufgabe, nummer: nummer + 1 };
}

/** Whether exactly the words of the device are marked. */
export function check(task: Task, answer: Answer | undefined): boolean {
  return answer !== undefined && gleich(answer, task.loesung);
}

/** The right answer. */
export function solution(task: Task): Answer {
  return sortiert(task.loesung);
}

/** A wrong answer: the first typical mistake, or the solution without its last word. */
export function wrong(task: Task): Answer {
  const erster = task.fehler?.[0]?.woerter;
  if (erster && !gleich(erster, task.loesung)) return sortiert(erster);
  const loesung = solution(task);
  return loesung.length > 1 ? loesung.slice(0, -1) : [loesung[0] === 0 ? 1 : 0];
}

/** The answer of the typical mistake of about.mistakes: the first of the task, or none. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  const erster = task.fehler?.[0]?.woerter;
  return [erster ? sortiert(erster) : undefined];
}

/**
 * The app's message for a wrong answer: that of its typical mistake (the same words, or all of its words among
 * others), else missing or too many words.
 */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (answer === undefined || answer.length === 0) return props.nichts;
  const typisch =
    task.fehler?.find((f) => gleich(f.woerter, answer)) ??
    task.fehler?.find((f) => f.woerter.every((i) => answer.includes(i)));
  if (typisch) return typisch.meldung;
  const loesung = new Set(task.loesung);
  const fremd = answer.some((i) => !loesung.has(i));
  if (fremd) return props.zuViel;
  if (answer.length < loesung.size) return props.zuWenig;
  return undefined;
}

/** A word without the punctuation printed after it. */
export const ohneSatzzeichen = (wort: string) => wort.replace(/[.,;:!?“”„"]+$/u, "").replace(/^[„"]+/u, "");

/** The words of `answer`, without punctuation, joined by " · ". */
export function show(answer: Answer, task: Task, _props?: Props, _lang?: string): string {
  const gewaehlt = new Set(answer);
  const woerter = task.woerter.filter((_, i) => gewaehlt.has(i)).map(ohneSatzzeichen);
  return woerter.length === 0 ? "kein Wort" : woerter.join(" · ");
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const loesung = new Set(task.loesung);
  const zeile = task.woerter.map((w, i) => (loesung.has(i) ? `**${w}**` : w)).join(" ");
  return {
    task: `${task.aufgabe} *${task.woerter.join(" ")}* (${task.stelle}) – „${task.deutsch}“`,
    solution: task.weitere ? `${zeile}\n\n${task.weitere}` : zeile,
  };
}

/** The task as a learner reads it, the passage as an input. */
export function template(_props: Props, _lang: string): string {
  return "{Aufgabe} {Stelle}";
}

/** What sets a task: what to mark, and the passage. */
export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { Aufgabe: task.aufgabe, Stelle: `${task.woerter.join(" ")} (${task.stelle})` };
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Eine lateinische Stelle steht als Reihe von Wörtern da, darunter die Übersetzung. Das Kind tippt die Wörter an, die ein bestimmtes Stilmittel bilden, und drückt „Prüfen“.",
  answer: "Die angetippten Wörter; die Reihenfolge des Antippens ist egal.",
  correct: "Richtig, wenn genau die Wörter des Stilmittels angetippt sind, nicht mehr und nicht weniger.",
  mistakes: [
    "Ein typischer Fehler dieser Stelle, zum Beispiel ein Wort mit demselben Buchstaben, das nicht in enger Folge steht.",
  ],
};
