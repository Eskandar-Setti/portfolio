# Portfolio von Eskandar Setti

Persönliche Bewerbungswebsite für eine Ausbildung zum Fachinformatiker in Deutschland. Eigenes Webprojekt von Eskandar Setti mit HTML, CSS und JavaScript.

**Live:** https://eskandar-setti.github.io/portfolio/

## Inhalt der Seite

| Abschnitt | Was dort steht |
| --- | --- |
| Start | Name, Ziel, Lebenslauf als PDF |
| Über mich | Kurze Vorstellung |
| Kenntnisse | IT und Sprachen |
| Berufserfahrung | Casanova System, Electro Setti, Praktikum in der Verwaltung |
| Zertifikate | Cisco, Audinate, Goethe-Institut, telc, Coursera und Udemy, die meisten mit PDF |
| Bildung und Engagement | Studium, Abitur, Junior Chamber International |
| Projekt | Diese Website |
| Kontakt | E-Mail, WhatsApp, LinkedIn, GitHub |

## Technik

- **HTML5** mit semantischen Elementen wie `header`, `nav`, `main`, `section` und `article`
- **CSS3** mit Grid, Flexbox, CSS-Variablen und Media Queries für kleine Bildschirme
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
└── images/       Foto und Favicon
```

## Lokal starten

```bash
git clone https://github.com/Eskandar-Setti/portfolio.git
cd portfolio
```

Danach `index.html` im Browser öffnen. Eine Installation ist nicht nötig.

## So funktioniert der Code

**Mobiles Menü.** Bis 860 Pixel Breite blendet `style.css` die Navigation aus und zeigt den Knopf „Menü“. Ein Klick ruft in `script.js` die Funktion `setMenu()` auf. Sie setzt die Klasse `open`, und das CSS zeigt das Menü an. Ein Klick auf einen Link oder die Escape-Taste schließt es wieder.

**Layout.** Auf großen Bildschirmen ordnet CSS Grid die Abschnitte in zwei Spalten an, damit man wenig scrollen muss. Einfache Reihen wie Navigation und Kontakt nutzen Flexbox. Auf kleinen Bildschirmen stellen Media Queries alles auf eine Spalte um.

**Farben.** Alle Farben stehen als Variablen in `:root` am Anfang von `style.css`. Eine Änderung dort wirkt auf der ganzen Seite.

**Barrierefreiheit.** Das Foto hat einen Alternativtext, die Seite ist mit der Tastatur bedienbar, ein Sprunglink führt direkt zum Inhalt, und `aria-expanded` meldet Screenreadern den Zustand des Menüs.

**Datenschutz.** Schrift und Icons liegen im Repository. Beim Öffnen der Seite gehen deshalb keine Anfragen an Google Fonts oder andere Drittanbieter.

## Inhalte ändern

- **Lebenslauf:** neue Datei unter dem gleichen Namen `files/cv.pdf` speichern
- **Zertifikat:** PDF in `files/` ablegen und in `index.html` im Abschnitt `zertifikate` einen `<li>`-Eintrag kopieren und anpassen
- **Gestaltung oder Skript:** nach jeder Änderung an `style.css` oder `script.js` in `index.html` die Zahl hinter `?v=` erhöhen. Sonst zeigen Browser noch die alte Datei aus dem Zwischenspeicher.
- **Berufserfahrung:** in `index.html` einen `<article class="entry">` kopieren und anpassen

GitHub Pages veröffentlicht die Änderungen, sobald sie im Hauptbranch sind. Das dauert meist wenige Minuten.

## Lizenzen

- Schrift [Poppins](https://fonts.google.com/specimen/Poppins): SIL Open Font License, siehe `fonts/OFL.txt`
- Icons: [Font Awesome Free](https://fontawesome.com/license/free), CC BY 4.0
- Texte, Foto und Dokumente gehören Eskandar Setti und dürfen nicht ohne Erlaubnis verwendet werden.
