# صار جديدًا — invitation site

The invitation as a plain website: one page, three files, no build step and nothing to install.
Double-click `index.html` and it runs, online or offline.

---

## Open it

Double-click `index.html`. That's it.

If you want to see it the way a phone sees it, open your browser's developer tools, turn on the
device toolbar and pick a phone (iPhone or a 390px Android). The page is built for that first.

## What is in the folder

| File | What it is |
| --- | --- |
| `index.html` | The page: the artwork, the envelope, the invitation, and every word on it |
| `style.css` | All the styling: colours, sizes, and the opening animation |
| `script.js` | The one interaction: a tap on the envelope opens the invitation |
| `assets/scene.jpg` | The workshop artwork at the top of the card |
| `assets/card.jpg` | The square picture WhatsApp and other apps show as a link preview |
| `assets/fonts/` | Amiri and Cairo, bundled so the page looks right offline and on any device |

Nothing here talks to the internet. The only outbound link is the map search in the details.

---

## Editing it

### The words

Everything is in `index.html`, in the block marked **THE INVITATION TEXT** and the block below the
card. Each line is one short tag, so you can read it and change it in place:

- `دعوة` — the small line above the name
- `صار جديدًا` — the event name (`<h1 class="name">`)
- `«هأنذا صانع أمرًا جديدًا»` — the verse
- `إشعياء ٤٣:١٩` — the verse reference
- `السبت ٢٦ / ١٢ / ٢٠٢٦` — the date
- `٦:٣٠ مساءً` — the time
- `كنيسة رئيس الملائكة الجليل رافائيل` — the venue
- `قطاع غرب الإسكندرية` — the district
- `اضغط لفتح الدعوة` — the line under the envelope
- the **BELOW THE CARD** block — the details table, the note, the map link, and the closing line

Keep the Arabic-Indic numerals (`٠١٢٣٤٥٦٧٨٩`) if you want the page to stay in the same voice; Latin
digits work too but will look different.

### The colours

`style.css`, section **2. PALETTE AND TIMING**. Every colour is a named variable, used everywhere
it appears, so changing one value changes the whole page:

- `--panel` — the deep red behind the envelope
- `--panel-deep` — the darker red band around the card
- `--edge` — the thin gold border, `--edge-soft` is the second hairline inside it
- `--gold` — the small gold labels (دعوة, the verse reference)
- `--gold-bright` — the event name, `--gold-shine-1..4` are the sheen that moves across it
- `--cream` — the invitation text, `--cream-soft` the quieter district line
- `--paper-top` / `--paper-mid` / `--paper-low` — the envelope paper
- `--seal-hot` / `--seal-red` / `--seal-deep` — the wax seal
- `--page`, `--ink`, `--ink-soft` — the light page and its text below the card

### The timing

Same block:

- `--flap-time` — how long the envelope flap takes to swing open (0.66s)
- `--fade-time` — the envelope fading out and each line fading in (0.5s)
- `--rise-time` — how long each line takes to settle into place (0.6s)
- `--stagger-start` — the pause before the first line appears (0.36s)
- `--stagger-step` — the gap between one line and the next (0.08s)

The snow is section **7**: each `.flake-1` to `.flake-4` has its own `animation-duration` and
`animation-delay`. Set `animation: none` on `.flake` to remove it.

### How the opening works

The invitation text is already in the panel; the envelope sits on top of it. `script.js` does one
thing on a tap: it adds the class `is-open` to `.stage`, disables the button, and shows the details
below. All the motion comes from the CSS that follows from that class. If you want the page to open
with the invitation already revealed, link to `index.html#open`.

---

## Hosting it

Any static host will do, because there is nothing to build and nothing to configure:

1. Drag the whole `invite-site` folder onto [Netlify Drop](https://app.netlify.com/drop) — you get a
   link in seconds. Cloudflare Pages, Vercel and GitHub Pages work the same way.
2. Or upload the folder to any web server and open `index.html`.
3. Or keep it local and open `index.html` from a USB stick.

Keep the folder structure as it is: `index.html` expects `style.css`, `script.js` and `assets/`
next to it.

---

## Notes

- The page is Arabic and right-to-left: `<html lang="ar" dir="rtl">`. Keep that if you translate or
  rewrite the text in Arabic.
- The map link opens a Google Maps search for the church name, not a pin on the exact building.
- Amiri and Cairo are licensed under the SIL Open Font License, so they can travel with the site.
- `assets/card.jpg` is what shows up as the preview picture when the link is shared; swap it if the
  invitation changes.
