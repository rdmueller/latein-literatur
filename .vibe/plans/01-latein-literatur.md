---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 6 }
---

# Plan: latein-literatur, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Lernende der Klasse 8 (Latein als 2. Fremdsprache) lesen Fabeln des Phaedrus mit der **Wirkungs-Lupe** (Was sagt der
Text? Wie ist er gemacht? Was soll er bei den Lesern bewirken?). Sie finden die Lehre einer Fabel, erkennen zehn
Stilmittel im lateinischen Text, sammeln sie in einer wachsenden **Stilmittel-Kartei** und begründen am Ende ein
eigenes Urteil über die Wirkung mit Textbelegen.

## Key decisions

- Archetyp `explainer`: Lernende brauchen erst eine Erklärung mit markiertem Text (Stilmittel, Lehre), dann Übungen;
  kein Spiel, kein Trainer. Vom Orchestrator vor dem Start gesetzt; passt zum Bauauftrag.
- Einheiten-App `subject: latein` (Karte: `explainerFocus: competency`), kein `strand`; Kapitel 1 nur Strang
  `texte`.
- Erste Version = Kapitel 1 „Fabeln und Stilmittel“ (7-8); Kapitel 2 und 3 als `increment/9-10` nach Go.
- Die zwei Stilmittel-Bausteine der Karte bekommen je **zwei Seiten**: je fünf Stilmittel auf einer Seite sind für
  Klasse 8 zu viel (Regel `explainer-one-step`); mehrere Seiten pro Baustein erlaubt die Regel
  `one-competency-per-page`. (guess)
- Stilmittel werden nur an **Originalversen** des Phaedrus gezeigt und geübt (Text nach The Latin Library). Zum
  Verstehen der Handlung gibt es eine bearbeitete Fassung, gekennzeichnet „frei nach Phaedrus“; dort wird kein
  Stilmittel behauptet. (guess)
- Drei eigene Bausteine (Vue), weil kein eingebauter Block Wörter farbig **und** mit Linienform markieren oder
  Wörter antippen lässt: `LupenText` (zeigt markierten Text mit Legende), `Markieren` (Übung: Wörter eines
  Stilmittels antippen), `Kartei` (zeigt die gesammelten und die noch leeren Karteikarten). Kapitel 2–3 bauen
  darauf an (Erzähler-Marken, Längen und Kürzen). (guess)
- Geschichte (guess): zwei erfundene Jugendliche der 8. Klasse, Ella (14) und Jonas (14), bereiten für den Tag der
  offenen Tür ihrer Schule eine kleine Ausstellung „Tiere, die uns etwas sagen“ vor: pro Seite ein Plakat zu einer
  Fabel; kurze Chat-Nachrichten, kein Bild der Figuren.
- Regel `exercise-needs-the-page` (Hinweis des Creators): keine Aufgabe, auch kein Einstieg, aus Alltagswissen, dem
  Titel oder über absurde Optionen lösbar; Ablenker sind echte Fehlvorstellungen der Klasse 8.
- `scope`: ja. Seite 6 hat ein `open-task` (eigenes Urteil); der Tutor beurteilt offene Antworten nur nach `scope`, also bekommen App und jede Seite einen `scope`.
- Sprache: nur Deutsch (Reflexionssprache), lateinische Texte mit Makrons; keine Audio-Dateien (keine Stimme für
  Latein), Klang und Betonung nur über Markierungen.

## Notes

### Vorgaben des Creators nach Checkpoint (a)

