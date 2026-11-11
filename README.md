# Centerfield Supply

## GitHub repository

The source is stored in the private `nassimback/centerfield-supply` repository.
GitHub Pages is unavailable for private repositories on this account's current
plan, so this repository does not publish a website. The app uses `noindex` and
keeps the live WordPress site unchanged. The contact form prepares an email
draft in the visitor's email app; it does not submit to a server.

Local React + Vite homepage with self-hosted brand fonts, existing field photography, logo-derived decorative motifs and an original generated industrial background texture.

## Run

- `npm install`
- `npm run dev`
- Open http://127.0.0.1:5173
- `npm run build` creates the production bundle in `dist/`.

## Structure

- `src/App.jsx`: homepage sections and local interactions.
- `src/styles.css`: brand tokens, typography, component styles and responsive layouts.
- `src/content.json`: product categories and services.
- `public/images/`: photography, logo, vector motifs and industrial texture.
- `public/fonts/`: League Gothic and Nata Sans.
- `public/resources/`: PDF downloads.

Product search filters the eight categories. Specialized product tabs support arrow keys, Home and End. Services use accessible accordion buttons. Navigation collapses on smaller screens.

The enquiry form validates required fields and prepares a mailto draft. No submission backend is connected and no email is automatically sent. Add a server-side form handler before using direct website submissions in production.

Some category photographs show shared applications from the existing image library. Replace these with dedicated category images when available. Case study PDFs retain their draft status and attribution.

The WordPress staging site was not changed by this React implementation.

## Section design studies

Open http://127.0.0.1:5173/design-studies for 35 concepts: seven each for Industries, the below-hero proof bar, Downloads, Case Studies, and AquaRockBag. Use the section navigation and mark a favourite in each group. Favourites are temporary for the current visit. The homepage retains its current sections until selections are made.

The readability update increases body, label, navigation and supporting text sizes. The specification section uses equal columns with all copy on the left and a field image filling the right column to the same height; mobile stacks the image below.
