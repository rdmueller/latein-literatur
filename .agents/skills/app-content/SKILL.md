---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Die Wirkungs-Lupe: Literatur lesen und deuten“ (lernapps/apps#538). Einheiten-App Latein (`subject: latein`),
Explainer, nur Deutsch. Erste Version: Kapitel 1 „Fabeln und Stilmittel“ (7-8). Kapitel 2 „Caesar erzählt“ und
Kapitel 3 „Verse hören: Epigramm und Metamorphosen“ (9-10) folgen als `increment/9-10`.

## Curriculum

- Latein als 2. Fremdsprache, Gymnasium; Klasse 8 für Kapitel 1 (Richtstufe 7-8), Klasse 9-10 für Kapitel 2–3.
- Keine Lehrplanbindung: Reihenfolge und Bausteine kommen aus der Lernlandkarte Latein
  (`https://lernapps.net/apps/map/latein.json`, Quelle `lernapps/apps` `map/latein.yaml`). Die Karte selbst stützt
  sich auf HE, BY, NW (siehe Kommentare dort).
- Kein Material des Creators; Inhalt aus antiken Originalen (gemeinfrei) und eigenen Übersetzungen.

## Competencies

Kapitel 1 `fabeln` (Strang `texte`):

| Seite (Datei) | Baustein | „Ich kann …“ (Karte) |
|---|---|---|
| `fabeln/das-brauchst-du.yaml` | recap: `latein/textsorten-erkennen`, `latein/text-gliedern`, `latein/text-deuten`, `latein/kng-kongruenz` | Textsorten unterscheiden; Text gliedern und wiedergeben; begründet Stellung nehmen; mit KNG zusammengehörige Wörter erkennen |
| `fabeln/fabel.yaml` | `fabel` | eine lateinische Fabel verstehen und ihre Lehre in eigenen Worten formulieren |
| `fabeln/gleiche-laute.yaml` | `stilmittel-wort-und-klang` (Teil 1: Alliteration, Anapher) | Stilmittel Alliteration, Anapher, Antithese, Klimax, Metapher erkennen und benennen |
| `fabeln/gegensatz-und-bild.yaml` | `stilmittel-wort-und-klang` (Teil 2: Antithese, Klimax, Metapher) | wie oben |
| `fabeln/getrennt-und-doch-zusammen.yaml` | `stilmittel-satzbau` (Teil 1: Hyperbaton, Ellipse) | Parallelismus, Chiasmus, Ellipse, Trikolon, Hyperbaton erkennen und benennen |
| `fabeln/gleich-gebaut.yaml` | `stilmittel-satzbau` (Teil 2: Parallelismus, Chiasmus, Trikolon) | wie oben |
| `fabeln/wirkung.yaml` | `stilmittel-deuten` | erklären, welche Wirkung ein Stilmittel an einer Textstelle hat und wie es die Aussage unterstützt |

Kapitel 2 (später): `erzaehlperspektive-und-leserlenkung`, `rede-und-argumentation`, `caesar-und-gallien`,
`umgang-mit-fremden`; recap `ende-der-republik`, `provinzen-und-imperium` (#542), `originaltext-mit-hilfen` (#537).
Kapitel 3 (später): `metrik-grundbegriffe`, `hexameter`, `elegisches-distichon`, `epigramm`, `ovid-und-der-mythos`;
recap `aussprache-und-betonung` (#528), `griechische-sagen` (#541).

### Seiten, wie gebaut (Texte in `src/data/stellen.yaml`, Übungs-ids)

| Seite | Erklärung (Stelle-ids) | Übungen |
|---|---|---|
| `das-brauchst-du` | – | drei `self-test` (Dialog, Textbeleg, KNG *magnīs saxīs*) |
| `fabel` | `wolf-lamm-handlung` (1,1,1–13), `wolf-lamm-lehre` (1,1,14–15), Lupen-Tabelle | `fabel-einstieg`, `fabel-promythion` (1,3,1–4), `fabel-lehre-zuordnen` (1,4; 1,5; 1,8; 1,25), `fabel-rede-keine-lehre` (4,3), `fabel-eigene-worte` (4,3), `frosch-rind` + `fabel-lehre-heute` (open-task) |
| `gleiche-laute` | `wolf-wahrheit` (1,1,9), `geschwister-anapher` (3,8,15–16), `dohle-anapher` (1,3,13–16) | `alliteration-einstieg`, `alliteration-erkennen`, `alliteration-endung`, `alliteration-markieren` (4,3,2; 1,3,5; 5,3,1), `anapher-erkennen`, `anapher-ende` (3,2), `alliteration-paar` (generated, `belege.yaml`) |
| `gegensatz-und-bild` | `wolf-oben-unten` (1,1,2–3), `frosch-klimax` (selbst gebaut), `caesar-klimax`, `wolf-raeuber` (1,1,3–4) | `antithese-einstieg`, `antithese-markieren` (1,24,1; 1,7,3–4), `metapher-vergleich`, `metapher-spiegel` (1,4,3), `stilmittel-zuordnen`, `klimax-erkennen` |
| `getrennt-und-doch-zusammen` | `wolf-truebes-wasser` (1,1,5–6), `saecke-sperrung` (4,10,1), `wolf-auslassung` (1,1,2–3), `feigling-auslassung` (5,2,15) | `hyperbaton-einstieg`, `hyperbaton-kng` (choice), `hyperbaton-markieren` (1,13,4; 1,13,11; 4,10,2), `ellipse-vulgare` (3,9,1), `ellipse-ergaenzen` (1,24,8), `hyperbaton-erkennen` |
| `gleich-gebaut` | `hund-ueberkreuz` (1,4,1), `simonides-gleichlauf` (4,23,11), `simonides-dreierfigur` (4,23,16–17) | `chiasmus-einstieg`, `ueberkreuz-pruefen`, `ueberkreuz-bauen` (ordering), `satzbau-zuordnen`, `dreierfigur-erkennen` |
| `wirkung` | `saecke-ganz` (4,10), Deutung A/B | `wirkung-einstieg`, `wirkung-feste-regel`, `wirkung-belege`, `wirkung-zuordnen`, `wirkung-hund` (1,4,1), `wirkung-urteil` (open-task) |

Selbst gebaute Sätze (immer als „selbst gebaut“ gekennzeichnet): *Rāna sē īnflat, magis īnflat, rumpitur.*; *Lupus
clāmat, minātur, agnum necat.*; *Lupus ut latrō agnum petit.*; *Agnus bibit, lupus bibit.*; *Vulpēs salit, altius
salit, altissimē salit.*; *Vulpēs salit, cadit, salit.*; *Lupus agnum terret, vulpēs corvum fallit.* / *… fallit corvum
vulpēs.*; *Vulpēs ūvās petit, imitātur bovem rāna.*; *servī magnīs saxīs mūrum aedificant.*

## Content structure

- **Die Wirkungs-Lupe** trägt die App. Sie stellt immer dieselben drei Fragen, in dieser Reihenfolge und mit diesen
  Worten: 1. „Was sagt der Text?“ 2. „Wie ist er gemacht?“ 3. „Was soll er bei den Lesern bewirken?“
- **Die Stilmittel-Kartei** wächst: jede Lernseite fügt Karten hinzu (Daten `src/data/kartei.yaml`, gezeigt vom
  Baustein `Kartei` am Seitenende). Jede Karte steht zusätzlich als `definition` im Abschnitt `erklaerung`
  (Glossar).
- **Abschnitte einer Lernseite** (ids überall gleich, Titel passend zur Seite): `einstieg` (Chatnachricht der
  Geschichte + Einstiegsaufgabe, nicht per Augenschein lösbar) → `erklaerung` (Originalverse im `LupenText`, Text,
  `definition`, Merke-Box) → `woerter` (`vocabulary` „Wörter für die Übungen“) → `uebung` (mindestens vier Übungen
  leicht → schwer, wechselnde Formen) → `kartei` (`Kartei`-Baustein, ein Satz Rückblick, ein Satz, was als Nächstes
  kommt).
- **Wiederholungsseite** `das-brauchst-du`: kein Setting, keine Figuren, kein Bild; Selbsttest (`self-test`),
  höchstens zwei Übungen; nennt jeden recap-Baustein mit Namen.
- **Geschichte** (erfunden, im Text einmal so eingeführt): Ella (14) und Jonas (14), 8. Klasse, bauen für den Tag der
  offenen Tür ihrer Schule eine kleine Ausstellung „Tiere, die uns etwas sagen“: pro Seite ein Plakat. Sie schreiben
  sich kurze Chatnachrichten (als `text` mit **Ella:** / **Jonas:**). Kein Bild der Figuren, keine weiteren Figuren.
  Schauplatz bleibt allgemein („ihre Schule“).
- Länge: höchstens 350 Wörter Lesetext und 350 Wörter in Aufgaben je Seite; nie mehr als vier Textblöcke in Folge.

## Terminology

- Anrede: „du“.
- **Fachbegriffe zuerst deutsch** (Regel 97): in Regeln, Meldungen, Aufgaben und Kartennamen steht der deutsche
  Name zuerst, der Fachbegriff in Klammern: Gleicher Anlaut (Alliteration), Gleicher Anfang (Anapher), Gegensatz
  (Antithese), Steigerung (Klimax), Bildlicher Ausdruck (Metapher), Sperrung (Hyperbaton), Auslassung (Ellipse),
  Gleichlauf (Parallelismus), Überkreuzstellung (Chiasmus), Dreierfigur (Trikolon), Lehre vorn oder hinten
  (Promythion, Epimythion). Die Namen stehen in `src/data/kartei.yaml`.
- Erklärt auf Seite `gleiche-laute` und danach vorausgesetzt: Stilmittel (eine besondere Art, Wörter zu wählen oder
  anzuordnen, damit ein Text wirkt), Anlaut (erster Laut), Inhaltswort (Substantiv, Verb, Adjektiv, Adverb; kleine
  Wörter: Präpositionen, Bindewörter, *nōn*), Glied (gleich gebauter Satz oder Satzteil).
- Ein Beispiel darf eine Regel nicht vereinfacht zeigen (Regel 98): zeigt das erste Beispiel einen Sonderfall (z. B.
  paariges *nec … nec*), kommt ein allgemeines dazu (*tū … tū*). Zwei gültige Konventionen stehen getrennt, die der
  App zuerst (Regel 99).
- Begriffe (überall gleich): Wirkungs-Lupe, die drei Lupen-Fragen, Stilmittel-Kartei, Karteikarte, Textbeleg (wie
  #537), Lehre, Promythion (Lehre vor der Geschichte), Epimythion (Lehre nach der Geschichte), Glied (ein Satz oder
  Satzteil, der mit anderen gleich gebaut ist), KNG (Kasus, Numerus, Genus).
- Begriffe der Schwester-Apps: Satzbild (#532: Kern, Baustein, andocken), Übersetzungsweg (#537: Stationen,
  Werkzeugkasten, Gliederungsband). Hier nur verlinken, nicht neu erklären.
- **Definitionen (so und nicht anders):**
  - Alliteration: gleicher Anlaut von mindestens zwei Inhaltswörtern in enger Folge; kleine Wörter (*in*, *et*,
    *nōn* …) dürfen dazwischen stehen. Es zählt der Laut in der Aussprache dieser Apps (c = k, v = w, qu = kw).
    Nie „Schulaussprache“ dazu sagen (in #528 heißt so die Aussprache mit c vor e/i wie z); Text: „die Aussprache,
    die du in diesen Apps lernst (c = k, v = w, qu = kw)“, Link
    https://rdmueller.github.io/latein-wortbaum/lesen-lernen-ordnen/aussprache/. Keine Alliteration, die an c vor e,
    i, ae, oe hängt (dort klingt c in der anderen Aussprache wie z); als Ablenker nur mit Meldung, die beide
    Aussprachen nennt.
  - Anapher: dasselbe Wort am Anfang aufeinanderfolgender Sätze, Verse oder Glieder.
  - Antithese: Gegenüberstellung gegensätzlicher Begriffe.
  - Klimax: Steigerung über mindestens drei Glieder.
  - Metapher: übertragener Ausdruck ohne „wie“; mit „wie“ ist es ein Vergleich.
  - Hyperbaton (Sperrung): Wörter, die nach KNG zusammengehören, stehen durch andere Wörter getrennt.
  - Ellipse: Auslassung eines leicht ergänzbaren Wortes, oft *est/sunt*. Ein Subjekt, das nur in der Verbendung
    steckt, ist **keine** Ellipse.
  - Parallelismus: aufeinanderfolgende Glieder haben dieselbe Reihenfolge der **Satzglieder** (a b – a b).
  - Chiasmus: aufeinanderfolgende Glieder haben die umgekehrte Reihenfolge der **Satzglieder** (a b – b a).
    Ebene ist immer das Satzglied (Subjekt, Prädikat, Objekt, Adverbiale), nie die Wortart.
  - Trikolon: drei gleichartige Glieder.
- Wirkung nie als feste Gleichung („Alliteration bewirkt …“); immer „an dieser Stelle …“.
- Ein Stilmittel nur benennen, wenn es im Originaltext wirklich vorliegt. Eine Stelle kann mehrere tragen; die
  Lösung nennt die weiteren.
- Namen im deutschen Text deutsch und ohne Makron (Phaedrus, Äsop, Augustus). Lateinische Wörter immer mit Makrons.

### Lemmata mit Längen (geprüft in Wiktionary, en, 2026-12-13)

repellō (repulsus), ille, vēritās, vīs (Pl. vīrēs), nec, hic, experior (expertus), sum, contumēlia, repulsa, tuus,
sentiō, calamitās, male, mulcō, grāculus, famēs (Abl. famē), cōgō (coāctus), vulpēs, altus, vīnea, ūva, appetō,
summus, saliō, lāniger, contrā, timeō, alius, fūstis, congerō, onerō, saxum, tū, fōrma, nē, corrumpō, nēquitia,
malus (schlecht; *mālus* = Apfelbaum), faciēs, iste, mōs, vincō, bonus, quīdam, affirmō, mortuus, cōnspectus,
prōdeō, sine, mora, teneō, ōs (ōris, Mund), dīmittō, cibus, petō, possum, adeō, attingō, canis, currō, bibō, Nīlus,
flūmen, penna, pāvō, dēcidō, tollō (sustulī), calvus, mordeō (momordī), musca, clārus, collum, iactō,
tintinnābulum, pretium, prex (precis), addūcō, agnus, respondeō, equidem, nāscor (nātus), persōna, tragicus, fors
(forte), videō (vīdī), rīvus, īdem, lupus, veniō (vēnī), contentus, noster, sī, sēdēs, nātūra, dō (dedī), volō,
patior, agrestis, nūdō, caput, misereor (miseritus), pānis, mittō (mīsī), rāna, palūs (palūdis), pugna, taurus,
intueor, Mercurius, mandātum, fūrtim, igitur, Iuppiter (Iovis), onus, dīves, celsus, cervīx, ēmineō, zōna,
pretiōsus, colligō, hic (Pl. hī), rēs.

## Exercise patterns

| Muster | Form | Was variiert | Beispiel |
|---|---|---|---|
| Stilmittel finden | `vue-component` `Markieren` (Wörter antippen; geprüft wird die genaue Wortmenge; Rückmeldung je typischem Fehler) | Stelle, Stilmittel | `fabeln/gleiche-laute`, `alliteration-markieren` |
| Stilmittel erkennen | `single-choice` / `multiple-choice`: Welche Stelle hat …? Ablenker = echte Fehlvorstellungen (gleicher Buchstabe, aber nicht in enger Folge; Wort wiederholt, aber nicht am Anfang) | Stellen | `alliteration-erkennen`, `anapher-erkennen` |
| Fehlvorstellung prüfen | `true-false` mit `hint`; nur klare Fälle, nie eine strittige Grenze (z. B. Abstand) | Aussage | `alliteration-endung` |
| Lücke im Muster | `language-task` `mode: gap` (`accents: ok`, im Aufgabentext gesagt; `mistakes` ohne Makron) oder `mode: choice` (KNG); die Übersetzung darf das Lückenwort nicht verraten | Stelle | Seite `getrennt-und-doch-zusammen` |
| Benennen aus der Datei | `generated` aus `src/data/belege.yaml` (`pick: 1`, `where` auf `seite`; `compare: { choice: b.optionen }`; zwei `mistakes` aus `falsch`/`falschGrund` und `falsch2`/`falschGrund2`; Ablenker sind Fehlvorstellungen: gleiche Endung, Buchstabe mitten im Wort, Buchstabe gegen Laut) | Beleg | `alliteration-paar` |
| Wo endet das Muster? | `language-task` `mode: gap`: das Wort schreiben, mit dem das Muster aufhört (prüft Verstehen statt Abschreiben) | Stelle | `anapher-ende` |
| Belege wählen / Musterantwort | `multiple-choice` „Welche Stellen stützen …?“, `open-task` mit Selbstprüfpunkten | Deutung | Seite `wirkung` |
| Zuordnen | `matching`: Geschichte ↔ lateinische Lehre, Stelle ↔ Stilmittel (mit Vergleich „wie“ als Ablenker-Paar), Stelle ↔ Wirkung | Stellen | `fabel-lehre-zuordnen`, `stilmittel-zuordnen`, `satzbau-zuordnen`, `wirkung-zuordnen` |
| Muster bauen | `ordering`: die Satzglieder eines Glieds so ordnen, dass eine Überkreuzstellung entsteht | selbst gebauter Satz | `ueberkreuz-bauen` |
| Eigene Worte, eigenes Urteil | `open-task` (Lehre in eigenen Worten + Beispiel von heute; Stilmittel, Stelle, Wirkung, Urteil) | Fabel | `fabel-lehre-heute`, `wirkung-urteil` |

- Kein Markdown in Übungsfeldern. Beispiele aus Erklärung, Merke oder Kartei nie in einer Übung derselben Seite.
- Position der richtigen Option über die App wechseln (Optionen werden nicht gemischt).
- Jede Meldung: ein Satz zur Regel + eine Frage; nennt nicht die Lösung.
- Jeder lateinische Satz in einer Übung hat seine deutsche Übersetzung in `material`, Text oder Meldung.
- `true-false` immer mit `hint`. Selbsteinschätzung später: nur Aufgaben ohne Wortblock lösbar.

## Figures

- Keine Bilder. Markierte Texte zeigt der eigene Baustein `LupenText`:
  - Daten: `src/data/stellen.yaml`, je Stelle `id`, `stelle` (z. B. „Phaedrus 1,1,9“), `zeilen` (je Zeile `woerter`:
    Liste von `{ w, m?, g? }` – Wort, Marke, Gruppenzeichen – und `deutsch`), optional `quelle`.
  - Marken (`m`) und ihr Aussehen (wie in `aussehen` der Kartei): `lehre` (Balken links, als `art` der Zeile),
    `alliteration` (blau, gepunktet, Anlaut fett), `anapher` (orange, Rahmen), `antithese` (violett, doppelt
    unterstrichen, Zahl je Paar), `klimax` (grün, dick unterstrichen, Stufe 1–3), `metapher` (petrol, wellig),
    `hyperbaton` (braun, Bogen darüber, gleiche Zahl), `ellipse` (grau, ergänztes Wort in [ ], gestrichelt; das
    ergänzte Wort steht als eigenes Wort in `woerter`), `parallelismus` (pink, gestrichelt, Buchstaben a b c),
    `chiasmus` (indigo, unterstrichen, Buchstaben a b), `trikolon` (gold, fett, gepunktet, Zahl 1–3). Ein Wort trägt
    höchstens eine Marke; für eine andere Sicht auf dieselbe Stelle eine eigene Stelle-id anlegen.
    Farbe und Linie/Form immer zusammen; die Legende unter dem Text zeigt ein Musterwort („Abc“) in der Marke, den
    Namen und `aussehen` aus `kartei.yaml`.
  - Prop `zeilennummern: true`, wenn Aufgaben Zeilen nennen (Seite `wirkung`). Sind an einer Stelle nicht alle
    Stilmittel markiert, sagt die Unterschrift, welche fehlen.
  - Ohne JavaScript: `nojs` gibt den Text mit den Marken in Worten.
- `Kartei` zeigt alle Karten aus `src/data/kartei.yaml` (`id`, `name`, `merkmal`, `kapitel`, `zeichen`, `aussehen`);
  Props `neu` und `bisher` (ids) sagen, welche auf dieser Seite dazukommen und welche schon gesammelt sind. Ein Satz
  davor erklärt die Zeichen (★ neu, ✓ gesammelt, gestrichelt kommt noch). Keine Platzhalter-Karten für spätere
  Kapitel: Kapitel 2–3 hängen ihre Karten an.
- `Markieren`: Props `aufgaben` (je `aufgabe`, `stelle`, `woerter`, `deutsch`, `loesung`, `fehler`, `weitere`),
  `zuWenig`, `zuViel`, `nichts`, `auswahl` („Gewählt: {woerter}“), `keine`. Ein typischer Fehler greift auch, wenn
  seine Wörter unter anderen gewählt sind. Mindestens zwei Aufgaben je Block, jede mit eindeutiger Wortmenge. `weitere` nennt kein Stilmittel einer
  späteren Seite beim Namen, nur die Seite.
- Tabellen bei 360 px höchstens zwei Spalten. Unten ≥ 50 px frei.

## Sources

- **Phaedrus, Fabulae Aesopiae.** Textgrundlage: The Latin Library (https://www.thelatinlibrary.com/phaedr1.html …
  `phaedr5.html`), abgeglichen mit la.wikisource („Fabulae (Phaedrus)/Liber I–V“). Beide nennen keine Ausgabe;
  verwendet werden nur Stellen, die in beiden gleich lauten, oder die gewählte Lesart steht hier:
  - 1,13,2: *fere* (Wikisource) / *serae* (The Latin Library) – Zeile wird nicht verwendet.
  - 1,13,9: *dum vult vōcem* (Wikisource) / *dum etiam vōcem vult* (The Latin Library) – nicht verwendet.
  - 1,5,7: Löwenrede unterscheidet sich (*nominor quoniam leo* / *nomine hoc quia rex cluo*) – nicht verwendet.
  - 4,3,2: *appetēbat* (Wikisource) statt *adpetēbat*.
  - 1,3,5: *Pennās* (Wikisource) statt *pinnās*.
  - 1,30,1: *Rāna in palūde* (Wikisource) statt *Rana e palude*.
  - 2,7,5: *tintinnābulum* (Wikisource) statt *tintinabulum*.
  - 1,4,7: gekürzt ohne *adeō*, als „gekürzt“ gekennzeichnet.
  Zeilenzählung nach Wikisource.
- Phaedrus' Angaben: Prolog Buch 1 (*versibus senariis*, Aesop als Quelle), Titel *Phaedri Augusti liberti*.
- Wikipedia (de): Fabel (Aufbau: Promythion/Epimythion), Phaedrus, Alliteration, Anapher, Hyperbaton, Chiasmus,
  Trikolon (gelesen 2026-12-13).
- Schwester-App #537 „Den Text deuten“: Textbeleg, Musterantworten.
- Übersetzungen: eigene. Keine Texte aus Schulbüchern. Bearbeitete Fassungen heißen „frei nach Phaedrus“; selbst
  gebaute Übungssätze heißen „selbst gebaut, frei nach Phaedrus“.

## Adding a chapter or round

1. Bausteine und `requires` aus der Karte lesen; Kapitelordner `src/<kapitel>/` mit `chapter.yaml`, in
   `src/app.yaml` unter `chapters` anhängen.
2. Fehlende Voraussetzungen als eine Sammel-Wiederholung `das-brauchst-du` am Kapitelanfang.
3. Neue Karten in `src/data/kartei.yaml` anhängen (mit `kapitel`), neue Stellen in `stellen.yaml`, neue Belege in
   `belege.yaml`; neue Marken-Arten in `LupenText.vue` (Stil) und in dieser Datei (Figures) ergänzen.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“; jede Stelle zweifach abgleichen, Lemmata in
   Wiktionary prüfen und oben eintragen.
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt; nur
   Übungen, die ohne Wortblock, Glossen und Übersetzung der Seite lösbar sind (Übersetzung steht in der Aufgabe).
6. `npx vp build`, `npx --no -- lernapps check`, Lernenden- und Fachprüfung, Commit.

## Rules learned from mistakes

- Keine Aufgabe auf einer strittigen Grenze (Inhaltswort zwischen zwei gleichen Anlauten) – Creator zur Musterseite.
- Kein „falsches“ Beispiel, das nach der eigenen Definition auch richtig sein kann (*quem … quem* in 1,4: Glieder
  beginnen mit *quem*) – aus der Fachprüfung der Musterseite.
- Begründung muss stimmen, nicht nur das Ergebnis: *ad* zählt als kleines Wort gar nicht mit (nicht „zu weit weg“).
- Lückenaufgaben: Übersetzung und Wortblock dürfen das Lückenwort nicht verraten (*aliī … aliī* war abschreibbar).
- Ablenker der generierten Aufgabe sind Fehlvorstellungen, nicht einfach andere Wortpaare.
- Seitenverweise nur auf Seiten, die es gibt; Kartei ohne Platzhalter späterer Kapitel (Lernenden-Prüfung).
- Dieselbe lateinische Zeile hat auf jeder Seite dieselbe Übersetzung (Gesamtprüfung).
- Übergänge der Geschichte am Seitenende müssen zur nächsten Seite passen (Plakat-Wechsel nur, wo er stattfindet).
- Gleichlauf/Überkreuzstellung nur an Stellen, deren Satzglieder eindeutig sind (nicht 4,10,2–3, nicht 1,7,3–4).
- Eine Stelle mit zwei möglichen Gegensatzpaaren gehört nicht in eine Antipp-Aufgabe (3,9,1).
- Zeilenumbruch in YAML-Text nie vor „1.“ o. Ä.: Markdown macht daraus eine Liste („im 1. Jahrhundert“).
