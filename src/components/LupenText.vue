<script setup lang="ts">
// A Latin passage under the Wirkungs-Lupe: line by line, each line with its German translation; marked words show
// their stylistic device by colour and by their own line or form, and a legend below names each mark shown with the
// name of its card in the Stilmittel-Kartei. It only shows; its logic is in LupenText.ts.
import { computed } from "vue";
import { anlaut, findeStelle, legende as legendeVon, vorlesen } from "./LupenText.ts";

const props = defineProps<{
  /** @verbatim The id of the passage in src/data/stellen.yaml. */
  stelle: string;
  /** All passages: { data: stellen }. */
  stellen: {
    id: string;
    stelle: string;
    zeilen: { woerter: { w: string; m?: string; g?: string }[]; deutsch: string; art?: string }[];
  }[];
  /** The cards of the Stilmittel-Kartei, for the names in the legend: { data: kartei }. */
  karten: { id: string; name: string; zeichen: string; aussehen: string }[];
  /** The caption below the passage: where it is from and who translated it. */
  unterschrift: string;
  /** The title of the legend. */
  legende: string;
  /** Whether each line shows its number, for tasks that name lines. */
  zeilennummern?: boolean;
}>();

// marks that carry a group sign (a number or a letter) beside the word
const MIT_ZEICHEN: string[] = ["antithese", "klimax", "hyperbaton", "parallelismus", "chiasmus", "trikolon"];
const MIT_BUCHSTABEN: string[] = ["parallelismus", "chiasmus"];
const text = computed(() => findeStelle(props.stellen, props.stelle));
const eintraege = computed(() => legendeVon(text.value, props.karten));
</script>

<template>
  <figure class="lupen-text">
    <div class="lupen-text-zeilen">
      <div
        v-for="(zeile, z) in text.zeilen"
        :key="z"
        class="lupen-text-zeile"
        :class="zeile.art ? `lupen-art-${zeile.art}` : undefined"
      >
        <p class="lupen-text-latein" lang="la">
          <span v-if="zeilennummern" class="lupen-nummer">{{ z + 1 }}</span>
          <template v-for="(wort, i) in zeile.woerter" :key="i">
            <span v-if="wort.m" class="lupen-wort" :class="`lupen-marke-${wort.m}`">
              <span aria-hidden="true">
                <template v-if="wort.m === 'ellipse'">[{{ wort.w }}]</template>
                <template v-else-if="wort.m === 'alliteration'"
                  ><b>{{ anlaut(wort.w).anlaut }}</b
                  >{{ anlaut(wort.w).rest }}</template
                >
                <template v-else>{{ wort.w }}</template>
                <sup v-if="wort.g">{{ wort.g }}</sup>
              </span>
              <span class="lupen-nur-vorlesen">{{ vorlesen(wort, karten) }}</span>
            </span>
            <template v-else>{{ wort.w }}</template>
            <template v-if="i < zeile.woerter.length - 1">{{ " " }}</template>
          </template>
        </p>
        <p class="lupen-text-deutsch">{{ zeile.deutsch }}</p>
      </div>
    </div>
    <figcaption>
      <p class="lupen-text-quelle">{{ unterschrift }}</p>
      <div v-if="eintraege.length" class="lupen-legende">
        <p class="lupen-legende-titel">{{ legende }}</p>
        <ul>
          <li v-for="eintrag in eintraege" :key="eintrag.marke">
            <span
              class="lupen-muster"
              :class="eintrag.marke === 'lehre' ? 'lupen-muster-lehre' : `lupen-wort lupen-marke-${eintrag.marke}`"
              aria-hidden="true"
              ><template v-if="eintrag.marke === 'alliteration'"><b>A</b>bc</template
              ><template v-else-if="eintrag.marke !== 'lehre'">Abc</template
              ><sup v-if="MIT_ZEICHEN.includes(eintrag.marke)">{{
                MIT_BUCHSTABEN.includes(eintrag.marke) ? "a" : "1"
              }}</sup></span
            >
            <span
              ><b>{{ eintrag.name }}</b
              >: {{ eintrag.aussehen }}</span
            >
          </li>
        </ul>
      </div>
    </figcaption>
  </figure>
