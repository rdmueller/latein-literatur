<script setup lang="ts">
// The Stilmittel-Kartei: every card of the app as a small card. A card new on this page has a thick frame and the
// label "neu", a card collected on an earlier page a check mark, a card still to come a dashed frame and only its
// chapter. It only shows; its logic is in Kartei.ts.
import { computed } from "vue";
import { fuelle, zaehle, zustaende } from "./Kartei.ts";

const props = defineProps<{
  /** All cards: { data: kartei }. */
  karten: { id: string; name: string; merkmal: string; kapitel: number; zeichen: string }[];
  /** @verbatim The ids of the cards that are new on this page. */
  neu: string[];
  /** @verbatim The ids of the cards collected on earlier pages. */
  bisher: string[];
  /** The summary above the cards, with {neu}, {gesammelt} and {leer}. */
  stand: string;
  /** The label of a new card. */
  labelNeu: string;
  /** The label of a collected card. */
  labelGesammelt: string;
  /** The text of an empty card, with {kapitel}. */
  labelLeer: string;
}>();

const karten = computed(() => zustaende(props.karten, props.neu, props.bisher));
const zahl = computed(() => zaehle(karten.value));
</script>

<template>
  <div class="kartei" lang="de">
    <p class="kartei-stand">{{ fuelle(stand, zahl) }}</p>
    <ul class="kartei-karten">
      <li v-for="karte in karten" :key="karte.id" class="kartei-karte" :class="`kartei-${karte.zustand}`">
        <template v-if="karte.zustand === 'leer'">
          <span class="kartei-label">{{ fuelle(labelLeer, { kapitel: karte.kapitel }) }}</span>
          <span class="kartei-name">{{ karte.name }}</span>
        </template>
        <template v-else>
          <span class="kartei-label">
            <span aria-hidden="true">{{ karte.zustand === "neu" ? "★" : "✓" }}</span>
            {{ karte.zustand === "neu" ? labelNeu : labelGesammelt }}
          </span>
          <span class="kartei-name"
            ><span aria-hidden="true">{{ karte.zeichen }}</span> {{ karte.name }}</span
          >
          <span class="kartei-merkmal">{{ karte.merkmal }}</span>
        </template>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kartei {
  margin: 1rem 0 3.5rem;
  color: var(--page-text);
}

.kartei-stand {
  margin: 0 0 0.5rem;
}

.kartei-karten {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.kartei-karte {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-height: 4.5rem;
  padding: 0.5rem;
  border-radius: 0.3rem;
  background: var(--page-surface);
}

.kartei-neu {
  border: 3px solid var(--page-accent);
}

.kartei-gesammelt {
  border: 1px solid var(--page-border);
}

.kartei-leer {
  border: 2px dashed var(--page-border);
  background: var(--page-background);
  color: var(--page-muted);
}

.kartei-label {
  font-size: 0.85rem;
  font-weight: bold;
}

.kartei-name {
  font-weight: bold;
  hyphens: auto;
  overflow-wrap: break-word;
}

.kartei-merkmal {
  font-size: 0.9rem;
  hyphens: auto;
  overflow-wrap: break-word;
}
</style>
