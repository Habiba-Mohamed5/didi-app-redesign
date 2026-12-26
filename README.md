# RideFlow

A clickable prototype of a ride-hailing booking flow, built in plain HTML, CSS and
JavaScript. Five screens: home, ride options, matching, in-ride, receipt. It began
as a redesign study of the DiDi app; the layout, type, colour and interactions here
are original.

This is **a coded prototype, not a Figma file**. There is no design-tool source
behind it. The screens are real DOM you can open, click and inspect in a browser,
which is the point: the interaction is the deliverable, not a static mockup.

![overview](screenshots/overview.png)

## Run it

No build step, no dependencies:

```bash
open index.html          # macOS
xdg-open index.html      # Linux
# or: python3 -m http.server 8000  →  http://localhost:8000
```

On a phone, open the file in Safari or Chrome and the device frame collapses to
fill the screen.

## The five screens

| Screen | File section | What it does |
| --- | --- | --- |
| Home | `[data-screen="home"]` | Destination search at the top, saved places (Home, Work) one tap away |
| Options | `[data-screen="options"]` | Ride tiers with fare, ETA and car type on the card |
| Matching | `[data-screen="matching"]` | Driver card with plate, rating, safety actions |
| In ride | `[data-screen="ride"]` | Live trip state, share-trip and emergency entry points |
| Receipt | `[data-screen="receipt"]` | Itemised fare: base, distance, time, surcharge |

| Home | Options | Matching |
| --- | --- | --- |
| ![home](screenshots/home.png) | ![options](screenshots/options.png) | ![matching](screenshots/matching.png) |

| In ride | Receipt |
| --- | --- |
| ![ride](screenshots/ride.png) | ![receipt](screenshots/receipt.png) |

## What changed and why

1. **Search before map.** The destination field sits at the top of the home
   screen. The original app puts search behind a bottom bar, which costs a tap
   for the one action every ride starts with.
2. **Two saved places, always visible.** Home and Work cover most trips, so they
   are one tap from launch instead of a scroll into a sheet.
3. **Fare and time on the option card.** Price, arrival estimate and car type in
   one row, so the choice is made without opening a details sheet.
4. **Safety in the matching screen.** The driver card carries plate, rating and a
   share-trip action before the car moves, instead of burying them in a menu.
5. **A receipt that explains the price.** Base, distance, time and any surcharge
   are itemised, because "why was this 34 and not 28" is the most common support
   question in every ride app.

## Files

```
index.html      the five screens and the annotated design notes
styles.css      device frame, screen transitions, type and colour scale
app.js          ~40 lines: screen state, advance/back, keyboard arrows
screenshots/    captured from the running prototype in headless Chrome
```

## Notes and limits

- Every fare, driver name, plate and ETA is sample data written into the markup.
  Nothing is wired to a live DiDi API, and no real service is being imitated.
- No real map is rendered. The map area is a CSS gradient with a route line, so
  the prototype stays a single file with no API key.
- Accessibility: screens are real sections toggled with a class, buttons are
  `<button>`, and arrow keys move through the flow. Focus order was not audited.
- The redesign takes no assets from DiDi. Type, colour and iconography are
  original to this prototype, and the DiDi name appears only to describe what is
  being redesigned.
