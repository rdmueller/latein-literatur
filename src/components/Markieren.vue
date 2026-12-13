<script setup lang="ts">
// A Latin passage as a row of word buttons: the learner taps the words that form one stylistic device. A tapped word
// gets a thick frame and a check mark (not colour alone). It is the input of its task: it emits the places of the
// words tapped with answer, and the explainer draws "Prüfen", checks, gives the feedback and the solution. Its logic
// is in Markieren.ts.
import { computed, ref } from "vue";
import { generate } from "./Markieren.ts";

const props = defineProps<{
  /** The tasks, in turn by task number. */
  aufgaben: {
    aufgabe: string;
    stelle: string;
    woerter: string[];
    deutsch: string;
    loesung: number[];
    fehler?: { woerter: number[]; meldung: string }[];
    weitere?: string;
  }[];
  /** The message when words of the device are missing. */
  zuWenig: string;
  /** The message when words are marked that do not belong to it. */
  zuViel: string;
  /** The message when nothing is marked. */
  nichts: string;
  /** What a screen reader hears after a tap, with {wort} and {n} (the words marked). */
  angesagt: string;
  /** The same after a word is taken back. */
  zurueck: string;
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer shown now. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [number[] | undefined] }>();

const aufgabe = computed(() => generate(props.seed, props));
const gewaehlt = ref<boolean[]>(aufgabe.value.woerter.map(() => false));
const ansage = ref("");

function fuelle(text: string, wort: string, n: number): string {
  return text.replace(/\{wort\}/g, wort).replace(/\{n\}/g, String(n));
}

function tippe(index: number): void {
  gewaehlt.value[index] = !gewaehlt.value[index];
  const auswahl = gewaehlt.value.flatMap((an, i) => (an ? [i] : []));
  const wort = aufgabe.value.woerter[index] ?? "";
  ansage.value = fuelle(gewaehlt.value[index] ? props.angesagt : props.zurueck, wort, auswahl.length);
  emit("answer", auswahl.length === 0 ? undefined : auswahl);
}
</script>

<template>
  <div class="markieren">
    <p class="markieren-aufgabe">{{ aufgabe.aufgabe }}</p>
    <div class="markieren-woerter" :class="{ 'markieren-geprueft': checked }" lang="la">
      <button
        v-for="(wort, index) in aufgabe.woerter"
        :key="index"
        type="button"
        class="markieren-wort"
        :aria-pressed="gewaehlt[index]"
        @click="tippe(index)"
      >
        <span v-if="gewaehlt[index]" aria-hidden="true">✓ </span>{{ wort }}
      </button>
    </div>
    <p class="markieren-deutsch">„{{ aufgabe.deutsch }}“ ({{ aufgabe.stelle }})</p>
    <p class="markieren-ansage" aria-live="polite">{{ ansage }}</p>
  </div>
</template>

<style scoped>
.markieren-woerter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}

.markieren-wort {
  min-height: 44px;
  min-width: 44px;
  padding: 0.25rem 0.6rem;
  font-size: 1.1rem;
  color: var(--page-text);
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 0.3rem;
  cursor: pointer;
}

.markieren-wort[aria-pressed="true"] {
  border: 3px solid var(--page-accent);
  font-weight: bold;
}

.markieren-wort:focus-visible {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}

.markieren-geprueft .markieren-wort[aria-pressed="true"] {
  border-style: double;
}

.markieren-deutsch {
  color: var(--page-muted);
  margin: 0.25rem 0;
}

.markieren-ansage {
  min-height: 1.5em;
  margin: 0;
  font-size: 0.9rem;
  color: var(--page-muted);
}
</style>