</template>

<style scoped>
.lupen-text {
  --lupe-alliteration: #1d4ed8;
  --lupe-anapher: #b45309;
  --lupe-antithese: #7e22ce;
  --lupe-klimax: #15803d;
  --lupe-metapher: #0f766e;
  --lupe-hyperbaton: #9a3412;
  --lupe-parallelismus: #be185d;
  --lupe-chiasmus: #4338ca;
  --lupe-trikolon: #a16207;
  margin: 1rem 0;
  color: var(--page-text);
}

@media (prefers-color-scheme: dark) {
  .lupen-text {
    --lupe-alliteration: #93c5fd;
    --lupe-anapher: #fcd34d;
    --lupe-antithese: #d8b4fe;
    --lupe-klimax: #86efac;
    --lupe-metapher: #5eead4;
    --lupe-hyperbaton: #fdba74;
    --lupe-parallelismus: #f9a8d4;
    --lupe-chiasmus: #a5b4fc;
    --lupe-trikolon: #fde047;
  }
}

.lupen-text-zeilen {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.lupen-text-zeile {
  padding-left: 0.75rem;
  border-left: 4px solid transparent;
}

.lupen-art-lehre {
  border-left: 4px solid var(--page-accent);
}

.lupen-text-latein {
  margin: 0;
  font-size: 1.15rem;
  line-height: 2;
}

.lupen-nummer {
  display: inline-block;
  min-width: 1.5rem;
  color: var(--page-muted);
  font-size: 0.85rem;
  font-weight: bold;
}

.lupen-text-deutsch {
  margin: 0;
  color: var(--page-muted);
}

.lupen-text-quelle {
  margin: 0.5rem 0 0;
  color: var(--page-muted);
  font-size: 0.9rem;
}

.lupen-wort {
  padding: 0 0.1rem;
  text-underline-offset: 0.3em;
  text-decoration-thickness: 2px;
}

.lupen-wort sup {
  font-size: 0.7em;
  font-weight: bold;
  margin-left: 0.1em;
}

.lupen-marke-alliteration {
  color: var(--lupe-alliteration);
  text-decoration: underline dotted;
  text-decoration-thickness: 3px;
}

.lupen-marke-anapher {
  color: var(--lupe-anapher);
  border: 2px solid currentColor;
  border-radius: 0.2rem;
}

.lupen-marke-antithese {
  color: var(--lupe-antithese);
  text-decoration: underline double;
}

.lupen-marke-klimax {
  color: var(--lupe-klimax);
  text-decoration: underline solid;
  text-decoration-thickness: 4px;
}

.lupen-marke-metapher {
  color: var(--lupe-metapher);
  text-decoration: underline wavy;
}

.lupen-marke-hyperbaton {
  color: var(--lupe-hyperbaton);
  border-top: 2px solid currentColor;
  border-radius: 0.8rem 0.8rem 0 0;
}

.lupen-marke-ellipse {
  color: var(--page-muted);
  font-style: italic;
  border: 2px dashed currentColor;
  border-radius: 0.2rem;
}

.lupen-marke-parallelismus {
  color: var(--lupe-parallelismus);
  text-decoration: underline dashed;
}

.lupen-marke-chiasmus {
  color: var(--lupe-chiasmus);
  text-decoration: underline solid;
}

.lupen-marke-trikolon {
  color: var(--lupe-trikolon);
  text-decoration: underline dotted;
  text-decoration-thickness: 2px;
  font-weight: bold;
}

.lupen-legende {
  margin-top: 0.5rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.3rem;
}

.lupen-legende-titel {
  margin: 0 0 0.25rem;
  font-weight: bold;
}

.lupen-legende ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lupen-legende li {
  margin: 0.25rem 0;
}

.lupen-muster {
  display: inline-block;
  min-width: 2.5rem;
  text-align: center;
  margin-right: 0.5rem;
}

.lupen-muster-lehre {
  border-left: 4px solid var(--page-accent);
  min-width: 0;
  padding-left: 0.5rem;
}

.lupen-nur-vorlesen {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
</style>