- Definitionen: Metapher = übertragener Ausdruck ohne „wie“ (mit „wie“: Vergleich); Klimax = Steigerung über
  mindestens drei Glieder; Antithese = Gegenüberstellung gegensätzlicher Begriffe; Ellipse = Auslassung eines leicht
  ergänzbaren Wortes, oft *est/sunt*; Trikolon = drei gleichartige Glieder; Alliteration = gleicher Anlaut von
  mindestens zwei Inhaltswörtern in enger Folge (kleine Wörter dazwischen erlaubt); Parallelismus/Chiasmus: Ebene
  festlegen und dabei bleiben → **Ebene: Satzglieder** (guess; Schulpraxis, passt zum Satzbild von #532).
- Überlappungen: Markieren fragt nur nach einem Stilmittel; Wortmenge eindeutig, strittige Stellen weglassen; die
  Lösung nennt weitere Stilmittel derselben Stelle.
- Textgrundlage: jede Stelle mit einer zweiten Quelle (la.wikisource oder Perseus) abgleichen, Ausgabe nennen, bei
  Abweichung Lesart begründen (z. B. 1,13 *fere/serae*).
- Klimax 1,5 nur mit gelesener Quelle, sonst Aufzählung; selbst gebaute Übungssätze „frei nach Phaedrus“ erlaubt,
  wenn gekennzeichnet.
- Pro-/Epimythion jeder Fabel am Text prüfen (1,1 Epimythion, 1,24 Promythion, 4,3 Epimythion).
- Originalverse immer mit vollständiger eigener Übersetzung und Glossen; Ziel ist Erkennen, nicht Übersetzen.
- Neue gemeinsame Regeln (Creator, nach erstem Feedback): 97 Fachbegriff in Regeln, Meldungen, Aufgaben zuerst
  deutsch, Fachbegriff in Klammern („Sperrung (Hyperbaton)“); 98 zeigt das einzige Beispiel einen Sonderfall, kommt ein
  allgemeines dazu; 99 zwei gültige Konventionen optisch getrennt, die der App zuerst.
- Suchwörter: „Stilmittel Latein“, „Phaedrus Fabeln“, „Stilmittel erkennen Klasse 8“, „Latein Lektüre Fabel“,
  „Phaedrus Latein“, „Wolf und Lamm Latein“.

### Gesamtprüfung (Lernende Kl. 8, Latein-Lehrkraft) – was geändert wurde

- Geschichte: drei Plakate (Wolf und Lamm, Der Hund im Fluss, Die zwei Säcke) statt „zu jeder Fabel“; Übergänge
  zwischen den Seiten passen jetzt; kein Versprechen auf ein Kapitel 2 am Ende.
- Fakten: Phaedrus 1,30,2 statt 1,30,1; „zwei Wörter“ zwischen turbulentam und aquam; gleicher Anlaut in vēnī,
  vīdī, vīcī genannt; Übersetzung 1,25 vollständig; Übersetzung der Lehre 4,3 ergänzt; gleiche Übersetzung derselben
  Zeilen auf allen Seiten (1,1,9; 1,1,13; 4,23,11); Klimax-Satz mit magis sē īnflat.
- Strittiges entfernt: 3,9,1 aus der Antipp-Aufgabe (auch nōmen/fidēs ist ein Gegensatz); aviditās … pudor
  (zugleich Überkreuzstellung) aus der Zuordnung; Gleichlauf jetzt an 4,23,11 (Subjekt – Objekt) statt an 4,10,2–3;
  1,7-Aufgabe gestrichen; Hund-Deutung neu formuliert.
- Zu leichte Aufgaben ersetzt: Einstieg Seite 1 (Ablenker „Wer im Recht ist …“, „Schwache sollen …“), Klimax mit
  derselben Reihe rückwärts, Ellipse an 3,9,1, Ablenker minōrem/rānam esse, Gleichlauf-Prüfung am selbst gebauten
  Satz, Merke-Beispiel für Metapher/Vergleich neu.
- Klarheit: Lehre-Begriffe vor dem markierten Text erklärt; Stilmittel auf der Startseite erklärt; Klimax-Karte
  „mindestens drei Stufen, jede geht weiter“; cēnsor einheitlich „Sittenrichter“; Simonides erklärt; Wortblock um
  dēsīderāre, cautus, perdere operam, turpiter ergänzt; recapTitles statt roher ids; Zeilennummern im LupenText von
  „Die zwei Säcke“; Hinweis, welche Stilmittel dort nicht markiert sind; selbst gebaute Sätze gekennzeichnet.
- Nicht änderbar (Runtime): Auswahllisten bei Zuordnungen schneiden lange Texte bei 360 px ab; der Hinweis beim
  unveränderten Ordnen klingt wie „falsch“; nach „Lösung“ bleiben falsche Häkchen im Markieren stehen.

### Fach, Bausteine, Kapitel

- Fach `latein`, Einheiten-App (`subject: latein`). Karte: `https://lernapps.net/apps/map/latein.json`
  (gelesen in `lernapps/apps`, `map/latein.yaml`, Stand 2026-12-13).
- Kapitel 1 „Fabeln und Stilmittel“ (7-8), Strang `texte`:
  - `fabel` – „Ich kann eine lateinische Fabel, zum Beispiel von Phaedrus, verstehen und ihre Lehre in eigenen
    Worten formulieren.“ requires `textsorten-erkennen`, `text-deuten`.
  - `stilmittel-wort-und-klang` – „Ich kann die Stilmittel Alliteration, Anapher, Antithese, Klimax und Metapher
    erkennen und benennen.“ requires `text-gliedern`.
  - `stilmittel-satzbau` – „Ich kann die Stilmittel Parallelismus, Chiasmus, Ellipse, Trikolon und Hyperbaton
    erkennen und benennen.“ requires `stilmittel-wort-und-klang`, `kng-kongruenz`.
  - `stilmittel-deuten` – „Ich kann erklären, welche Wirkung ein Stilmittel an einer Textstelle hat und wie es die
    Aussage unterstützt.“ requires `stilmittel-satzbau`, `text-deuten`.
- Kapitel 2 „Caesar erzählt“ (9-10, später): `erzaehlperspektive-und-leserlenkung`, `rede-und-argumentation`,
  `caesar-und-gallien`, `umgang-mit-fremden`.
- Kapitel 3 „Verse hören: Epigramm und Metamorphosen“ (9-10, später): `metrik-grundbegriffe`, `hexameter`,
  `elegisches-distichon`, `epigramm`, `ovid-und-der-mythos`.

### Seiten von Kapitel 1 (Ordner `fabeln`)

| # | Seite | Baustein | Text (Phaedrus, Original) |
|---|---|---|---|
| 0 | `das-brauchst-du` – Das brauchst du hier | recap: `textsorten-erkennen`, `text-gliedern`, `text-deuten`, `kng-kongruenz` | keiner |
| 1 | `fabel` – Tiere mit einer Lehre | `fabel` | 1,1 Wolf und Lamm (frei nach Phaedrus + Original-Epimythion); 1,24 Frosch und Rind (Promythion); 4,3 Fuchs und Trauben (Epimythion) |
| 2 | `gleiche-laute` – Gleiche Laute, gleiche Wörter | `stilmittel-wort-und-klang` (Alliteration, Anapher) | 1,1 *veritātis vīribus*; 1,3 *nec illam … nec hanc*; 1,13 *vōcem vult* |
| 3 | `gegensatz-und-bild` – Gegensatz, Steigerung, Bild | `stilmittel-wort-und-klang` (Antithese, Klimax, Metapher) | 1,1 *superior … inferior*, *latrō*; 1,4 *lymphārum in speculō*; 1,5 die Ansprüche des Löwen |
| 4 | `getrennt-und-doch-zusammen` – Weit getrennt und doch zusammen | `stilmittel-satzbau` (Hyperbaton, Ellipse) | 1,1 *turbulentam … aquam*; 1,13 *celsā … arbore*; 1,24 *rūgōsam … pellem*, *Illī dīxērunt „bovem“* |
| 5 | `gleich-gebaut` – Gleich gebaut, über Kreuz, zu dritt | `stilmittel-satzbau` (Parallelismus, Chiasmus, Trikolon) | 1,4 *Āmittit … proprium quī aliēnum adpetit*; 4,10 Die zwei Säcke |
| 6 | `wirkung` – Was soll das bewirken? | `stilmittel-deuten` | 4,10 Die zwei Säcke (ganz) oder 1,4 Der Hund im Fluss; eigenes Urteil |

- Wiederholungsseite 0 (`recap`, Sammel-Wiederholung, kein Setting): Textsorten (#537), Text gliedern (#537), Text
  deuten (#537), KNG-Kongruenz (#532/#529). Link auf die Seiten von #537
  (https://rdmueller.github.io/latein-uebersetzen/).
- Seiten-Voraussetzungen, die die App nicht übt: Seite 1 braucht `textsorten-erkennen`, `text-deuten` (recap);
  Seite 2–3 `text-gliedern` (recap); Seite 4–5 `kng-kongruenz` (recap); Seite 6 `text-deuten` (recap). Dazu
  ungeplant: Formen der a-/o-Deklination und der 3. Deklination, Präsens/Perfekt – Glossen und Wortblock statt
  Wiederholung.

### Wie Lernende hinkommen (herleiten, nicht ablesen) und welcher Fehler abgefangen wird

- `fabel`: Lernende lesen zuerst eine Fabel ohne Lehre und wählen, welche Lehre passt; dann sehen sie, wo Phaedrus
  sie hinschreibt (Promythion vorn, Epimythion hinten). Fehlvorstellung: „Die Lehre ist der letzte Satz der
  Handlung“ / „Die Lehre ist eine Nacherzählung“; Rückmeldung: Lehre gilt für Menschen, nicht für die Tiere.
- `stilmittel-wort-und-klang`: Lernende hören/lesen die Stelle laut (Anlaute markiert), finden das Muster selbst
  und benennen es erst dann. Fehlvorstellungen: Alliteration = gleiche Buchstaben irgendwo im Satz (nicht am
  Wortanfang, nicht aufeinanderfolgend); Anapher = Wiederholung irgendwo (nicht am Anfang der Glieder); Antithese =
  jedes Paar zweier Wörter; Metapher mit Vergleich („wie“) verwechselt.
- `stilmittel-satzbau`: Lernende verbinden über KNG die getrennten Wörter (Hyperbaton) und schreiben Glieder
  untereinander, um a b – b a (Chiasmus) oder a b – a b (Parallelismus) zu sehen. Fehlvorstellungen: Chiasmus =
  zwei beliebige Wörter vertauscht; Hyperbaton = jedes Wort zwischen Adjektiv und Substantiv ohne KNG-Prüfung;
  Ellipse = jedes fehlende Subjekt (Latein lässt das Subjekt im Verb oft weg – das ist keine Ellipse).
- `stilmittel-deuten`: Lernende wählen zu einer Deutung die Belege, die sie stützen, und vergleichen ihr Urteil mit
  einer Musterantwort. Fehlvorstellung: feste Gleichungen („Alliteration bewirkt immer Eindringlichkeit“);
  Rückmeldung: die Wirkung ergibt sich aus dem Zusammenhang der Stelle.

### Umfang

- Drin: Fabel (Promythion, Epimythion, Lehre), zehn Stilmittel der Karte, Wirkung im Zusammenhang, eigenes Urteil.
- Draußen (verlinken statt erklären): Übersetzungsmethoden und erstes Deuten (#537), Mythen (#541), Roms Geschichte
  (#542); Metrik der Senare (Phaedrus schreibt in jambischen Senaren – nur genannt, nicht geübt); weitere Stilmittel
  (Personifikation, Periphrase, Asyndeton …) nicht.
- Datenumfang: zehn Stilmittel, sechs bis acht Phaedrus-Fabeln (Ausschnitte), alle Belege in einer Datendatei.
- Sprachen: Deutsch; lateinische Texte mit Makrons; keine Audio-Dateien.

### Quellen

- Lernlandkarte Latein, `lernapps/apps`, `map/latein.yaml` (gelesen).
- Phaedrus, *Fabulae Aesopiae*, Text nach The Latin Library, https://www.thelatinlibrary.com/phaedr1.html (bis
  `phaedr5.html`), gelesen; gemeinfrei. Welche Ausgabe The Latin Library zugrunde legt, steht dort nicht – **nicht
  geprüft**; Abweichungen zu Schulausgaben möglich (z. B. 1,13 *Quae se laudari gaudent … serae dant poenas*).
- Phaedrus selbst nennt im Prolog zu Buch 1 *versibus senariis* (jambische Senare) und Aesop als Quelle (gelesen,
  Primärquelle). Titel *Phaedri Augusti liberti* = Freigelassener des Augustus (Primärquelle).
- Schwester-App #537 „Der Übersetzungsweg“, Seite „Den Text deuten“ (gelesen): Begriff **Textbeleg**,
  Deuten = begründet Stellung nehmen; Musterantworten A/B.
- Stilmitteldefinitionen: aus dem Bauauftrag; Wikipedia (de) „Chiasmus“, „Trikolon“ gelesen; die übrigen Artikel
  (Alliteration, Anapher, Antithese, Klimax, Metapher, Parallelismus, Ellipse, Hyperbaton, Promythion,
  Epimythion) **nicht geprüft** (Wikipedia-API antwortete „too many requests“); Prüfung in Code vor dem Schreiben.
- Makrons: jedes Lemma wird in Code in Wiktionary geprüft und im Content-Guide gelistet (noch **nicht geprüft**).
- Offen: weitere Original-Belege für Trikolon, Chiasmus und Anapher bei Phaedrus (für Übungen, die nicht das
  Erklärungsbeispiel wiederholen). Findet sich zu wenig, nehme ich gekennzeichnete Bearbeitungen „frei nach
  Phaedrus“ für Übungen. (guess)

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Ja, Recherche und Plan sind bestätigt: zwei Seiten je Stilmittel-Baustein, die drei eigenen Bausteine, Ella und Jonas (erfunden, 14), grades [7, 8, 9]. Go für Code: Muster (LupenText + Kartei, Markieren, Seite 2) → Checkpoint (b).

### Answers

Aus dem Bauauftrag des Creators (#538), in seinen Worten:

- Goal: „Ich weiß, dass ein lateinischer Text nicht nur etwas sagt, sondern mit Sprache, Erzähler und Vers auf seine
  Leser wirken will. Ich kann diese Mittel an Fabel, Caesar und Ovid zeigen und deuten.“
- Learners: „Klasse 8 (erste Version).“ „Latein ist die 2. Fremdsprache. Reflexionssprache Deutsch.“ Stufen 7-8,
  9-10.
- Model and focus: „Die Wirkungs-Lupe trägt die App“; Stilmittel „im lateinischen Text markiert (Farbe und
  Linie/Form, Legende)“ und in einer „Stilmittel-Kartei“ gesammelt, „die Kapitel für Kapitel wächst“. Begriffe der
  Schwester-Apps übernehmen (#532 Satzbild, #537 Übersetzungsweg).
- Hurdles: „Ein Stilmittel nur benennen, wenn es im Text wirklich vorliegt; keine festen Gleichungen ‚Alliteration
  bewirkt X‘ – die Wirkung ergibt sich aus dem Zusammenhang, Deutungen als Auswahl von Belegen oder Vergleich mit
  einer Musterantwort (wie #537).“
- Content: Ich schreibe ihn aus Quellen. „Antike Originale (Phaedrus, Caesar, Martial, Ovid) sind gemeinfrei;
  Textausgabe nennen; Übersetzungen eigene.“ „Bearbeitete Fassungen als ‚frei nach Phaedrus‘ kennzeichnen.“
- Amount: „Erste Version = Kapitel 1 (7-8). Kapitel 2–3 als `increment/9-10`, erst nach meinem Go.“
- Languages: Deutsch (Reflexionssprache), lateinische Texte; „Keine Stimme für Latein: Rhythmus und Betonung mit
  Markierungen zeigen“.
- Look and feel: fixed by the archetype (Explainer-Runtime, ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem
  Gerät).
- Terms: Wirkungs-Lupe (drei Fragen: „Was sagt der Text? Wie ist er gemacht? Was soll er bei den Lesern
  bewirken?“), Stilmittel-Kartei, Karteikarte, Textbeleg (#537), Lehre, KNG. (Promythion/Epimythion aus dem Auftrag.)
- Finding the app: noch nicht beantwortet; Vorschlag (guess): „Stilmittel Latein“, „Phaedrus Fabeln“, „Stilmittel
  erkennen Klasse 8“, „Latein Lektüre Fabel“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Ja, Recherche und Plan sind bestätigt: zwei Seiten je Stilmittel-Baustein, die drei eigenen Bausteine, Ella und Jonas (erfunden, 14), grades [7, 8, 9]. Go für Code.

### Content method

Entwurf, zusammen mit der Recherche zum Creator geschickt (Checkpoint a).

**Aufbau jeder Lernseite:** Einstiegsaufgabe (nicht per Augenschein lösbar; die Seite gibt die Antwort) →
Erklärung mit dem markierten Originaltext (`LupenText`) → Karteikarte(n) als `definition` (füllt das Glossar) →
`vocabulary` „Wörter für die Übungen“ → mindestens vier Übungen leicht → schwer, wechselnde Mischung → `Kartei`
zeigt, was dazukam, und der Chat sagt, wie es weitergeht. Abschnitts-ids überall gleich: `einstieg`, `erklaerung`,
`woerter`, `uebung`, `kartei`.

**Muster (Übungsformen):**

- Stilmittel finden: `Markieren` (eigener Baustein) – die Wörter eines Stilmittels antippen; geprüft wird die
  genaue Wortmenge. Beispiel: *summīs saliēns vīribus* → Alliteration: alle drei Wörter.
- Stilmittel benennen: `single-choice` oder `generated` aus `src/data/belege.yaml` (`compare: choice`) – eine
  Stelle, welches Stilmittel? Nur Stilmittel, die die Seite schon hatte.
- Zusammengehöriges über KNG verbinden: `language-task` `mode: choice` – Lücke am Ende eines Hyperbatons, Ablenker
  in falschem Kasus/Numerus (*rūgōsam īnflāvit [pellem]*, Ablenker *pelle*, *pellēs*).
- Begriff und Merkmal: `matching` (Stilmittel ↔ Erkennungsmerkmal; Fabel ↔ Lehre).
- Fehlvorstellung prüfen: `true-false` mit `hint` (z. B. „Das weggelassene Subjekt in *vīdit* ist eine Ellipse“ –
  falsch).
- Belege wählen: `multiple-choice` „Welche Stellen stützen diese Deutung?“ (wie #537).
- Eigenes Urteil: `open-task` mit Selbstprüfpunkten und Musterantwort (nur Seite 6; dafür `scope` in der App).
- Ordnen: `ordering` für die Glieder eines Chiasmus/Parallelismus (a b – b a).

**Datendatei:** `src/data/belege.yaml` – je Beleg `stelle` (z. B. „Phaedrus 1,13,7“), `latein` (mit Makrons),
`deutsch` (eigene Übersetzung), `stilmittel` (id), `seite` (wo er erklärt wird, damit Übungen ihn nicht
wiederholen). Nur Belege, die im Original wirklich vorliegen.

**Eigene Bausteine (Vue), Lernhandlung:**

- `LupenText` (zeigt nur): lateinischer Text Zeile für Zeile, darunter die deutsche Übersetzung; markierte Wörter
  haben Farbe **und** eigene Linie/Form (Alliteration: Anlaut fett + gepunktete Linie; Anapher: Rahmen; Antithese:
  ⇄ und doppelte Linie; Hyperbaton: gleiche Zahl und Bogenlinie über beiden Wörtern; Chiasmus: Kreuz a/b-Zeichen …),
  Legende darunter. Lernende sehen, *wie* eine Stelle gemacht ist, bevor sie es selbst markieren. Ohne JavaScript:
  der Text mit den Marken in Worten.
- `Markieren` (Übung): Wörter einer Stelle als Schaltflächen (≥ 44 px, Tastatur, `aria-pressed`); Lernende tippen die
  Wörter des Stilmittels an; „Prüfen“ der Seite vergleicht die Menge. Rückmeldungen nach typischem Fehler (ein Wort
  zu wenig; ein Wort mit gleichem Buchstaben, aber nicht am Anfang; Wörter ohne KNG). Kann nicht: Stilmittel
  benennen lassen oder Wirkung prüfen. Zeigt vor „Prüfen“ nichts, was die Lösung verrät.
- `Kartei` (zeigt nur): alle Karteikarten der App als kleine Karten – auf dieser Seite neu (hervorgehoben),
  schon gesammelt, noch leer („kommt in Kapitel 2/3“). Belohnung und Überblick; die Karten in Kapitel 2–3
  (Erzählperspektive, Rede, Metrik) werden nur ergänzt.

**Seiten (Einstieg · Wechsel · Belohnung · Geschichte):**

0. `das-brauchst-du` (recap): Selbsttest zu Textsorte, Gliedern, Deuten, KNG; kein Setting, kein Bild; höchstens
   zwei Übungen.
1. `fabel`: Einstieg – Fabel „Wolf und Lamm“ (frei nach Phaedrus) lesen, Lehre wählen · Lupe kennenlernen
   (Tabelle: drei Fragen), Promythion/Epimythion am Original · Belohnung: erste Karteikarte „Fabel“ · Ella und Jonas
   planen ihr erstes Plakat.
2. `gleiche-laute` (**Musterseite**): Einstieg – *veritātis vīribus* laut lesen: was klingt gleich? · Alliteration,
   Anapher im `LupenText` · Markieren, Auswahl, Wahr/Falsch, Generiert · zwei Karten · Plakat bekommt eine
   „Klang-Ecke“.
3. `gegensatz-und-bild`: Einstieg – *superior … inferior* (wer steht wo?) · Antithese, Klimax, Metapher · drei
   Karten · Jonas findet im Wolf einen „Räuber“ (*latrō*).
4. `getrennt-und-doch-zusammen`: Einstieg – *turbulentam fēcistī mihi aquam*: Was ist trüb? · Hyperbaton über KNG,
   Ellipse · KNG-Lückenaufgabe, Markieren · zwei Karten.
5. `gleich-gebaut`: Einstieg – Promythion von 1,4 in zwei Zeilen untereinander · Parallelismus, Chiasmus, Trikolon ·
   Ordnen, Zuordnen · drei Karten.
6. `wirkung`: Einstieg – Deutung „Phaedrus will, dass wir uns selbst prüfen“: stützt die Stelle das? · ganze Fabel
   4,10 mit allen Marken, die drei Lupen-Fragen · Belege wählen, zwei Musterantworten vergleichen, eigenes Urteil
   (`open-task`) · volle Kartei mit zehn Stilmitteln, Rückblick · Plakate hängen; Ausblick Kapitel 2 (Caesar).

**Wiederholung und Links:** eine Sammel-Wiederholung am Kapitelanfang (vier Bausteine); #537 für Übersetzen und
Deuten, #541 für Mythen, #542 für Roms Geschichte als Links. Kein Audio.

**Kapitel 2–3 anbauen:** neue Kapitelordner, neue Marken-Arten in `LupenText` (z. B. Erzähler, lang/kurz), neue
Karten in der `Kartei`-Liste; `belege.yaml` um neue Belege erweitern. Der Content-Guide beschreibt das.

**Code-Aufgaben (Entwurf, werden nach dem Ja mit `plan add` angelegt):**

- Muster: (1) `LupenText` und `Kartei` mit Tests; (2) `Markieren` mit Logik-Modul und Tests; (3) Musterseite 2
  `gleiche-laute` komplett, mit `belege.yaml`.
- Seiten: (4) Wiederholungsseite 0; (5) Seite 1 `fabel`; (6) Seite 3; (7) Seite 4; (8) Seite 5; (9) Seite 6 mit
  `scope` und `open-task`.

**Skizzen:** `.vibe/sketches/lupentext-kartei.svg`, `.vibe/sketches/markieren.md`.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Bausteine LupenText und Kartei bauen, mit Unit-Tests (Marken mit Farbe und Linie/Form, Legende, Tastatur, 360 px)
- [x] Übungsbaustein Markieren mit Logik-Modul und Tests bauen (Wörter antippen, Wortmenge prüfen, Rückmeldungen nach typischem Fehler)
- [x] Musterseite fabeln/gleiche-laute (Alliteration, Anapher) komplett bauen, mit belege.yaml; zeigt LupenText, Markieren, Kartei
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Ja, die anderen Seiten dürfen diesem Muster folgen, mit drei Änderungen: strittige Wahr/Falsch-Aufgabe (vulpēs … vīneā) durch klaren Fall ersetzen; nie „Schulaussprache“ für c = k, sondern „die Aussprache, die du in diesen Apps lernst“ mit Link auf #528; keine Alliteration an c vor e, i, ae, oe.
- [x] Wiederholungsseite fabeln/das-brauchst-du (Textsorten, Gliedern, Deuten, KNG) bauen
- [x] Seite fabeln/fabel (Tiere mit einer Lehre: Promythion, Epimythion, Wirkungs-Lupe) bauen
- [x] Seite fabeln/gegensatz-und-bild (Antithese, Klimax, Metapher) bauen
- [x] Seite fabeln/getrennt-und-doch-zusammen (Hyperbaton über KNG, Ellipse) bauen
- [x] Seite fabeln/gleich-gebaut (Parallelismus, Chiasmus, Trikolon) bauen
- [x] Seite fabeln/wirkung (Wirkung deuten, eigenes Urteil mit open-task und scope) bauen
<!-- tasks: pages (6 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Die Wirkungs-Lupe: Literatur lesen und deuten"
subject: latein
grades: [7, 8, 9]
summary: >-
  Lateinische Fabeln des Phaedrus unter der Wirkungs-Lupe: Was sagt der Text, wie ist er gemacht, was soll er bei
  den Lesern bewirken? Die Lernenden finden die Lehre einer Fabel, erkennen zehn Stilmittel im markierten
  Originaltext, sammeln sie in einer Stilmittel-Kartei und begründen am Ende ein eigenes Urteil über die Wirkung.
url: https://rdmueller.github.io/latein-literatur/
keywords: [Stilmittel Latein, Phaedrus Fabeln, Stilmittel erkennen Klasse 8, Latein Lektüre Fabel, Phaedrus Latein, Wolf und Lamm Latein]
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-literatur
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
