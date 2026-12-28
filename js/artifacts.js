/**
 * Archival Artifacts View (Gallery Light-Table + Index Catalog + Dark Museum Inspector)
 * Inspired by archival light-table gallery & dark zoomable document inspector with callouts.
 */
window.ARTIFACTS_VIEW = (() => {
  let root = null;
  let dialog = null;
  let app = null;
  let catalog = [];
  let byId = new Map();
  let mode = 'gallery'; // 'gallery' | 'index'
  let kindFilter = 'all'; // 'all' | 'parish' | 'census' | 'photo'
  let branchFilter = null;
  let query = '';
  let sortCol = 'year';
  let sortDir = 1;
  let galleryScale = 100; // 70..140

  // Inspector state
  let filteredList = [];
  let activeArtifact = null;
  let activeIndex = -1;
  let inspectorOpen = true;
  let showHighlights = true;
  let showWordTrace = true;
  let showParsedText = false;
  let activeHighlightIdx = -1;
  let hoveredWordIdx = -1;
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let dragging = false;
  let dragStart = { x: 0, y: 0, px: 0, py: 0 };

  const escapeHtml = (str) => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  function getFiltered() {
    const q = query.trim().toLowerCase();
    const list = catalog.filter(a => {
      if (kindFilter !== 'all' && a.kind !== kindFilter) return false;
      if (branchFilter && a.branch !== branchFilter) return false;
      if (!q) return true;
      const peopleNames = a.peopleIds.map(id => byId.get(id)?.name || '').join(' ');
      const hay = `${a.title} ${a.dateDisplay} ${a.parish} ${a.kindLabel} ${a.summary} ${peopleNames}`.toLowerCase();
      return hay.includes(q);
    });
    if (mode === 'index') {
      list.sort((a, b) => {
        if (sortCol === 'year') {
          if ((a.year == null) !== (b.year == null)) return a.year == null ? 1 : -1;
          return (a.year - b.year) * sortDir || a.title.localeCompare(b.title, 'da-DK');
        }
        if (sortCol === 'parish') return a.parish.localeCompare(b.parish, 'da-DK') * sortDir || (a.year - b.year);
        if (sortCol === 'kind') return a.kindLabel.localeCompare(b.kindLabel, 'da-DK') * sortDir || (a.year - b.year);
        return a.title.localeCompare(b.title, 'da-DK') * sortDir;
      });
    }
    filteredList = list;
    return list;
  }

  // Curated gallery importance tiers for varied mosaic sizing with minimal gaps
  const TILE_SIZE_MAP = {
    // Large 2x2 centerpiece artifacts
    photo_kiosk: 'lg',
    photo_sct_joergens_gade_1970s: 'lg',
    photo_barber: 'lg',
    photo_woman: 'lg',
    photo_sisters: 'lg',
    archive_halk_langmose: 'lg',
    archive_kolding_aagade_1914: 'lg',
    archive_gesten_soes_aerial_1960: 'lg',
    archive_vandborg_guldbjerg: 'lg',
    archive_kolding_fotex_1977: 'lg',

    // Wide 2x1 panoramic photos, key censuses, and cropped church-book lines
    halk_1660_p7: 'wide',
    dalby_1762F_p45: 'wide',
    vandborg_1856_christen: 'wide',
    aastrup_1871V_p151: 'wide',
    sn_1914F_p132: 'wide',
    sn_1914F_girls_p187: 'wide',
    ft1921_aagade3: 'wide',
    ft1940_borgergade_p78: 'wide',
    ft1940_aagade_p6: 'wide',
    photo_gathering: 'wide',
    photo_table: 'wide',
    photo_portrait: 'wide',
    archive_kolding_maelkemand_1968: 'wide',
    archive_gesten_soes_1952: 'wide',
    archive_kolding_barbersalon_1935: 'wide',
    archive_kolding_aagade_3: 'wide',
    archive_halk_kirke_interior: 'wide',
    archive_horlyk_domaenegaard_1899: 'wide',
    archive_kolding_borgergade_1940: 'wide',
    archive_jernhyt_1900: 'wide',

    // Tall 1x2 portraits and vertical key folios
    archive_erna_horlyk_1944: 'tall',
    archive_elna_horlyk_1943: 'tall',
    archive_horlyck_1941_man: 'tall',
    archive_horlyck_1941_fru: 'tall',
    archive_anna_horlyk_1943: 'tall',
    archive_gesten_otto_soes_1965: 'tall',
    archive_kolding_langelinie_1937: 'tall',
    archive_bramdrup_kirke_1914: 'tall',
    archive_hammelev_kirke: 'tall',
    archive_kolstrup_kirke: 'tall',
    archive_egtved_kirke: 'tall',
    hammelev_1816D_cathrine: 'tall',
    hammelev_1816D_nis: 'tall',
    taps_1829D_catharina: 'tall',
    kk_1940F_girls_p43: 'tall'
  };

  function tileSizeClass(a) {
    const tier = TILE_SIZE_MAP[a.id];
    return tier ? ` is-${tier}` : '';
  }

  function branchColor(branchId) {
    return (app.data.branches[branchId] || app.data.branches.root).color;
  }

  // Mini Vifte (pedigree fan) showing where the artifact's people sit in Jytte & Lis's tree
  let miniFanSlotsCache = null;
  function getMiniFanLayout() {
    if (miniFanSlotsCache) return miniFanSlotsCache;
    const rootPerson = byId.get(app.data.rootId);
    if (!rootPerson) return null;

    const maxDepth = 10;
    const weightMemo = new Map();
    function weightOf(pid, ring) {
      const key = `${pid}:${ring}`;
      if (weightMemo.has(key)) return weightMemo.get(key);
      const p = byId.get(pid);
      if (!p) return 0;
      if (ring >= maxDepth) {
        weightMemo.set(key, 1);
        return 1;
      }
      const fW = p.fatherId && byId.has(p.fatherId) ? weightOf(p.fatherId, ring + 1) : 0;
      const mW = p.motherId && byId.has(p.motherId) ? weightOf(p.motherId, ring + 1) : 0;
      const res = Math.max(1, fW + mW);
      weightMemo.set(key, res);
      return res;
    }

    const slots = [];
    let maxRingSeen = 1;
    function visit(pid, ring, a0, a1, fallbackBranch) {
      const p = byId.get(pid);
      if (!p || ring > maxDepth) return;
      if (ring > maxRingSeen) maxRingSeen = ring;
      const br = p.branch === 'root' ? fallbackBranch : p.branch;
      slots.push({ person: p, ring, a0, a1, branch: br });
      if (ring < maxDepth) {
        const fW = p.fatherId && byId.has(p.fatherId) ? weightOf(p.fatherId, ring + 1) : 0;
        const mW = p.motherId && byId.has(p.motherId) ? weightOf(p.motherId, ring + 1) : 0;
        if (fW > 0 && mW > 0) {
          const split = a0 + ((a1 - a0) * fW) / (fW + mW);
          visit(p.fatherId, ring + 1, a0, split, br);
          visit(p.motherId, ring + 1, split, a1, br);
        } else if (fW > 0) {
          visit(p.fatherId, ring + 1, a0, a1, br);
        } else if (mW > 0) {
          visit(p.motherId, ring + 1, a0, a1, br);
        }
      }
    }

    const fW = rootPerson.fatherId && byId.has(rootPerson.fatherId) ? weightOf(rootPerson.fatherId, 1) : 0;
    const mW = rootPerson.motherId && byId.has(rootPerson.motherId) ? weightOf(rootPerson.motherId, 1) : 0;
    if (fW > 0 && mW > 0) {
      const split = Math.PI + (Math.PI * fW) / (fW + mW);
      visit(rootPerson.fatherId, 1, Math.PI, split, 'larsen');
      visit(rootPerson.motherId, 1, split, Math.PI * 2, 'horlyk');
    }

    miniFanSlotsCache = { rootPerson, slots, maxRingSeen };
    return miniFanSlotsCache;
  }

  function renderMiniFanHtml(people) {
    const layout = getMiniFanLayout();
    if (!layout || !people.length) return '';

    const { rootPerson, slots, maxRingSeen } = layout;
    const slotIds = new Set(slots.map(s => s.person.id));
    slotIds.add(rootPerson.id);

    const directHits = new Set();
    const softHits = new Set();
    for (const p of people) {
      if (slotIds.has(p.id)) {
        directHits.add(p.id);
      } else {
        // Collateral relative (e.g. sibling/aunt): highlight their parents in the fan
        if (p.fatherId && slotIds.has(p.fatherId)) softHits.add(p.fatherId);
        if (p.motherId && slotIds.has(p.motherId)) softHits.add(p.motherId);
      }
    }

    const allHits = new Set([...directHits, ...softHits]);
    if (!allHits.size) return '';

    // Build parent -> child map to trace lineage back to root
    const childrenOf = new Map();
    for (const s of slots) {
      const p = s.person;
      for (const pid of [p.fatherId, p.motherId]) {
        if (!pid) continue;
        if (!childrenOf.has(pid)) childrenOf.set(pid, []);
        childrenOf.get(pid).push(p.id);
      }
    }
    for (const pid of [rootPerson.fatherId, rootPerson.motherId]) {
      if (!pid) continue;
      if (!childrenOf.has(pid)) childrenOf.set(pid, []);
      childrenOf.get(pid).push(rootPerson.id);
    }

    const pathNodes = new Set();
    const queue = [...allHits];
    while (queue.length) {
      const cur = queue.pop();
      for (const ch of (childrenOf.get(cur) || [])) {
        if (!pathNodes.has(ch)) {
          pathNodes.add(ch);
          queue.push(ch);
        }
      }
    }

    // Determine which branches and rings are relevant so we isolate only this family
    const hitBranches = new Set();
    let maxHitRing = 0;
    for (const s of slots) {
      if (allHits.has(s.person.id)) {
        if (s.ring > maxHitRing) maxHitRing = s.ring;
        if (s.person.branch && s.person.branch !== 'root') hitBranches.add(s.person.branch);
        else if (s.branch && s.branch !== 'root') hitBranches.add(s.branch);
      }
    }
    // If only root or gen-2 (Poul/Karen), keep a clean 3-ring family view; otherwise cap at maxHitRing + 1
    const ringCap = Math.min(maxRingSeen, Math.max(3, maxHitRing + 1));

    // Also include immediate parents of hit people (1 ring beyond hit) for context
    const hitParents = new Set();
    for (const pid of allHits) {
      const p = byId.get(pid);
      if (!p) continue;
      if (p.fatherId) hitParents.add(p.fatherId);
      if (p.motherId) hitParents.add(p.motherId);
    }

    // Filter slots to only the relevant family slice
    const isolatedSlots = slots.filter(s => {
      if (s.ring > ringCap) return false;
      const id = s.person.id;
      if (allHits.has(id) || pathNodes.has(id) || hitParents.has(id)) return true;
      // Keep immediate family context in the same branch(es)
      if (hitBranches.size > 0 && hitBranches.has(s.branch)) {
        // For deeper ancestors, keep ring <= maxHitRing within that branch
        return s.ring <= Math.max(2, maxHitRing);
      }
      // If root-only (e.g. Jytte & Lis), show the inner 2 rings (parents & grandparents)
      if (hitBranches.size === 0) return s.ring <= 2;
      return false;
    });

    // Build radii dynamically for just ringCap rings so wedges are generous and legible
    const cx = 200;
    const cy = 200;
    const innerR = ringCap <= 4 ? 32 : 24;
    const outerR = 176;
    const ringBounds = [innerR];
    for (let i = 1; i <= ringCap; i++) {
      const t = Math.pow(i / ringCap, 0.9);
      ringBounds.push(innerR + (outerR - innerR) * t);
    }

    const polar = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    const sectorPath = (r0, r1, a0, a1) => {
      const [x0, y0] = polar(r0, a0);
      const [x1, y1] = polar(r1, a0);
      const [x2, y2] = polar(r1, a1);
      const [x3, y3] = polar(r0, a1);
      const large = (a1 - a0) > Math.PI ? 1 : 0;
      return `M${x0.toFixed(1)},${y0.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} A${r1.toFixed(1)},${r1.toFixed(1)} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${r0.toFixed(1)},${r0.toFixed(1)} 0 ${large} 0 ${x0.toFixed(1)},${y0.toFixed(1)} Z`;
    };

    // Track tight bounding box of the isolated family so the viewBox zooms directly in
    let minX = cx - innerR;
    let maxX = cx + innerR;
    let minY = cy - innerR;
    let maxY = cy;
    const expandBox = (x, y) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };

    const baseWedgeParts = [];
    const hitWedgeParts = [];
    const labelParts = [];

    for (const s of isolatedSlots) {
      const p = s.person;
      const r0 = ringBounds[s.ring - 1];
      const r1 = ringBounds[s.ring];
      const d = sectorPath(r0, r1, s.a0, s.a1);

      // Sample arc endpoints + midpoint + top crest if crossed
      for (const r of [r0, r1]) {
        const samples = [s.a0, (s.a0 + s.a1) / 2, s.a1];
        if (s.a0 < Math.PI * 1.5 && s.a1 > Math.PI * 1.5) samples.push(Math.PI * 1.5);
        for (const a of samples) {
          const [px, py] = polar(r, a);
          expandBox(px, py);
        }
      }

      const isHit = directHits.has(p.id);
      const isSoft = !isHit && softHits.has(p.id);
      const isPath = !isHit && !isSoft && pathNodes.has(p.id);
      const col = branchColor(s.branch);

      let fill = col;
      let fillOpacity = '0.16';
      let stroke = '#1c1d20';
      let strokeW = '1';
      let cls = 'mini-fan-wedge';

      if (isHit) {
        fillOpacity = '1';
        stroke = '#ffffff';
        strokeW = '1.5';
        cls += ' is-hit';
      } else if (isSoft) {
        fillOpacity = '0.75';
        stroke = 'rgba(255,255,255,0.85)';
        strokeW = '1.25';
        cls += ' is-hit';
      } else if (isPath) {
        fillOpacity = '0.38';
      }

      const pathMarkup = `<path class="${cls}" d="${d}" fill="${fill}" fill-opacity="${fillOpacity}" stroke="${stroke}" stroke-width="${strokeW}" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-insp-person="${escapeHtml(p.id)}" role="button" tabindex="0" aria-label="${escapeHtml(p.name)} (${p.gen}. generation)"><title>${escapeHtml(p.name)} (${p.gen}. generation)</title></path>`;
      if (isHit || isSoft) hitWedgeParts.push(pathMarkup);
      else baseWedgeParts.push(pathMarkup);

      // Add a crisp short label on highlighted wedges when big enough to read cleanly
      if (isHit || isSoft) {
        const midA = (s.a0 + s.a1) / 2;
        const midR = (r0 + r1) / 2;
        const arcLen = midR * (s.a1 - s.a0);
        const radThick = r1 - r0;
        if (arcLen >= 26 && radThick >= 16) {
          const [lx, ly] = polar(midR, midA);
          const first = (p.shortName || p.name).split(' ')[0];
          const label = first.length > 9 ? first.slice(0, 8) + '…' : first;
          const deg = (midA * 180) / Math.PI + 90;
          labelParts.push(`<text class="mini-fan-label" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="central" transform="rotate(${deg.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})">${escapeHtml(label)}</text>`);
        }
      }
    }

    const rootHit = directHits.has(rootPerson.id);
    const rootPath = !rootHit && pathNodes.has(rootPerson.id);
    const hubD = `M${(cx - innerR).toFixed(1)},${cy.toFixed(1)} A${innerR},${innerR} 0 0 1 ${(cx + innerR).toFixed(1)},${cy.toFixed(1)} Z`;
    const hubFill = rootHit ? '#f6f5f0' : rootPath ? 'rgba(246,245,240,0.34)' : 'rgba(255,255,255,0.14)';
    const hubStroke = rootHit ? '#ffffff' : '#1c1d20';
    const hubMarkup = `<path class="mini-fan-wedge${rootHit ? ' is-hit' : ''}" d="${hubD}" fill="${hubFill}" stroke="${hubStroke}" stroke-width="${rootHit ? '1.5' : '1'}" stroke-linejoin="round" vector-effect="non-scaling-stroke" data-insp-person="${escapeHtml(rootPerson.id)}" role="button" tabindex="0" aria-label="${escapeHtml(rootPerson.name)}"><title>${escapeHtml(rootPerson.name)}</title></path>`;

    const pad = 12;
    const vbX = (minX - pad).toFixed(1);
    const vbY = (minY - pad).toFixed(1);
    const vbW = Math.max(90, (maxX - minX) + pad * 2).toFixed(1);
    const vbH = Math.max(60, (maxY - minY) + pad * 2).toFixed(1);

    // Friendly family label for the isolated slice
    const branchLabel = hitBranches.size === 1
      ? (app.data.branches[[...hitBranches][0]]?.short || 'Viften')
      : 'Nærmeste familie';

    return `
      <div class="inspector-section inspector-minifan-section">
        <div class="inspector-minifan-head">
          <span class="inspector-section-label">Placering i viften</span>
          <span class="inspector-minifan-scope">${escapeHtml(branchLabel)}</span>
        </div>
        <div class="inspector-minifan-card">
          <svg class="inspector-minifan-svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" role="img" aria-label="Udsnit af viften for ${escapeHtml(branchLabel)}">
            ${baseWedgeParts.join('')}
            ${rootHit ? '' : hubMarkup}
            ${hitWedgeParts.join('')}
            ${rootHit ? hubMarkup : ''}
            ${labelParts.join('')}
          </svg>
        </div>
      </div>
    `;
  }

  function renderMain() {
    if (!root) return;
    const items = getFiltered();
    const kinds = [
      { id: 'all', label: 'Alle' },
      { id: 'parish', label: 'Kirkebøger' },
      { id: 'census', label: 'Folketællinger' },
      { id: 'photo', label: 'Billeder' }
    ];

    const branches = ['larsen', 'schjonnemann', 'horlyk', 'jensen'];

    const colMin = Math.round(168 * (galleryScale / 100));
    const rowHeight = Math.round(204 * (galleryScale / 100));

    root.innerHTML = `
      <div class="archive-shell">
        <div class="archive-toolbar">
          <div class="archive-filter-row" role="group" aria-label="Filtrér efter kildetype">
            ${kinds.map(k => `
              <button type="button" class="archive-chip${kindFilter === k.id ? ' is-active' : ''}" data-kind="${k.id}" aria-pressed="${kindFilter === k.id}">${escapeHtml(k.label)}</button>
            `).join('')}
          </div>
          <div class="archive-toolbar-right">
            <div class="archive-branch-row" role="group" aria-label="Filtrér arkivet efter slægtsgren">
              ${branches.map(b => {
                const info = app.data.branches[b];
                const active = branchFilter === b;
                return `
                  <button type="button" class="branch-pill${active ? ' is-selected' : branchFilter ? ' is-unselected' : ''}" data-art-branch="${b}" aria-pressed="${active}">
                    <span class="branch-dot" style="background:${info.color}"></span>
                    <span>${escapeHtml(info.short || info.label)}</span>
                  </button>
                `;
              }).join('')}
            </div>
            <label class="archive-search-wrap">
              <span class="sr-only">Søg i arkivet</span>
              <input type="search" id="artifactFilterInput" class="archive-search-input" placeholder="Søg i arkivet…" value="${escapeHtml(query)}" autocomplete="off" />
            </label>
          </div>
        </div>

        ${items.length === 0 ? `
          <div class="archive-empty">Ingen kilder passer til de valgte filtre.</div>
        ` : mode === 'gallery' ? `
          <div class="artifact-gallery" style="--tile-min:${colMin}px;--tile-row:${rowHeight}px">
            ${items.map(a => `
              <button type="button" class="artifact-tile${tileSizeClass(a)}" data-artifact-id="${escapeHtml(a.id)}" aria-label="${escapeHtml(a.title)}, ${escapeHtml(a.dateDisplay)}, ${escapeHtml(a.parish)}">
                <span class="artifact-paper">
                  <img src="${escapeHtml(a.thumb)}" alt="${escapeHtml(a.title)}" loading="lazy" />
                </span>
                <span class="artifact-tile-caption">
                  <span class="artifact-tile-year">${escapeHtml(a.dateDisplay)}</span>
                  <span class="artifact-tile-title">${escapeHtml(a.title)}</span>
                </span>
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="artifact-index-wrap">
            <table class="artifact-index-table">
              <thead>
                <tr>
                  <th scope="col" class="col-thumb"><span class="sr-only">Forhåndsvisning</span></th>
                  <th scope="col"><button type="button" class="index-sort-btn${sortCol === 'year' ? ' is-sorted' : ''}" data-sort="year">År ${sortCol === 'year' ? (sortDir > 0 ? '↑' : '↓') : ''}</button></th>
                  <th scope="col"><button type="button" class="index-sort-btn${sortCol === 'title' ? ' is-sorted' : ''}" data-sort="title">Dokument ${sortCol === 'title' ? (sortDir > 0 ? '↑' : '↓') : ''}</button></th>
                  <th scope="col"><button type="button" class="index-sort-btn${sortCol === 'parish' ? ' is-sorted' : ''}" data-sort="parish">Sted ${sortCol === 'parish' ? (sortDir > 0 ? '↑' : '↓') : ''}</button></th>
                  <th scope="col"><button type="button" class="index-sort-btn${sortCol === 'kind' ? ' is-sorted' : ''}" data-sort="kind">Type ${sortCol === 'kind' ? (sortDir > 0 ? '↑' : '↓') : ''}</button></th>
                  <th scope="col">Personer</th>
                </tr>
              </thead>
              <tbody>
                ${items.map(a => {
                  const people = a.peopleIds.map(id => byId.get(id)).filter(Boolean);
                  return `
                    <tr class="artifact-index-row" data-artifact-id="${escapeHtml(a.id)}" tabindex="0" role="button" aria-label="Åbn ${escapeHtml(a.title)} (${escapeHtml(a.dateDisplay)})">
                      <td class="col-thumb"><img class="index-thumb" src="${escapeHtml(a.thumb)}" alt="" loading="lazy" /></td>
                      <td class="col-year">${escapeHtml(a.dateDisplay)}</td>
                      <td class="col-title">
                        <div class="index-doc-title">${escapeHtml(a.title)} ${a.grade !== 'A' ? `<span class="gps-badge gps-${a.grade}">${a.grade}</span>` : ''}</div>
                        <div class="index-doc-sub">${escapeHtml(a.summary)}</div>
                      </td>
                      <td class="col-parish">${escapeHtml(a.parish)}</td>
                      <td class="col-kind">${escapeHtml(a.kindLabel)}</td>
                      <td class="col-people">
                        ${people.slice(0, 3).map(p => `<span class="index-person-pill"><span class="branch-dot" style="background:${branchColor(p.branch)}"></span>${escapeHtml(p.shortName)}${a.identification === 'proposed' ? ' (?)' : ''}</span>`).join('')}
                        ${people.length > 3 ? `<span class="index-more">+${people.length - 3}</span>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>

      ${mode === 'gallery' ? `
        <div class="archive-zoom-pill" role="group" aria-label="Størrelse på miniaturebilleder">
          <button type="button" class="archive-zoom-btn" id="artZoomOut" aria-label="Mindre miniaturebilleder">−</button>
          <span class="archive-zoom-readout">${galleryScale}%</span>
          <button type="button" class="archive-zoom-btn" id="artZoomIn" aria-label="Større miniaturebilleder">+</button>
        </div>
      ` : ''}
    `;

    // Wire interactions
    root.querySelectorAll('[data-kind]').forEach(btn => {
      btn.addEventListener('click', () => {
        kindFilter = btn.dataset.kind;
        renderMain();
      });
    });

    root.querySelectorAll('[data-art-branch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = btn.dataset.artBranch;
        branchFilter = branchFilter === b ? null : b;
        renderMain();
      });
    });

    const input = root.querySelector('#artifactFilterInput');
    if (input) {
      input.addEventListener('input', () => {
        const pos = input.selectionStart;
        query = input.value;
        renderMain();
        const nextInput = root.querySelector('#artifactFilterInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelectorAll('[data-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        const col = btn.dataset.sort;
        if (sortCol === col) sortDir *= -1;
        else { sortCol = col; sortDir = 1; }
        renderMain();
      });
    });

    root.querySelectorAll('[data-artifact-id]').forEach(el => {
      const open = () => openById(el.dataset.artifactId);
      el.addEventListener('click', open);
      if (el.tagName === 'TR') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      }
    });

    const zOut = root.querySelector('#artZoomOut');
    const zIn = root.querySelector('#artZoomIn');
    if (zOut) zOut.addEventListener('click', () => { galleryScale = Math.max(70, galleryScale - 15); renderMain(); });
    if (zIn) zIn.addEventListener('click', () => { galleryScale = Math.min(145, galleryScale + 15); renderMain(); });
  }

  // =========================================================================
  // DARK MUSEUM ARTIFACT INSPECTOR (<dialog id="artifactDialog">)
  // =========================================================================
  function ensureDialog() {
    if (dialog) return dialog;
    dialog = document.getElementById('artifactDialog');
    if (!dialog) return null;

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); stepArtifact(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepArtifact(-1); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); setInspectorZoom(zoom * 1.25); }
      else if (e.key === '-') { e.preventDefault(); setInspectorZoom(zoom / 1.25); }
      else if (e.key === '0') { e.preventDefault(); resetInspectorZoom(); }
      else if (e.key.toLowerCase() === 'i' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        inspectorOpen = !inspectorOpen;
        renderInspector();
      } else if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        showHighlights = !showHighlights;
        if (!showHighlights) resetInspectorZoom();
        renderInspector();
      } else if (e.key.toLowerCase() === 't' && !e.metaKey && !e.ctrlKey && activeArtifact?.kind !== 'photo') {
        e.preventDefault();
        showWordTrace = !showWordTrace;
        if (showWordTrace && !showHighlights) showHighlights = true;
        renderInspector();
      }
    });

    return dialog;
  }

  function applyStageTransform() {
    const wrap = dialog?.querySelector('#inspectorMediaWrap');
    const readout = dialog?.querySelector('#inspectorZoomReadout');
    if (wrap) {
      wrap.style.setProperty('--insp-zoom', zoom.toFixed(3));
      wrap.style.transform = `translate(${panX.toFixed(1)}px, ${panY.toFixed(1)}px) scale(${zoom.toFixed(3)})`;
    }
    if (readout) {
      readout.textContent = `${Math.round(zoom * 100)}%`;
    }
  }

  function resetInspectorZoom() {
    zoom = 1;
    panX = 0;
    panY = 0;
    activeHighlightIdx = -1;
    hoveredWordIdx = -1;
    updateHighlightUI();
    applyStageTransform();
    renderAllWordTraces();
  }

  function setInspectorZoom(nextZoom) {
    zoom = Math.max(0.6, Math.min(8, nextZoom));
    if (zoom <= 1.02) { panX = 0; panY = 0; }
    applyStageTransform();
  }

  // =========================================================================
  // REAL-TIME INK STROKE & WORD TRACER (Adaptive local threshold on scan pixels)
  // =========================================================================
  function clearWordTrace() {
    const host = dialog?.querySelector('#inspectorTraceHost');
    if (host) host.innerHTML = '';
    const bar = dialog?.querySelector('#inspectorTraceBar');
    if (bar) {
      bar.innerHTML = '';
      bar.hidden = true;
    }
  }

  function extractTokens(text) {
    if (!text) return [];
    return String(text)
      .replace(/\|\|/g, ' ')
      .replace(/\|/g, ' ')
      .split(/\s+/)
      .map(t => t.trim())
      .filter(Boolean);
  }

  function syncTracedWordHover(idx) {
    hoveredWordIdx = idx;
    if (!dialog) return;
    dialog.querySelectorAll('.trace-word-box').forEach(el => {
      el.classList.toggle('is-active', Number(el.dataset.wordIdx) === idx);
    });
    dialog.querySelectorAll('.trace-token').forEach(el => {
      el.classList.toggle('is-active', Number(el.dataset.wordIdx) === idx);
    });
  }

  function buildTraceOverlayForBox(imgEl, h, interactive, tokens) {
    const natW = imgEl.naturalWidth;
    const natH = imgEl.naturalHeight;
    const sx = Math.max(0, Math.round((h.x / 100) * natW));
    const sy = Math.max(0, Math.round((h.y / 100) * natH));
    const sw = Math.max(8, Math.min(natW - sx, Math.round((h.w / 100) * natW)));
    const sh = Math.max(8, Math.min(natH - sy, Math.round((h.h / 100) * natH)));

    // Upsample small crops (e.g., 1661 Halk) up to 2x with bicubic smoothing so contours are silky, never blocky
    const targetScale = interactive
      ? (Math.max(sw, sh) < 620 ? Math.min(2.0, 960 / Math.max(sw, sh)) : Math.min(1.0, 1080 / Math.max(sw, sh)))
      : Math.min(1.0, 640 / Math.max(sw, sh));
    const cw = Math.max(24, Math.round(sw * targetScale));
    const ch = Math.max(24, Math.round(sh * targetScale));

    const off = document.createElement('canvas');
    off.width = cw;
    off.height = ch;
    const octx = off.getContext('2d', { willReadFrequently: true });
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    let imgData;
    try {
      octx.drawImage(imgEl, sx, sy, sw, sh, 0, 0, cw, ch);
      imgData = octx.getImageData(0, 0, cw, ch);
    } catch {
      return null;
    }

    const d = imgData.data;
    const n = cw * ch;
    const lum = new Uint8Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      lum[i] = (d[p] * 77 + d[p + 1] * 150 + d[p + 2] * 29) >> 8;
    }

    // Integral image for O(1) local mean background illumination
    const stride = cw + 1;
    const sat = new Int32Array(stride * (ch + 1));
    for (let y = 0; y < ch; y++) {
      let rowSum = 0;
      const yOff = y * cw;
      const sRow = (y + 1) * stride;
      const pRow = y * stride;
      for (let x = 0; x < cw; x++) {
        rowSum += lum[yOff + x];
        sat[sRow + x + 1] = sat[pRow + x + 1] + rowSum;
      }
    }

    const rad = Math.max(12, Math.min(30, Math.round(Math.min(cw, ch) * 0.08)));
    const diff = new Float32Array(n);
    let posSum = 0, posCount = 0;
    for (let y = 0; y < ch; y++) {
      const y0 = Math.max(0, y - rad);
      const y1 = Math.min(ch, y + rad + 1);
      const yOff = y * cw;
      for (let x = 0; x < cw; x++) {
        const x0 = Math.max(0, x - rad);
        const x1 = Math.min(cw, x + rad + 1);
        const area = (x1 - x0) * (y1 - y0);
        const sum = sat[y1 * stride + x1] - sat[y0 * stride + x1] - sat[y1 * stride + x0] + sat[y0 * stride + x0];
        const v = (sum / area) - lum[yOff + x];
        diff[yOff + x] = v;
        if (v > 6) { posSum += v; posCount++; }
      }
    }

    // Smooth continuous ink strength (0..1) so faint cursive hairlines trace continuously without dot breakups
    const meanDark = posCount > 0 ? posSum / posCount : 18;
    const threshLow = Math.max(9, Math.min(20, meanDark * 0.62));
    const threshHigh = Math.max(threshLow + 10, Math.min(44, meanDark * 1.38));
    const invRange = 1 / (threshHigh - threshLow);

    const strength = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      if (lum[i] >= 224) continue;
      const v = (diff[i] - threshLow) * invRange;
      if (v > 0) strength[i] = v > 1 ? 1 : v;
    }

    // Suppress printed vertical column dividers & horizontal rules (column/row coverage check handles slight ink gaps)
    for (let x = 0; x < cw; x++) {
      let colInk = 0;
      for (let y = 0; y < ch; y++) {
        if (strength[y * cw + x] > 0.25) colInk++;
      }
      if (colInk / ch > 0.56) {
        const xMin = Math.max(0, x - 2), xMax = Math.min(cw - 1, x + 2);
        for (let y = 0; y < ch; y++) {
          const yOff = y * cw;
          for (let xx = xMin; xx <= xMax; xx++) strength[yOff + xx] = 0;
        }
      }
    }
    for (let y = 0; y < ch; y++) {
      let rowInk = 0;
      const yOff = y * cw;
      for (let x = 0; x < cw; x++) {
        if (strength[yOff + x] > 0.25) rowInk++;
      }
      if (rowInk / cw > 0.58) {
        const yMin = Math.max(0, y - 2), yMax = Math.min(ch - 1, y + 2);
        for (let yy = yMin; yy <= yMax; yy++) {
          const offY = yy * cw;
          for (let x = 0; x < cw; x++) strength[offY + x] = 0;
        }
      }
    }

    // Ignore 3px crop edge frame artifacts
    const pad = 3;
    for (let y = 0; y < ch; y++) {
      const yOff = y * cw;
      for (let x = 0; x < cw; x++) {
        if (x < pad || x >= cw - pad || y < pad || y >= ch - pad) strength[yOff + x] = 0;
      }
    }

    // Fast separable soft dilation (radius 2) for silky anti-aliased golden contour around strokes
    const blurH = new Float32Array(n);
    for (let y = 0; y < ch; y++) {
      const yOff = y * cw;
      for (let x = 2; x < cw - 2; x++) {
        const i = yOff + x;
        const m = Math.max(
          strength[i],
          strength[i - 1] * 0.92, strength[i + 1] * 0.92,
          strength[i - 2] * 0.55, strength[i + 2] * 0.55
        );
        blurH[i] = m;
      }
    }
    const dilated = new Float32Array(n);
    for (let y = 2; y < ch - 2; y++) {
      const yOff = y * cw;
      for (let x = 2; x < cw - 2; x++) {
        const i = yOff + x;
        const m = Math.max(
          blurH[i],
          blurH[i - cw] * 0.92, blurH[i + cw] * 0.92,
          blurH[i - 2 * cw] * 0.55, blurH[i + 2 * cw] * 0.55
        );
        dilated[i] = m;
      }
    }

    // Composite silky warm-gold halo strictly around ink + subtle crisp walnut ink deepening inside
    const traceCanvas = document.createElement('canvas');
    traceCanvas.width = cw;
    traceCanvas.height = ch;
    traceCanvas.className = 'inspector-trace-canvas';
    const tctx = traceCanvas.getContext('2d');
    const out = tctx.createImageData(cw, ch);
    const od = out.data;
    const haloScale = interactive ? 195 : 155;

    for (let i = 0; i < n; i++) {
      const s = strength[i];
      const halo = Math.max(0, dilated[i] - s * 0.85);
      const p = i * 4;
      if (s > 0.35) {
        // Subtle walnut ink sharpening inside the real pen stroke
        od[p] = 24; od[p + 1] = 16; od[p + 2] = 6;
        od[p + 3] = Math.round(Math.min(1, s) * (interactive ? 88 : 60));
      } else if (halo > 0.08) {
        od[p] = 255; od[p + 1] = 214; od[p + 2] = 92;
        od[p + 3] = Math.round(Math.min(1, halo * 1.15) * haloScale);
      }
    }
    tctx.putImageData(out, 0, 0);

    const layer = document.createElement('div');
    layer.className = 'inspector-trace-layer';
    layer.style.left = `${h.x}%`;
    layer.style.top = `${h.y}%`;
    layer.style.width = `${h.w}%`;
    layer.style.height = `${h.h}%`;
    layer.appendChild(traceCanvas);

    if (!interactive) return layer;

    // Peak-valley horizontal line segmentation (separates cursive lines even when descenders touch)
    const rowRaw = new Float32Array(ch);
    let totalRow = 0;
    for (let y = 0; y < ch; y++) {
      let s = 0;
      const yOff = y * cw;
      for (let x = 0; x < cw; x++) s += strength[yOff + x];
      rowRaw[y] = s;
      totalRow += s;
    }
    const rowSmooth = new Float32Array(ch);
    for (let y = 1; y < ch - 1; y++) {
      rowSmooth[y] = (rowRaw[y - 1] + rowRaw[y] * 2 + rowRaw[y + 1]) * 0.25;
    }
    const avgRow = totalRow / Math.max(1, ch);
    const lineThresh = Math.max(2.5, avgRow * 0.62);

    const minLineH = Math.max(8, Math.min(16, Math.round(ch * 0.02)));
    const findLines = (thresh) => {
      const found = [];
      let inLine = false, ly0 = 0;
      for (let y = 0; y <= ch; y++) {
        const has = y < ch && rowSmooth[y] >= thresh;
        if (has && !inLine) { inLine = true; ly0 = y; }
        else if (!has && inLine) {
          inLine = false;
          const ly1 = y;
          if (ly1 - ly0 >= minLineH) {
            found.push({ y0: Math.max(0, ly0 - 2), y1: Math.min(ch, ly1 + 2) });
          }
        }
      }
      return found;
    };
    let lines = findLines(lineThresh);
    if (ch > 220 && (lines.length === 0 || (lines.length === 1 && (lines[0].y1 - lines[0].y0) > ch * 0.65))) {
      const tighter = findLines(Math.max(3, avgRow * 0.88));
      if (tighter.length > lines.length) lines = tighter;
    }

    // Split each detected text line into individual handwritten word clusters
    const words = [];
    for (const ln of lines) {
      const lh = ln.y1 - ln.y0;
      const colProj = new Float32Array(cw);
      for (let x = 0; x < cw; x++) {
        let s = 0;
        for (let y = ln.y0; y < ln.y1; y++) {
          if (strength[y * cw + x] > 0.28) s += strength[y * cw + x];
        }
        colProj[x] = s;
      }
      const gapMax = Math.max(5, Math.min(18, Math.round(lh * 0.26)));
      let inW = false, wx0 = 0, gap = 0, lastInkX = 0;
      for (let x = 0; x <= cw; x++) {
        const has = x < cw && colProj[x] >= 0.7;
        if (has) {
          if (!inW) { inW = true; wx0 = x; }
          lastInkX = x;
          gap = 0;
        } else if (inW) {
          gap++;
          if (gap > gapMax || x === cw) {
            inW = false;
            const wx1 = lastInkX + 1;
            if (wx1 - wx0 >= Math.max(8, Math.round(lh * 0.28))) {
              words.push({
                x: (wx0 / cw) * 100,
                y: (ln.y0 / ch) * 100,
                w: ((wx1 - wx0) / cw) * 100,
                h: ((ln.y1 - ln.y0) / ch) * 100
              });
            }
          }
        }
      }
    }

    if (words.length) {
      const overlay = document.createElement('div');
      overlay.className = 'inspector-word-boxes';
      overlay.innerHTML = words.map((wb, wi) => {
        const tokIdx = tokens.length
          ? Math.min(tokens.length - 1, Math.floor((wi / words.length) * tokens.length))
          : -1;
        const tip = tokIdx >= 0 ? tokens[tokIdx] : '';
        return `<span class="trace-word-box" data-word-idx="${tokIdx}" style="left:${wb.x.toFixed(2)}%;top:${wb.y.toFixed(2)}%;width:${wb.w.toFixed(2)}%;height:${wb.h.toFixed(2)}%"${tip ? ` title="${escapeHtml(tip)}"` : ''}></span>`;
      }).join('');
      layer.appendChild(overlay);

      overlay.querySelectorAll('.trace-word-box').forEach(box => {
        const ti = Number(box.dataset.wordIdx);
        if (ti < 0) return;
        box.addEventListener('pointerenter', () => syncTracedWordHover(ti));
        box.addEventListener('pointerleave', () => syncTracedWordHover(-1));
      });
    }

    return layer;
  }

  function renderAllWordTraces() {
    clearWordTrace();
    if (!showHighlights || !activeArtifact || !activeArtifact.highlights?.length) return;
    if (activeArtifact.kind === 'photo') {
      const bar = dialog?.querySelector('#inspectorTraceBar');
      const focused = activeHighlightIdx >= 0 ? activeArtifact.highlights[activeHighlightIdx] : null;
      if (bar && focused) {
        bar.hidden = false;
        bar.textContent = focused.label;
      }
      return;
    }
    if (!showWordTrace) return;
    const imgEl = dialog?.querySelector('#inspectorImg');
    const host = dialog?.querySelector('#inspectorTraceHost');
    const bar = dialog?.querySelector('#inspectorTraceBar');
    if (!imgEl || !host || !imgEl.complete || !imgEl.naturalWidth) return;

    const tokens = extractTokens(activeArtifact.parsedText?.original || '');
    const indices = activeHighlightIdx >= 0
      ? [activeHighlightIdx]
      : activeArtifact.highlights.map((_, i) => i);

    for (const idx of indices) {
      const h = activeArtifact.highlights[idx];
      if (!h) continue;
      const layer = buildTraceOverlayForBox(imgEl, h, activeHighlightIdx === idx, tokens);
      if (layer) host.appendChild(layer);
    }

    if (bar && activeHighlightIdx >= 0 && tokens.length) {
      const shownTokens = tokens.slice(0, 48);
      bar.hidden = false;
      bar.innerHTML = shownTokens.map((tok, ti) =>
        `<span class="trace-token" data-word-idx="${ti}">${escapeHtml(tok)}</span>`
      ).join(' ') + (tokens.length > shownTokens.length ? ' <span class="trace-token-more">…</span>' : '');

      bar.querySelectorAll('.trace-token').forEach(el => {
        const ti = Number(el.dataset.wordIdx);
        el.addEventListener('pointerenter', () => syncTracedWordHover(ti));
        el.addEventListener('pointerleave', () => syncTracedWordHover(-1));
      });
    }
  }

  function zoomToHighlight(idx) {
    if (!activeArtifact || !activeArtifact.highlights[idx]) return;
    if (activeHighlightIdx === idx) {
      resetInspectorZoom();
      return;
    }
    if (!showHighlights) {
      showHighlights = true;
      renderInspector();
    }
    activeHighlightIdx = idx;
    const h = activeArtifact.highlights[idx];
    const imgEl = dialog?.querySelector('#inspectorImg');
    if (imgEl && imgEl.clientWidth > 0 && imgEl.clientHeight > 0) {
      const targetScale = Math.max(1.6, Math.min(4.2, Math.min(72 / Math.max(12, h.w), 64 / Math.max(10, h.h))));
      const cxPct = (h.x + h.w / 2) / 100;
      const cyPct = (h.y + h.h / 2) / 100;
      zoom = targetScale;
      panX = (0.5 - cxPct) * imgEl.clientWidth * zoom;
      panY = (0.5 - cyPct) * imgEl.clientHeight * zoom;
    }
    updateHighlightUI();
    applyStageTransform();
    renderAllWordTraces();
  }

  function updateHighlightUI() {
    if (!dialog) return;
    dialog.querySelectorAll('.inspector-highlight-pin').forEach(box => {
      const idx = Number(box.dataset.pinIdx);
      const hasFocus = activeHighlightIdx >= 0;
      const isFocused = idx === activeHighlightIdx;
      box.hidden = !showHighlights || (hasFocus && !isFocused);
      box.classList.toggle('is-focused', isFocused);
    });
    dialog.querySelectorAll('[data-callout-idx]').forEach(btn => {
      const on = Number(btn.dataset.calloutIdx) === activeHighlightIdx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function stepArtifact(delta) {
    const list = filteredList.length ? filteredList : catalog;
    if (!list.length) return;
    const idx = list.findIndex(a => a.id === activeArtifact?.id);
    const nextIdx = (idx + delta + list.length) % list.length;
    openArtifact(list[nextIdx], list);
  }

  function renderInspector() {
    if (!dialog || !activeArtifact) return;
    const a = activeArtifact;
    const list = filteredList.length ? filteredList : catalog;
    const pos = Math.max(1, list.findIndex(x => x.id === a.id) + 1);
    const counter = `${pos} / ${list.length}`;
    const people = a.peopleIds.map(id => byId.get(id)).filter(Boolean);

    const archiveHostLabel = a.archiveUrl?.includes('arkiv.dk')
      ? 'arkiv.dk'
      : a.archiveUrl?.includes('wikimedia.org')
        ? 'Wikimedia Commons'
        : a.archiveUrl?.includes('koldingstadsarkiv')
          ? 'Kolding Stadsarkiv'
          : 'Rigsarkivet';

    dialog.innerHTML = `
      <div class="inspector-shell${inspectorOpen ? ' has-panel' : ''}">
        <div class="inspector-topbar">
          <div class="inspector-counter">${counter}</div>
          <div class="inspector-top-actions">
            ${a.highlights.length && a.kind !== 'photo' ? `
              <button type="button" class="inspector-icon-btn${showWordTrace ? ' is-active' : ''}" id="inspectorTraceToggle" aria-pressed="${showWordTrace}" aria-label="Følg de håndskrevne ord" title="Følg ordene (T)">
                <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3.5 13.5h11" />
                  <path d="M5 10.5c1.2-3 2.3-6 3.5-6s1.4 4.8 2.6 4.8c.9 0 1.4-2.2 2.4-2.2" />
                </svg>
              </button>
            ` : ''}
            ${a.highlights.length ? `
              <button type="button" class="inspector-icon-btn${showHighlights ? ' is-active' : ''}" id="inspectorHighlightToggle" aria-pressed="${showHighlights}" aria-label="Vis eller skjul markeringer" title="Markeringer (H)">
                <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4.5" width="12" height="9" rx="1.5" />
                  <path d="M6 8h6M6 10.5h4" />
                </svg>
              </button>
            ` : ''}
            ${a.archiveUrl ? `
              <a class="inspector-icon-btn" href="${escapeHtml(a.archiveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Åbn kilden hos ${archiveHostLabel} (åbner i en ny fane)" title="Åbn hos ${archiveHostLabel}">
                <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 4h7v7M14 4 4.5 13.5" />
                </svg>
              </a>
            ` : ''}
            <button type="button" class="inspector-icon-btn${inspectorOpen ? ' is-active' : ''}" id="inspectorInfoToggle" aria-pressed="${inspectorOpen}" aria-label="Vis eller skjul oplysninger" title="Oplysninger (I)">
              <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="9" r="6.5" />
                <path d="M9 8.5v3.5M9 6h.01" />
              </svg>
            </button>
            <button type="button" class="inspector-icon-btn" id="inspectorCloseBtn" aria-label="Luk dokumentvisningen" title="Luk (Esc)">
              <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
                <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" />
              </svg>
            </button>
          </div>
        </div>

        <div class="inspector-body">
          <div class="inspector-stage" id="inspectorCanvas">
            ${list.length > 1 ? `
              <button type="button" class="inspector-nav inspector-prev" id="inspectorPrev" aria-label="Forrige dokument">
                <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.5 6.5 9l4.5 4.5"/></svg>
              </button>
              <button type="button" class="inspector-nav inspector-next" id="inspectorNext" aria-label="Næste dokument">
                <svg class="icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5 11.5 9 7 13.5"/></svg>
              </button>
            ` : ''}

            <div class="inspector-media-wrap" id="inspectorMediaWrap">
              <img id="inspectorImg" class="inspector-img" src="${escapeHtml(a.src)}" alt="${escapeHtml(a.title)}" draggable="false" />
              <div id="inspectorTraceHost" class="inspector-trace-host"></div>
              ${a.highlights.map((h, idx) => `
                <button type="button" class="inspector-highlight-pin" data-pin-idx="${idx}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%" aria-label="Forstør afsnit - ${escapeHtml(h.label)}" title="${escapeHtml(h.label)}"></button>
              `).join('')}
            </div>

            <div id="inspectorTraceBar" class="inspector-trace-bar" hidden></div>

            <div class="inspector-footer">
              <div class="inspector-caption">
                <div class="inspector-caption-title">${escapeHtml(a.title)}</div>
                <div class="inspector-caption-meta">
                  ${a.dateDisplay ? `<span>${escapeHtml(a.dateDisplay)}</span>` : ''}
                  ${a.parish ? `<span>${escapeHtml(a.parish)}</span>` : ''}
                </div>
              </div>
              <div class="inspector-zoom-pill" role="group" aria-label="Forstørrelse">
                <button type="button" class="inspector-zoom-btn" id="inspZoomOut" aria-label="Zoom ud">−</button>
                <button type="button" class="inspector-zoom-readout" id="inspectorZoomReadout" title="Nulstil zoom (0)">100%</button>
                <button type="button" class="inspector-zoom-btn" id="inspZoomIn" aria-label="Zoom ind">+</button>
              </div>
            </div>
          </div>

          ${inspectorOpen ? `
            <aside class="inspector-panel" aria-label="Oplysninger om dokumentet">
              ${showParsedText && a.parsedText ? `
                <button type="button" class="inspector-back-btn" id="inspectorBackBtn">
                  <svg class="icon" style="width:14px;height:14px" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4.5 6.5 9l4.5 4.5"/></svg>
                  <span>Tilbage</span>
                </button>
                <div class="inspector-parsed-head">
                  <h2 class="inspector-panel-title">Afskrift</h2>
                  <span class="inspector-lang-pill">Original og forklaring</span>
                </div>
                ${a.parsedText.original ? `
                  <div class="inspector-parsed-block">
                    <div class="inspector-parsed-label">Originaltekst</div>
                    <p class="inspector-parsed-verbatim">${escapeHtml(a.parsedText.original)}</p>
                  </div>
                ` : ''}
                ${a.parsedText.translation ? `
                  <div class="inspector-parsed-block">
                    <div class="inspector-parsed-label">Forklaring på dansk</div>
                    <p class="inspector-parsed-prose">${escapeHtml(a.parsedText.translation).replace(/\n\n/g, '</p><p class="inspector-parsed-prose">')}</p>
                  </div>
                ` : ''}
              ` : `
                <h2 class="inspector-panel-title">${escapeHtml(a.title)}</h2>
                <div class="inspector-meta-line">
                  <span>${escapeHtml(a.dateDisplay)}</span>
                  <span>${escapeHtml(a.parish)}</span>
                  <span>${escapeHtml(a.kindLabel)}</span>
                </div>
                <p class="inspector-summary">${escapeHtml(a.summary)}</p>

                ${a.highlights.length ? `
                  <div class="inspector-section">
                    <div class="inspector-section-label">${a.kind === 'photo' ? 'Markerede oplysninger' : 'Markér afsnit'}</div>
                    <div class="inspector-callouts">
                      ${a.highlights.map((h, idx) => `
                        <button type="button" class="inspector-callout-btn${activeHighlightIdx === idx ? ' is-active' : ''}" data-callout-idx="${idx}" aria-pressed="${activeHighlightIdx === idx}">
                          <svg class="callout-icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="8" cy="8" r="4.75" />
                            <path d="M11.75 11.75 15 15" />
                          </svg>
                          <span>${escapeHtml(h.label)}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${people.length ? `
                  <div class="inspector-section">
                    <div class="inspector-section-label">${a.identification === 'proposed' ? 'Muligvis på billedet' : 'Personer i kilden'}</div>
                    <div class="inspector-people-list">
                      ${people.map(p => `
                        <button type="button" class="inspector-person-btn" data-insp-person="${p.id}">
                          <span class="branch-dot" style="background:${branchColor(p.branch)}"></span>
                          <span>${escapeHtml(p.name)}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                ` : ''}

                ${renderMiniFanHtml(people)}

                ${a.parsedText ? `
                  <button type="button" class="inspector-parsed-preview" id="openParsedTextBtn">
                    <span class="inspector-parsed-preview-head">
                      <span>${a.kind === 'photo' ? 'Billedtekst og noter' : 'Læs afskriften'}</span>
                      <span class="inspector-parsed-arrow" aria-hidden="true">›</span>
                    </span>
                    <span class="inspector-parsed-excerpt">${escapeHtml(a.parsedText.translation || a.parsedText.original)}</span>
                  </button>
                ` : ''}
              `}
            </aside>
          ` : ''}
        </div>
      </div>
    `;

    // Wire inspector events
    dialog.querySelector('#inspectorCloseBtn')?.addEventListener('click', () => dialog.close());
    dialog.querySelector('#inspectorTraceToggle')?.addEventListener('click', () => {
      showWordTrace = !showWordTrace;
      if (showWordTrace && !showHighlights) showHighlights = true;
      renderInspector();
    });
    dialog.querySelector('#inspectorHighlightToggle')?.addEventListener('click', () => {
      showHighlights = !showHighlights;
      if (!showHighlights) activeHighlightIdx = -1;
      if (!showHighlights && zoom > 1.02) resetInspectorZoom();
      renderInspector();
    });
    dialog.querySelector('#inspectorInfoToggle')?.addEventListener('click', () => {
      inspectorOpen = !inspectorOpen;
      renderInspector();
    });
    dialog.querySelector('#inspectorPrev')?.addEventListener('click', () => stepArtifact(-1));
    dialog.querySelector('#inspectorNext')?.addEventListener('click', () => stepArtifact(1));
    dialog.querySelector('#inspZoomOut')?.addEventListener('click', () => setInspectorZoom(zoom / 1.28));
    dialog.querySelector('#inspZoomIn')?.addEventListener('click', () => setInspectorZoom(zoom * 1.28));
    dialog.querySelector('#inspectorZoomReadout')?.addEventListener('click', resetInspectorZoom);
    dialog.querySelector('#openParsedTextBtn')?.addEventListener('click', () => { showParsedText = true; renderInspector(); });
    dialog.querySelector('#inspectorBackBtn')?.addEventListener('click', () => { showParsedText = false; renderInspector(); });

    dialog.querySelectorAll('[data-callout-idx]').forEach(btn => {
      btn.addEventListener('click', () => zoomToHighlight(Number(btn.dataset.calloutIdx)));
    });

    dialog.querySelectorAll('[data-pin-idx]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        zoomToHighlight(Number(btn.dataset.pinIdx));
      });
    });

    dialog.querySelectorAll('[data-insp-person]').forEach(el => {
      const go = () => {
        const pid = el.dataset.inspPerson;
        dialog.close();
        app.openPerson(pid);
      };
      el.addEventListener('click', go);
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            go();
          }
        });
      }
    });

    // Pan & wheel zoom on image canvas
    const stageEl = dialog.querySelector('#inspectorCanvas');
    if (stageEl) {
      stageEl.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
        setInspectorZoom(zoom * factor);
      }, { passive: false });

      stageEl.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        if (zoom > 1.2) resetInspectorZoom();
        else setInspectorZoom(2.4);
      });

      stageEl.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || e.target.closest('button')) return;
        if (zoom <= 1.01) return;
        dragging = true;
        stageEl.classList.add('is-panning');
        dragStart = { x: e.clientX, y: e.clientY, px: panX, py: panY };
        stageEl.setPointerCapture(e.pointerId);
      });

      stageEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        panX = dragStart.px + (e.clientX - dragStart.x);
        panY = dragStart.py + (e.clientY - dragStart.y);
        applyStageTransform();
      });

      const stopDrag = () => {
        dragging = false;
        stageEl.classList.remove('is-panning');
      };
      stageEl.addEventListener('pointerup', stopDrag);
      stageEl.addEventListener('pointercancel', stopDrag);
    }

    updateHighlightUI();
    applyStageTransform();

    const imgEl = dialog.querySelector('#inspectorImg');
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      renderAllWordTraces();
    } else if (imgEl) {
      imgEl.addEventListener('load', () => renderAllWordTraces(), { once: true });
    }
  }

  function openArtifact(artifact, listOverride) {
    const dlg = ensureDialog();
    if (!dlg || !artifact) return;
    if (listOverride) filteredList = listOverride;
    activeArtifact = artifact;
    activeIndex = (filteredList.length ? filteredList : catalog).findIndex(a => a.id === artifact.id);
    showParsedText = false;
    activeHighlightIdx = -1;
    zoom = 1;
    panX = 0;
    panY = 0;
    renderInspector();
    if (!dlg.open) dlg.showModal();
  }

  function openById(id) {
    const found = catalog.find(a => a.id === id);
    if (found) openArtifact(found, filteredList.length ? filteredList : catalog);
  }

  function openByFile(filePath, fallbackCaption) {
    const found = catalog.find(a => a.src === filePath || a.thumb === filePath);
    if (found) {
      openArtifact(found, catalog);
      return true;
    }
    if (filePath) {
      openArtifact({
        id: 'adhoc',
        src: filePath,
        thumb: filePath,
        title: fallbackCaption || 'Arkivmateriale',
        dateDisplay: '',
        year: 0,
        kind: 'parish',
        kindLabel: 'Arkivbillede',
        parish: '',
        branch: 'root',
        grade: 'A',
        peopleIds: [],
        summary: fallbackCaption || '',
        parsedText: null,
        highlights: [],
        archiveUrl: null,
        citation: fallbackCaption || ''
      }, []);
      return true;
    }
    return false;
  }

  function setMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;
    renderMain();
  }

  function mount(containerEl, appApi) {
    root = containerEl;
    app = appApi;
    byId = new Map(app.data.people.map(p => [p.id, p]));
    catalog = window.ARCHIVE_DATA.buildCatalog(app.data);
    filteredList = catalog;
    renderMain();
  }

  return {
    mount,
    setMode,
    openById,
    openByFile,
    getByPerson: (personId) => catalog.filter(a => a.kind === 'photo' && a.peopleIds.includes(personId)),
    getCount: () => catalog.length
  };
})();
