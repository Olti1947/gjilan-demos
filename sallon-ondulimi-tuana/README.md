# Sallon Ondulimi Tuana

Static site: no build step, no dependencies. Open `index.html` or run `python3 -m http.server`.

    index.html        page content (Albanian; English sits in the data-en attributes)
    css/styles.css    colors and fonts are at the top, in :root
    js/config.js      WhatsApp number, salon name, Instagram, waitlist URL
    js/app.js         reservation drawer, color picker, reviews, language switch
    img/  fonts/      hair-tone textures, self-hosted fonts

## WhatsApp number
Change `WHATSAPP_NUMBER` in `js/config.js` (international format). Every button follows it.
Also replace `38345427441` and the visible phone number in `index.html`: those links are the fallback when JavaScript is off.

## Before going live
- Replace everything underlined with dots: prices, durations, hours, address, years of experience.
- Replace the four sample reviews with real ones, and remove the "sample" line.
- Replace the Unsplash photos with the salon's own.
- Set `WAITLIST_ENDPOINT`, or remove the masterclass section. While it is empty, no email is saved.
- Remove the demo banner and the `noindex` tag.

## Hosting
Upload the folder as it is. Cloudflare Pages: no build command, output directory = this folder. GitHub Pages also works.
