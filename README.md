# Jytte & Lis — Family Tree (1400–2026)

Interactive four-view genealogy visualizer starting from the two sisters **Jytte Mathiesen (née Larsen)** and **Lis Hørlyk Petersen (née Larsen)**, tracing all four grandparent lineages across **15 generations (197 direct ancestors · 220 documented relatives · 44 parishes · 51 archived primary parish scans)** across Denmark, Schleswig, and Sweden.

## Four Grandparent Branches

- **Paternal grandfather — Carl Gustav Larsen** *(Blue)*: Ladby, Kølstrup (Funen) back to 1713/1743 & Kräcklinge, Örebro län (Sweden).
- **Paternal grandmother — Anna Johanne Schjønnemann** *(Green)*: East Jutland — Dalby, Sønder Bjert, Hejls, Taps, Lejrskov, Jordrup, Læborg, Veerst & Andst back to 1718/1744.
- **Maternal grandfather — Laurids Hørlyk** *(Plum)*: Sønderjylland — Hammelev, Øsby, Halk & Sønder Starup back to the 1661 Halk marriage of *frimand* **Simon Knudsen (Ytzen) of Langmose** (Frederik III 1663 privilege confirmation & 1675 Halk Kirke altar inscription) and via P. K. Hofmannsen’s *Slægten Ytzen* to 1400.
- **Maternal grandmother — Jensine Marie Jensen** *(Amber)*: West Jutland (Vandborg, Tørring, Fjaltring, Trans, Ulfborg, Sønder Nissum back to 1690 Pilgård & the Herping first-cousin pedigree collapse) & Jyndevad, Burkal (Tønder Amt) back to 1745.

## Two Sources, Kept Apart

- `data/family-data.js` is the original tree and is not edited.
- `data/our-research.js` is loaded after it and adds our own research: 10 people, exact dates where the tree had none or an approximate one, notes under **From Our Research**, and links under **Open the Records**. Where our records disagree with the original tree, the original value stays and the profile says **Differs**.
- `research/` holds the fact list with every source and open question, the family book photos and an early draft.

The two generations above Niels Hansen (Hans Thamesen and Ingeborg Jørgensdatter, Thomas Nielsen Hørlyk and Sara) come from printed local history books. They are graded `C` because the church registers behind them have not been read.

## Views & Controls

- **Fan (`4`):** 180° semicircular pedigree fan chart with generation depth selector (`5 / 7 / 10 / All 15`) and diagonal hatching (`///`) on monograph/open bridges.
- **Tree (`2`):** Botanical upward-growing ancestor tree with Male (`■`) / Female (`●`) shapes, GPS confidence line styles (`A` solid, `B` dashed, `C` dotted, `D` archival gap), and pedigree-collapse paths.
- **Family (`1`):** Concentric radial constellation across 15 generations (`1st`–`14th` ancestor rings), with an `Ancestors only` toggle to reveal both sisters’ husbands, children, aunts, uncles, and cousins.
- **Places (`3`):** Offline **Natural Earth 50m** Nordic vector map with zoom-aware parish clustering, multi-branch donut rings, and lineage migration arcs.
- **Timeline Playback (`Space`):** Scrub or animate from `1400` to `2026` with a live birth-year histogram.
- **Search (`/` or `⌘K`) & Profile Drawer:** Instant search by name, parish, year, occupation, or historical deed, plus clickable primary archival church-book scans in a full-screen lightbox.

## Run Locally

Zero build step and zero runtime external dependencies:

```bash
# Option 1: Open directly in your browser
open index.html

# Option 2: Serve locally
python3 -m http.server 8765
# Visit http://127.0.0.1:8765/
```

## Sources & Evidence Grading

Relationships are graded under the Genealogical Proof Standard (`A / B / C / D`) separating primary Danish parish registers & censuses (Arkivalieronline / Rigsarkivet & Link-Lives) from named regional monographs (*Slægten Ytzen*, *Niels Christensen Herping*, *Hammelev*, *Min Jyske Slægt*).
