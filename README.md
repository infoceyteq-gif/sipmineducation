# සිප්මින් අධ්‍යාපන මධ්‍යස්ථානය — Website (Sipmin Education Center)

Grade 6 – Ordinary Level (2026) අධ්‍යාපන මධ්‍යස්ථානය සඳහා premium 3D-look වෙබ් අඩවියක්.
Static HTML / CSS / JavaScript — hosting සඳහා GitHub Pages, Vercel හෝ Netlify වලට සුදුසුයි.

## ඇතුළත් වන දේ

- **Home page (`index.html`)** — hero (particles + 3D layered cards), විෂයන්, ගුරුමණ්ඩලය
  (availability සමඟ), ශ්‍රේණිය අනුව පෙරහන් කළ හැකි පන්ති කාලසටහන, සම්බන්ධතා.
- **Registration (`register.html`)** — ළමා ලියාපදිංචි පෝරමය (ශිෂ්‍ය විස්තර, දෙමාපිය විස්තර,
  විෂයන් තේරීම). Submit කළ පසු **WhatsApp ඔස්සේ සෘජුවම** මධ්‍යස්ථානයට යැවේ
  (wa.me link), copy/print විකල්ප සමඟ.

## විස්තර වෙනස් කරන්නේ කෙසේද?

සියලු දත්ත (නම්, විෂයන්, ගුරුමණ්ඩලය, කාලසටහන, දුරකථන අංක, ලිපිනය) ඇත්තේ
එක් ෆයිල් එකක — **`js/data.js`**. එය සංස්කරණය කිරීමෙන් වෙබ්සයිට් එකේ සියල්ල
යාවත්කාලීන වේ. අනෙක් ෆයිල් වල අත් නොගසන්න.

- `assets/` — logo, සටහන් පොත් කවර ඡායාරූප
- `css/styles.css` — සම්පූර්ණ මෝස්තරය (ash/light premium 3D theme)
- `skills/` — මෙම ව්‍යාපෘතියට භාවිතා කළ AI skills (SKILLS-INDEX.md බලන්න)

## Run කරන්නේ කෙසේද?

```bash
python3 -m http.server 4173
# http://localhost:4173
```

හෝ ඕනෑම static server එකක් (Live Server, `npx serve`, ආදිය).

## Deploy

Static site එකක් නිසා GitHub Pages / Vercel / Netlify — ඕනෑම තැනක හොස්ට් කළ හැකිය.
