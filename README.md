# Jytte & Lis - Family Tree (Primary to 1661 · Monograph to 1400)

[Open the family tree](https://hoerlyck-stamtrae.pages.dev/) · [Læs familiens historie](https://hoerlyck-stamtrae.pages.dev/#historie)

Interactive seven-view genealogy visualizer starting from the two sisters **Jytte Mathiesen (née Larsen)** and **Lis Hørlyk Petersen (née Larsen)**, tracing all four grandparent lineages across **15 generations (195 direct ancestors · 227 documented relatives · 48 plotted parishes · 67 archived primary parish & census scans)** across Denmark, Schleswig, and Sweden. All links before Simon Knudsen’s 1661 Halk marriage rest on named regional monographs (*Slægten Ytzen*, including its documented 1410-1520 gap `[D]`).

## Four Grandparent Branches

- **Paternal grandfather - Carl Gustav Larsen** *(Blue)*: Ladby, Kølstrup (Funen) back to 1746/1774 & Kräcklinge, Örebro län (Sweden).
- **Paternal grandmother - Anna Johanne Schjønnemann** *(Green)*: East Jutland - Dalby, Sønder Bjert, Hejls, Taps, Lejrskov, Jordrup, Læborg, Veerst & Andst back to 1718/1744.
- **Maternal grandfather - Laurids Hørlyk** *(Plum)*: Sønderjylland - Hammelev, Øsby, Halk & Sønder Starup back to the 1661 Halk marriage of *frimand* **Simon Knudsen (Ytzen) of Langmose** (Frederik III 1663 privilege confirmation & 1675 Halk Kirke altar inscription) and via P. K. Hofmannsen’s *Slægten Ytzen* to 1400.
- **Maternal grandmother - Jensine Marie Jensen** *(Amber)*: West Jutland (Vandborg, Tørring, Fjaltring, Trans, Ulfborg, Sønder Nissum back to 1690 Pilgård & the Herping first-cousin pedigree collapse) & Jyndevad, Burkal (Tønder Amt) back to 1745.

## Gemini × Claude Peer-Reviewed Consensus

Every disagreement between Gemini’s original tree and Claude’s 34-point archival audit (`research/changes-for-gemini.md`, `research/changes-for-gemini-2.md`, & `research/changes-for-gemini-3.md`) was re-tested directly against primary Danish church registers and censuses (Arkivalieronline / Rigsarkivet & Link-Lives). See **[CONSENSUS_AUDIT.md](CONSENSUS_AUDIT.md)** for the complete voting record and primary rulings.

- `data/family-data.js` holds the merged, primary-verified consensus tree (including the corrected 1808 Kølstrup Funen branch with Lars Povlsen’s 1895 death scan, Kolding church-book verifications for Aage 1917 / Laurits 1923 / Bent 1931, 1766-1816 Nis Nissen dates, 1911 Øse Guldberg census proof, 5-folio Sønder Starup proof for Dorothea Jørgensdatter & Lucia Maria Schøler’s 1714 baptism, 1901 Egtved proof for Johanne/Hanne Jensdatter, Claus Hansen Hartvig’s 1759/1829 verification, newly discovered mother Dorthe Sophie Christensdatter, Simon Herping’s 2nd wife Anna Catharina Poulsdatter, full Point 15 GPS grade/citation audit, and Erik Petersen kept unresearched per Rule 5).
- `data/our-research.js` overlays printed local-history Hørlyk generations (`Hans Thamesen` → `Thomas Nielsen Hørlyk`, graded `C` pending direct folio inspection), 7 additional siblings (including `Mariane Jensen`, 1886, Lemvig), **Consensus & Research Notes**, and **90+ clickable `Open the Records` archive links**.
- `research/` holds Claude’s archival fact sheet, Claude’s three review notes (`changes-for-gemini.md`, `changes-for-gemini-2.md`, & `changes-for-gemini-3.md`), the family book photos, and the early draft.

## Views & Controls

- **Fan (`4`):** 180° semicircular pedigree fan chart with **Compact (leaf-weighted)** & **Strict pedigree** spacing modes, double-click / drawer **Center fan here** drill-down with breadcrumb trail, generation depth selector (`5 / 7 / 10 / All 15`), curved vector selection/focus highlights, and diagonal hatching (`///`) on monograph/open bridges.
- **Tree (`2`):** Botanical upward-growing ancestor tree with Male (`■`) / Female (`●`) shapes, GPS confidence line styles (`A` solid, `B` dashed, `C` dotted, `D` archival gap), and pedigree-collapse paths.
- **Family (`1`):** Concentric radial constellation across 15 generations (`1st`-`14th` ancestor rings), with an `Ancestors only` toggle to reveal both sisters’ husbands, children, aunts, uncles, and cousins.
- **Places (`3`):** Offline **Natural Earth 50m** Nordic vector map with zoom-aware parish clustering, multi-branch donut rings, and lineage migration arcs.
- **Artifacts (`5`):** Warm archival light-table **Gallery** and sortable **Index** of all 133 records (67 primary parish & census scans plus 66 family-book and local-archive portraits, street views, aerials, ancestral farms, and churches), opening in a full-screen **dark document inspector** with pan/zoom, passage & landmark callouts, handwritten word tracing, parsed transcriptions/translations, and direct archive links.
- **Timeline (`6`):** Scrollable editorial chronology with **Stories** (45 curated milestones with scan & photo thumbnails and monogrammed ancestor chips) and **All events** (complete chronological ledger from `1400` to `2024`), plus a floating century jump rail.
- **Historie (`7`):** The written family story in Danish, in eleven chapters with the family book photos and cropped parish records. Text in `data/story-da.js`, images in `story/`. Each chapter ends with how certain it is and its sources. Link straight to a chapter with `#historie/kiosken`.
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

## Publish to Cloudflare Pages

The public site uses Cloudflare Pages Direct Upload. Pushing to GitHub alone leaves the live site unchanged. To publish the committed version of `main`, run these commands from the repository root with Git, Node.js and the project owner's Cloudflare login.

```bash
npx wrangler@4 whoami
# If needed, sign in with npx wrangler@4 login
```

Check that the account owns the `hoerlyck-stamtrae` project. The following command exports only website assets to a fresh directory, excluding research drafts, Git metadata and untracked files.

```bash
(
  set -e
  release=$(mktemp -d)
  commit=$(git rev-parse main)
  git archive -o "$release/site.tar" "$commit" -- index.html styles.css story.css archive.css js data story scans
  mkdir "$release/site"
  tar -xf "$release/site.tar" -C "$release/site"
  npx wrangler@4 pages deploy "$release/site" --project-name hoerlyck-stamtrae --branch main --commit-hash "$commit"
)
```

After deployment, open [the kiosk chapter](https://hoerlyck-stamtrae.pages.dev/#historie/kiosken) and select a directory excerpt to check that the full scan loads.

## Sources & Evidence Grading

Relationships are graded under the Genealogical Proof Standard (`A / B / C / D`) separating primary Danish parish registers & censuses (Arkivalieronline / Rigsarkivet & Link-Lives) from named regional monographs (*Slægten Ytzen*, *Niels Christensen Herping*, *Hammelev*, *Min Jyske Slægt*).
