# Skizze: Übungsbaustein `Markieren` (360 px)

Aufgabe (Text der Seite): „Tippe die Wörter an, die die Alliteration bilden.“

1. **Start:** Die Stelle steht als Reihe von Wort-Schaltflächen, darunter die Übersetzung:

   ```
   [ Fame ] [ coācta ] [ vulpēs ] [ altā ] [ in ] [ vīneā ]
   [ ūvam ] [ adpetēbat, ] [ summīs ] [ saliēns ] [ vīribus. ]
   Vom Hunger gezwungen griff der Fuchs in einem hohen Weinberg nach einer Traube
   und sprang mit allen Kräften.
   ```

   Keine Markierung, kein Zähler, der die Lösung verrät.

2. **Antippen** (Maus, Finger oder Tab + Leertaste): Ein gewähltes Wort bekommt einen dicken Rahmen **und** ein
   Häkchen ✓ (nicht nur Farbe); `aria-pressed="true"`. Noch einmal antippen nimmt es zurück.
   `aria-live` sagt: „summīs gewählt. 1 Wort gewählt.“

3. **Prüfen** (Schaltfläche der Seite): richtig → „Richtig“ + Erklärung der Seite. Falsch → Rückmeldung nach dem
   Fehler, z. B.:
   - nur *summīs saliēns* gewählt: „Zur Alliteration gehören alle aufeinanderfolgenden Wörter mit demselben Anlaut.
     Welches Wort folgt noch?“
   - *vulpēs* mitgewählt: „Eine Alliteration verbindet Wörter, die direkt aufeinander folgen. Steht *vulpēs* neben
     den anderen?“

4. **Lösung zeigen** (Seite): die richtigen Wörter mit Rahmen und ✓.

Ohne JavaScript: Aufgabe und Lösung als Text (`describe`).
