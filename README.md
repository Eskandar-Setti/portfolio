# Portfolio von Eskandar Setti

Persönliche Bewerbungswebsite für eine Ausbildung zum Fachinformatiker in Deutschland. Eigenes Webprojekt von Eskandar Setti mit HTML, CSS und JavaScript.

**Live:** https://eskandar-setti.github.io/portfolio/

## Inhalt der Seite

| Abschnitt | Was dort steht |
| --- | --- |
| Start | Ziel, kurze Vorstellung, Lebenslauf als PDF |
| Über mich | Werdegang und Eckdaten |
| Kenntnisse | IT, Berufsalltag, Sprachen |
| Projekt | Diese Website, mit Link zum Code |
| Zertifikate | Cisco, Goethe-Institut, telc, Coursera und Udemy, jeweils mit PDF |
| Berufserfahrung | Aufgaben bei Casanova System und Electro Setti, Praktika |
| Bildung und Engagement | Studium, Abitur, Junior Chamber International |
| Kontakt | E-Mail, WhatsApp, LinkedIn, GitHub |

## Technik

- **HTML5** mit semantischen Elementen wie `header`, `nav`, `main`, `section` und `article`
- **CSS3** mit Grid, Flexbox, CSS-Variablen und einer Media Query für kleine Bildschirme
- **JavaScript** ohne Bibliotheken
- **Git und GitHub** für die Versionsverwaltung, **GitHub Pages** für das Hosting

Es gibt kein Framework und keinen Build-Schritt. Für eine einzelne Seite mit festen Inhalten reicht das aus, und jede Datei lässt sich direkt im Browser öffnen und nachvollziehen.

## Projektstruktur

```text
portfolio/
├── index.html    Inhalt und Struktur der Seite
├── style.css     Gestaltung, nach Abschnitten sortiert
├── script.js     Menü und Jahreszahl im Footer
├── files/        Lebenslauf und Zertifikate als PDF
├── fonts/        Schrift Poppins mit Lizenz
└── images/       Fotos und Favicon
```

## Lokal starten

```bash
git clone https://github.com/Eskandar-Setti/portfolio.git
cd portfolio
```

Danach `index.html` im Browser öffnen. Eine Installation ist nicht nötig.

## So funktioniert der Code

**Mobiles Menü.** Bis 860 Pixel Breite blendet `style.css` die Navigation aus und zeigt den Knopf „Menü“. Ein Klick ruft in `script.js` die Funktion `setMenu()` auf. Sie setzt die Klasse `open`, und das CSS zeigt das Menü an. Ein Klick auf einen Link oder die Escape-Taste schließt es wieder.

**Layout.** Bereiche mit mehreren Spalten nutzen CSS Grid, einfache Reihen nutzen Flexbox. Auf kleinen Bildschirmen stellt die Media Query alles auf eine Spalte um.

**Farben.** Alle Farben stehen als Variablen in `:root` am Anfang von `style.css`. Eine Änderung dort wirkt auf der ganzen Seite.

**Barrierefreiheit.** Bilder haben Alternativtexte, die Seite ist mit der Tastatur bedienbar, ein Sprunglink führt direkt zum Inhalt, und `aria-expanded` meldet Screenreadern den Zustand des Menüs.

**Datenschutz.** Schrift und Icons liegen im Repository. Beim Öffnen der Seite gehen deshalb keine Anfragen an Google Fonts oder andere Drittanbieter.

## Inhalte ändern

- **Lebenslauf:** neue Datei unter dem gleichen Namen `files/cv.pdf` speichern
- **Zertifikat:** PDF in `files/` ablegen und in `index.html` im Abschnitt `zertifikate` einen `<li>`-Eintrag kopieren und anpassen
- **Berufserfahrung:** in `index.html` einen `<article class="job">` kopieren und anpassen

GitHub Pages veröffentlicht die Änderungen, sobald sie im Hauptbranch sind. Das dauert meist wenige Minuten.

## Lizenzen

- Schrift [Poppins](https://fonts.google.com/specimen/Poppins): SIL Open Font License, siehe `fonts/OFL.txt`
- Icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0
- Texte, Fotos und Dokumente gehören Eskandar Setti und dürfen nicht ohne Erlaubnis verwendet werden.
