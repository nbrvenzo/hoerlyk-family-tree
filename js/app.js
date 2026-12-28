/**
 * Jytte & Lis (née Larsen) — Interactive Family Tree Controller
 * Coordinates 4 views, timeline playback, pan/zoom, search, legend, and profile drawer.
 */
(() => {
  const data = window.FAMILY_DATA;
  const engines = window.VIZ_ENGINES;

  const byId = new Map(data.people.map(p => [p.id, p]));
  const childrenMap = new Map();
  for (const p of data.people) {
    for (const pid of [p.fatherId, p.motherId]) {
      if (!pid) continue;
      if (!childrenMap.has(pid)) childrenMap.set(pid, []);
      childrenMap.get(pid).push(p.id);
    }
  }

  // DOM References
  const svg = document.getElementById('vizSvg');
  const stage = document.getElementById('stage');
  const storyView = document.getElementById('storyView');
  const artifactsView = document.getElementById('artifactsView');
  const timelineView = document.getElementById('timelineView');
  const tooltip = document.getElementById('tooltip');
  const liveStatus = document.getElementById('liveStatus');

  const tabs = Array.from(document.querySelectorAll('.view-tab'));
  const tabIndicator = document.getElementById('tabIndicator');
  const ancestorsControl = document.getElementById('ancestorsControl');
  const ancestorsOnlyCheckbox = document.getElementById('ancestorsOnly');
  const visibleCountEl = document.getElementById('visibleCount');
  const fanControls = document.getElementById('fanControls');
  const fanDepthSelect = document.getElementById('fanDepthSelect');
  const fanLayoutBtns = Array.from(document.querySelectorAll('[data-fan-layout]'));
  const fanBreadcrumb = document.getElementById('fanBreadcrumb');
  const artifactsControls = document.getElementById('artifactsControls');
  const artifactsModeBtns = Array.from(document.querySelectorAll('[data-artifacts-mode]'));
  const timelineControls = document.getElementById('timelineControls');
  const timelineModeBtns = Array.from(document.querySelectorAll('[data-timeline-mode]'));
  const artifactDialog = document.getElementById('artifactDialog');

  const playBtn = document.getElementById('playBtn');
  const playLabel = document.getElementById('playLabel');
  const yearRangeLabel = document.getElementById('yearRangeLabel');
  const yearSlider = document.getElementById('yearSlider');
  const scrubberFill = document.getElementById('scrubberFill');
  const scrubberThumb = document.getElementById('scrubberThumb');
  const histogramSvg = document.getElementById('histogramSvg');
  const resetYearBtn = document.getElementById('resetYearBtn');

  const branchPills = Array.from(document.querySelectorAll('.branch-pill'));
  const legendBtn = document.getElementById('legendBtn');
  const legendPopover = document.getElementById('legendPopover');
  const rightHint = document.getElementById('rightHint');

  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const zoomResetBtn = document.getElementById('zoomResetBtn');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  const detailDrawer = document.getElementById('detailDrawer');
  const drawerEyebrow = document.getElementById('drawerEyebrow');
  const drawerBody = document.getElementById('drawerBody');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  const searchBtn = document.getElementById('searchBtn');
  const searchDialog = document.getElementById('searchDialog');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const closeSearchBtn = document.getElementById('closeSearchBtn');

  // Application State
  const state = {
    view: 'fan', // 'family' | 'tree' | 'places' | 'fan'
    ancestorsOnly: true,
    fanDepth: 15,
    fanLayout: 'compact', // 'compact' | 'strict'
    fanRootId: data.rootId,
    year: data.yearMax,
    playing: false,
    branchFilter: null,
    hoveredId: null,
    hoveredPlaceId: null,
    selectedId: null,
    selectedCluster: null,
    transforms: {
      family: { x: 0, y: 0, k: 1 },
      tree: { x: 0, y: 0, k: 1 },
      places: { x: 0, y: 0, k: 1 },
      fan: { x: 0, y: 0, k: 1 }
    }
  };

  let rafPlay = null;
  let lastTick = 0;
  let searchActiveIndex = 0;
  let lastTriggerEl = null;

  // =========================================================================
  // HISTOGRAM SETUP (62 vertical bars across 1400–2026)
  // =========================================================================
  const BIN_COUNT = 64;
  const BIN_SPAN = (data.yearMax - data.yearMin) / BIN_COUNT;
  let histRects = [];

  function buildHistogram() {
    const bins = new Array(BIN_COUNT).fill(0);
    for (const p of data.people) {
      if (state.ancestorsOnly && !p.ancestor) continue;
      if (!p.birthYear) continue;
      const idx = Math.min(BIN_COUNT - 1, Math.max(0, Math.floor((p.birthYear - data.yearMin) / BIN_SPAN)));
      bins[idx]++;
    }
    // Use gentle sqrt scaling so both 1400–1600 singletons and dense 1700–1850 clusters read clearly
    const maxVal = Math.max(1, ...bins.map(v => Math.sqrt(v)));
    histogramSvg.setAttribute('viewBox', `0 0 ${BIN_COUNT * 10} 30`);
    histogramSvg.innerHTML = '';
    histRects = [];

    const NS = 'http://www.w3.org/2000/svg';
    bins.forEach((count, i) => {
      const h = count === 0 ? 0 : Math.max(3.5, (Math.sqrt(count) / maxVal) * 26);
      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', String(i * 10 + 1));
      rect.setAttribute('y', String((30 - h).toFixed(1)));
      rect.setAttribute('width', '8');
      rect.setAttribute('height', h.toFixed(1));
      rect.setAttribute('rx', '1');
      rect.setAttribute('fill', '#dfe3e7');
      histogramSvg.appendChild(rect);
      histRects.push({ rect, endYear: data.yearMin + (i + 1) * BIN_SPAN });
    });
    updateTimelineUI();
  }

  function updateTimelineUI() {
    const pct = ((state.year - data.yearMin) / (data.yearMax - data.yearMin)) * 100;
    scrubberFill.style.width = `${pct.toFixed(2)}%`;
    scrubberThumb.style.left = `${pct.toFixed(2)}%`;
    yearSlider.value = String(Math.round(state.year));

    const isFull = Math.round(state.year) >= data.yearMax;
    yearRangeLabel.textContent = isFull
      ? `${data.yearMin} – ${data.yearMax}`
      : `Til og med ${Math.round(state.year)}`;
    resetYearBtn.hidden = isFull;

    playBtn.classList.toggle('is-playing', state.playing);
    playBtn.setAttribute('aria-pressed', String(state.playing));
    playBtn.setAttribute('aria-label', state.playing ? 'Sæt tidslinjen på pause' : 'Afspil tidslinjen fra 1400 til 2026');
    playLabel.textContent = state.playing ? 'Pause' : 'Afspil';

    for (const item of histRects) {
      const passed = item.endYear - BIN_SPAN * 0.5 <= state.year;
      item.rect.setAttribute('fill', isFull ? '#dde1e6' : passed ? '#8f98a0' : '#e4e7eb');
    }

    // Update live visible count readout (e.g., "195" or "64 / 195")
    const pool = state.ancestorsOnly ? data.people.filter(p => p.ancestor) : data.people;
    const total = pool.length;
    const shown = pool.filter(p => !p.birthYear || p.birthYear <= state.year).length;
    visibleCountEl.textContent = shown === total ? String(total) : `${shown} / ${total}`;
  }

  // =========================================================================
  // RELATIONSHIP & GPS HELPERS
  // =========================================================================
  function relationToRoot(person) {
    if (person.id === data.rootId) return 'De to søstre';
    if (!person.ancestor) return person.role || 'Øvrig familie';
    const g = person.gen;
    if (g === 2) return person.sex === 'M' ? 'Far' : 'Mor';
    if (g === 3) {
      const paternal = person.branch === 'larsen' || person.branch === 'schjonnemann';
      if (paternal) return person.sex === 'M' ? 'Farfar' : 'Farmor';
      return person.sex === 'M' ? 'Morfar' : 'Mormor';
    }
    if (g === 4) return person.sex === 'M' ? 'Oldefar' : 'Oldemor';
    if (g === 5) return person.sex === 'M' ? 'Tipoldefar' : 'Tipoldemor';
    return `${g - 4} × tip${person.sex === 'M' ? 'oldefar' : 'oldemor'}`;
  }

  function gradeLabel(g) {
    if (g === 'A') return 'Dokumenteret i en primærkilde';
    if (g === 'B') return 'Sandsynligt';
    if (g === 'C') return 'Udgivet slægtsbog';
    return 'Uafklaret';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // RENDER ENGINE DISPATCH
  // =========================================================================
  function render() {
    const rect = stage.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = Math.max(260, rect.height);
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

    const ctx = {
      data,
      byId,
      childrenMap,
      state,
      width,
      height,
      transform: state.transforms[state.view],
      callbacks: {
        onHoverPerson: handleHoverPerson,
        onHoverCluster: handleHoverCluster,
        onMoveTooltip: positionTooltip,
        onSelectPerson: openPersonDrawer,
        onSelectCluster: openClusterDrawer,
        onFocusFanRoot: (pid) => focusFanRoot(pid)
      }
    };

    if (state.view === 'fan') engines.renderFan(svg, ctx);
    else if (state.view === 'tree') engines.renderTree(svg, ctx);
    else if (state.view === 'family') engines.renderFamily(svg, ctx);
    else if (state.view === 'places') engines.renderPlaces(svg, ctx);

    updateTimelineUI();
  }

  // =========================================================================
  // TOOLTIP & HOVER HANDLERS
  // =========================================================================
  function positionTooltip(e) {
    if (!e || tooltip.hidden) return;
    const pad = 14;
    const tw = tooltip.offsetWidth || 220;
    const th = tooltip.offsetHeight || 72;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    if (x + tw > window.innerWidth - 12) x = e.clientX - tw - pad;
    if (y + th > window.innerHeight - 12) y = e.clientY - th - pad;
    tooltip.style.left = `${Math.max(8, x)}px`;
    tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function handleHoverPerson(id, event) {
    if (state.hoveredId === id) {
      if (event) positionTooltip(event);
      return;
    }
    state.hoveredId = id;
    if (!id) {
      tooltip.hidden = true;
      render();
      return;
    }
    const p = byId.get(id);
    if (!p) return;
    const pl = p.placeId ? data.places[p.placeId] : null;
    const dates = [p.birthDisplay, p.deathDisplay].filter(Boolean).join(' – ');
    tooltip.innerHTML = `
      <div class="tooltip-title">${escapeHtml(p.name)}</div>
      <div class="tooltip-meta-row">
        <span>${escapeHtml(dates || 'Ukendte datoer')}</span>
        ${pl ? `<span class="tooltip-place">${escapeHtml(pl.name)}</span>` : ''}
      </div>
      <div class="tooltip-badge-row">
        ${p.grade !== 'A' ? `<span class="gps-badge gps-${p.grade}">${escapeHtml(gradeLabel(p.grade))}</span>` : ''}
        <span class="tooltip-place">${p.gen}. generation</span>
        <span class="tooltip-place">${escapeHtml(relationToRoot(p))}</span>
      </div>
    `;
    tooltip.hidden = false;
    positionTooltip(event);
    render();
  }

  function handleHoverCluster(cluster, event) {
    const cid = cluster ? cluster.id : null;
    if (state.hoveredPlaceId === cid) {
      if (event) positionTooltip(event);
      return;
    }
    state.hoveredPlaceId = cid;
    if (!cluster) {
      tooltip.hidden = true;
      render();
      return;
    }
    const placeNames = cluster.places.map(pl => pl.name).slice(0, 4).join(', ');
    const more = cluster.places.length > 4 ? ` +${cluster.places.length - 4} flere` : '';
    const years = cluster.people.filter(p => !p.birthYearEstimated).map(p => p.birthYear).filter(Boolean);
    const span = years.length ? `${Math.min(...years)} – ${Math.max(...years)}` : '';
    tooltip.innerHTML = `
      <div class="tooltip-title">${escapeHtml(cluster.primaryName)}</div>
      <div class="tooltip-meta-row">
        <span>${cluster.people.length} ${cluster.people.length === 1 ? 'person' : 'personer'}</span>
        ${span ? `<span class="tooltip-place">${span}</span>` : ''}
      </div>
      ${cluster.places.length > 1 ? `<div class="tooltip-sub" style="margin-top:4px;font-size:0.75rem">${escapeHtml(placeNames + more)}</div>` : ''}
    `;
    tooltip.hidden = false;
    positionTooltip(event);
    render();
  }

  // =========================================================================
  // RIGHT SLIDE-OVER PROFILE & PLACE DRAWER
  // =========================================================================
  function openPersonDrawer(id) {
    const p = byId.get(id);
    if (!p) return;
    lastTriggerEl = document.activeElement;
    state.selectedId = id;
    state.selectedCluster = null;
    tooltip.hidden = true;

    const branch = data.branches[p.branch] || data.branches.root;
    const place = p.placeId ? data.places[p.placeId] : null;
    const parents = [
      p.fatherId ? { role: 'Far', p: byId.get(p.fatherId) } : null,
      p.motherId ? { role: 'Mor', p: byId.get(p.motherId) } : null
    ].filter(x => x && x.p);

    const children = (childrenMap.get(p.id) || []).map(cid => byId.get(cid)).filter(Boolean);
    const spouses = (p.spouseIds || []).map(sid => byId.get(sid)).filter(Boolean);

    drawerEyebrow.innerHTML = `
      <span class="branch-dot" style="background:${branch.color}"></span>
      <span>${escapeHtml(relationToRoot(p))}</span>
      ${p.gen > 0 ? `<span class="drawer-meta-muted">${p.gen}. generation</span>` : ''}
    `;

    const canCenterFan = Boolean(p.ancestor && (p.fatherId || p.motherId));
    const isCurrentFanRoot = state.fanRootId === p.id;
    let html = `
      <h2 class="drawer-title">${escapeHtml(p.name)}</h2>
      ${p.role ? `<p class="drawer-subtitle">${escapeHtml(p.role)}</p>` : ''}
      ${p.grade !== 'A' ? `
        <div class="badge-row">
          <span class="gps-badge gps-${p.grade}">${escapeHtml(gradeLabel(p.grade))}</span>
        </div>
      ` : ''}
      ${canCenterFan && !isCurrentFanRoot ? `
        <div class="drawer-focus-bar">
          <button type="button" class="action-btn action-btn-primary drawer-focus-btn" id="centerFanBtn">Vis anevifte for ${escapeHtml(p.shortName)}</button>
        </div>
      ` : isCurrentFanRoot && p.id !== data.rootId ? `
        <div class="drawer-focus-bar">
          <button type="button" class="action-btn drawer-focus-btn" id="resetFanRootBtn">Vis Jytte og Lis i midten igen</button>
        </div>
      ` : ''}
    `;

    const facts = [
      p.birthDisplay ? { label: 'Født', value: p.birthDisplay } : null,
      p.deathDisplay ? { label: 'Død', value: p.deathDisplay } : null,
      place ? { label: 'Sted', value: place.name } : null,
      place ? { label: 'Område', value: `${place.region}, ${place.country}` } : null
    ].filter(Boolean);

    if (facts.length) {
      html += `
        <div class="fact-grid">
          ${facts.map(f => `
            <div>
              <div class="fact-label">${f.label}</div>
              <div class="fact-value">${escapeHtml(f.value)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    if (p.sisters && p.sisters.length) {
      html += `
        <div class="deed-callout">
          <div class="deed-callout-title">De to søstre</div>
          ${p.sisters.map(s => `<div style="margin-top:6px"><strong>${escapeHtml(s.name)}</strong><div style="color:var(--ink-secondary);font-size:0.8125rem;margin-top:2px">${escapeHtml(s.detail)}</div></div>`).join('')}
        </div>
      `;
    }

    if (p.deed) {
      html += `
        <div class="deed-callout">
          <div class="deed-callout-title">Historisk begivenhed</div>
          <div>${escapeHtml(p.deed)}</div>
        </div>
      `;
    }

    if (p.notes) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Noter</h3>
          <p class="drawer-prose">${escapeHtml(p.notes)}</p>
        </div>
      `;
    }

    if (p.source) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Kilde</h3>
          <p class="drawer-prose">${escapeHtml(p.source)}</p>
        </div>
      `;
    }

    if (p.findings && p.findings.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Forskningsnoter</h3>
          <ul class="finding-list">
            ${p.findings.map(f => `<li class="${f.differs ? 'is-differing' : ''}">${f.differs ? '<strong>Afvigelse.</strong> ' : ''}${escapeHtml(f.text)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    if (p.links && p.links.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Kildehenvisninger</h3>
          <ul class="record-list">
            ${p.links.map(l => `
              <li>
                <a class="record-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}<span class="sr-only"> (åbner i en ny fane)</span></a>
                ${l.note ? `<span class="record-note">${escapeHtml(l.note)}</span>` : ''}
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }

    if (parents.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Forældre</h3>
          <div class="relation-list">
            ${parents.map(({ role, p: rel }) => relationRowHtml(rel, role)).join('')}
          </div>
        </div>
      `;
    }

    if (spouses.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Ægtefælle</h3>
          <div class="relation-list">
            ${spouses.map(rel => relationRowHtml(rel, 'Ægtefælle')).join('')}
          </div>
        </div>
      `;
    }

    if (children.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Børn i slægtstræet</h3>
          <div class="relation-list">
            ${children.map(rel => relationRowHtml(rel, rel.birthDisplay || `Gen ${rel.gen}`)).join('')}
          </div>
        </div>
      `;
    }

    if (p.scans && p.scans.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Skannede kilder</h3>
          <div class="scan-grid">
            ${p.scans.map((s, idx) => `
              <button type="button" class="scan-card" data-scan-idx="${idx}">
                <img class="scan-thumb" src="${escapeHtml(s.file)}" alt="${escapeHtml(s.label)}" loading="lazy" />
                <span class="scan-label">${escapeHtml(s.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    const personPhotos = window.ARTIFACTS_VIEW?.getByPerson ? window.ARTIFACTS_VIEW.getByPerson(p.id) : [];
    if (personPhotos.length) {
      html += `
        <div class="drawer-section">
          <h3 class="drawer-section-title">Billeder og steder</h3>
          <div class="scan-grid">
            ${personPhotos.map(a => `
              <button type="button" class="scan-card" data-photo-artifact-id="${escapeHtml(a.id)}">
                <img class="scan-thumb" src="${escapeHtml(a.thumb)}" alt="${escapeHtml(a.title)}" loading="lazy" />
                <span class="scan-label">${a.identification === 'proposed' ? 'Muligvis på billedet · ' : ''}${escapeHtml(a.title)}${a.dateDisplay ? ` (${escapeHtml(a.dateDisplay)})` : ''}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    html += `
      <div class="drawer-actions">
        ${place ? `<button type="button" class="action-btn" id="jumpPlaceBtn">Vis på kort</button>` : ''}
        ${state.view !== 'tree' ? `<button type="button" class="action-btn" id="jumpTreeBtn">Vis i træet</button>` : ''}
      </div>
    `;

    drawerBody.innerHTML = html;
    detailDrawer.hidden = false;
    drawerBody.scrollTop = 0;

    drawerBody.querySelectorAll('[data-person-id]').forEach(btn => {
      btn.addEventListener('click', () => openPersonDrawer(btn.dataset.personId));
    });

    drawerBody.querySelectorAll('[data-scan-idx]').forEach(btn => {
      const scan = p.scans[Number(btn.dataset.scanIdx)];
      btn.addEventListener('click', () => openScanLightbox(scan.file, `${p.name} — ${scan.label}`));
    });

    drawerBody.querySelectorAll('[data-photo-artifact-id]').forEach(btn => {
      btn.addEventListener('click', () => window.ARTIFACTS_VIEW?.openById(btn.dataset.photoArtifactId));
    });

    const centerFanBtn = document.getElementById('centerFanBtn');
    if (centerFanBtn) {
      centerFanBtn.addEventListener('click', () => {
        focusFanRoot(p.id, { switchToFan: true });
        openPersonDrawer(p.id);
      });
    }
    const resetFanRootBtn = document.getElementById('resetFanRootBtn');
    if (resetFanRootBtn) {
      resetFanRootBtn.addEventListener('click', () => {
        focusFanRoot(data.rootId, { switchToFan: true });
        openPersonDrawer(p.id);
      });
    }
    const jumpPlaceBtn = document.getElementById('jumpPlaceBtn');
    if (jumpPlaceBtn) {
      jumpPlaceBtn.addEventListener('click', () => switchView('places'));
    }
    const jumpTreeBtn = document.getElementById('jumpTreeBtn');
    if (jumpTreeBtn) {
      jumpTreeBtn.addEventListener('click', () => switchView('tree'));
    }

    liveStatus.textContent = `Viser oplysninger om ${p.name}`;
    render();
  }

  function relationRowHtml(person, tag) {
    const col = (data.branches[person.branch] || data.branches.root).color;
    return `
      <button type="button" class="relation-btn" data-person-id="${person.id}">
        <span class="relation-main">
          <span class="branch-dot" style="background:${col}"></span>
          <span class="relation-name">${escapeHtml(person.name)}</span>
        </span>
        <span class="relation-tag">${escapeHtml(tag)}</span>
      </button>
    `;
  }

  function openClusterDrawer(cluster) {
    lastTriggerEl = document.activeElement;
    state.selectedCluster = cluster;
    state.selectedId = null;
    tooltip.hidden = true;

    drawerEyebrow.innerHTML = `<span>${escapeHtml(cluster.primaryRegion)}</span><span class="drawer-meta-muted">${cluster.places.length} ${cluster.places.length === 1 ? 'sogn' : 'sogne'}</span>`;

    const sortedPeople = [...cluster.people].sort((a, b) => (a.birthYear || 9999) - (b.birthYear || 9999));
    const years = sortedPeople.filter(p => !p.birthYearEstimated).map(p => p.birthYear).filter(Boolean);
    const span = years.length ? `${Math.min(...years)} – ${Math.max(...years)}` : '';

    let html = `
      <h2 class="drawer-title">${escapeHtml(cluster.primaryName)}</h2>
      <p class="drawer-subtitle">${cluster.people.length} ${cluster.people.length === 1 ? 'person' : 'personer'}${span ? `, ${span}` : ''}</p>
    `;

    if (cluster.places.length > 1) {
      html += `
        <div class="drawer-actions" style="margin-top:0;margin-bottom:16px">
          <button type="button" class="action-btn" id="zoomClusterBtn">Zoom ind for at se de ${cluster.places.length} sogne hver for sig</button>
        </div>
      `;
    }

    html += `
      <div class="drawer-section" style="margin-top:8px">
        <h3 class="drawer-section-title">Aner og andre slægtninge</h3>
        <div class="relation-list">
          ${sortedPeople.map(p => {
            const pl = data.places[p.placeId];
            const tag = [p.birthYearEstimated ? 'Ukendt årstal' : p.birthYear || '?', cluster.places.length > 1 && pl ? pl.name.split(',')[0] : null].filter(Boolean).join(', ');
            return relationRowHtml(p, tag);
          }).join('')}
        </div>
      </div>
    `;

    drawerBody.innerHTML = html;
    detailDrawer.hidden = false;
    drawerBody.scrollTop = 0;

    drawerBody.querySelectorAll('[data-person-id]').forEach(btn => {
      btn.addEventListener('click', () => openPersonDrawer(btn.dataset.personId));
    });

    const zoomClusterBtn = document.getElementById('zoomClusterBtn');
    if (zoomClusterBtn) {
      zoomClusterBtn.addEventListener('click', () => {
        const rect = stage.getBoundingClientRect();
        const t = state.transforms.places;
        const targetK = Math.min(7, t.k * 2.3);
        t.x = rect.width / 2 - cluster.x * targetK;
        t.y = rect.height / 2 - cluster.y * targetK;
        t.k = targetK;
        closeDrawer();
        render();
      });
    }
  }

  function closeDrawer() {
    detailDrawer.hidden = true;
    state.selectedId = null;
    state.selectedCluster = null;
    render();
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  function openScanLightbox(src, caption) {
    if (window.ARTIFACTS_VIEW && artifactDialog) {
      window.ARTIFACTS_VIEW.openByFile(src, caption);
    }
  }

  // =========================================================================
  // FAN FOCUS DRILL-DOWN & BREADCRUMB TRAIL
  // =========================================================================
  function findAncestorPath(targetId) {
    if (targetId === data.rootId) return [byId.get(data.rootId)].filter(Boolean);
    const queue = [[data.rootId]];
    const seen = new Set([data.rootId]);
    while (queue.length) {
      const path = queue.shift();
      const cur = byId.get(path[path.length - 1]);
      if (!cur) continue;
      for (const nextId of [cur.fatherId, cur.motherId]) {
        if (!nextId || seen.has(nextId) || !byId.has(nextId)) continue;
        const nextPath = [...path, nextId];
        if (nextId === targetId) return nextPath.map(id => byId.get(id)).filter(Boolean);
        seen.add(nextId);
        queue.push(nextPath);
      }
    }
    return [byId.get(data.rootId), byId.get(targetId)].filter(Boolean);
  }

  function updateFanBreadcrumb() {
    const show = state.view === 'fan' && state.fanRootId !== data.rootId;
    fanBreadcrumb.hidden = !show;
    if (!show) return;

    const path = findAncestorPath(state.fanRootId);
    const current = path[path.length - 1];
    const currentBranchColor = (data.branches[current.branch] || data.branches.root).color;

    // Show concise trail when deep: Root › … › Parent › Current
    const items = path.length <= 4
      ? path
      : [path[0], { ellipsis: true, skipped: path.slice(1, -2) }, path[path.length - 2], current];

    let html = items.map((item, idx) => {
      const sep = idx > 0 ? '<span class="fan-crumb-sep" aria-hidden="true">›</span>' : '';
      if (item.ellipsis) {
        const titles = item.skipped.map(p => p.shortName).join(' › ');
        return `${sep}<span class="fan-crumb-sep" title="${escapeHtml(titles)}">…</span>`;
      }
      if (idx === items.length - 1) {
        return `${sep}<span class="fan-crumb-current" aria-current="location"><span class="branch-dot" style="background:${currentBranchColor}"></span><span>${escapeHtml(item.shortName)}</span></span>`;
      }
      const label = item.id === data.rootId ? 'Jytte & Lis' : item.shortName;
      return `${sep}<button type="button" class="fan-crumb-btn" data-fan-crumb="${item.id}">${escapeHtml(label)}</button>`;
    }).join('');

    html += `<button type="button" class="fan-crumb-reset" data-fan-crumb="${data.rootId}" aria-label="Vis Jytte og Lis i midten af aneviften igen">Nulstil</button>`;
    fanBreadcrumb.innerHTML = html;

    fanBreadcrumb.querySelectorAll('[data-fan-crumb]').forEach(btn => {
      btn.addEventListener('click', () => focusFanRoot(btn.dataset.fanCrumb));
    });
  }

  function focusFanRoot(personId, { switchToFan = false } = {}) {
    const p = byId.get(personId);
    if (!p) return;
    if (personId !== data.rootId && !p.fatherId && !p.motherId) {
      liveStatus.textContent = `Vi kender ikke forældrene til ${p.name}.`;
      return;
    }
    state.fanRootId = personId;
    state.hoveredId = null;
    tooltip.hidden = true;
    state.transforms.fan = { x: 0, y: 0, k: 1 };
    if (switchToFan && state.view !== 'fan') {
      switchView('fan');
    } else {
      updateFanBreadcrumb();
      render();
    }
    liveStatus.textContent = personId === data.rootId
      ? 'Aneviften viser igen Jytte og Lis'
      : `Aneviften viser aner til ${p.name}`;
  }

  // =========================================================================
  // VIEW SWITCHING & SLIDING TAB INDICATOR
  // =========================================================================
  function updateTabIndicator() {
    const activeTab = tabs.find(t => t.dataset.view === state.view);
    if (!activeTab) return;
    tabIndicator.style.width = `${activeTab.offsetWidth}px`;
    tabIndicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
  }

  function updateContextChrome() {
    const isFan = state.view === 'fan';
    const isStory = state.view === 'story';
    const isArtifacts = state.view === 'artifacts';
    const isTimeline = state.view === 'timeline';
    const isEditorial = isStory || isArtifacts || isTimeline;

    document.body.classList.toggle('is-story', isStory);
    document.body.classList.toggle('is-editorial', isEditorial);
    document.body.classList.toggle('is-archive-paper', isArtifacts || isTimeline);

    storyView.hidden = !isStory;
    artifactsView.hidden = !isArtifacts;
    timelineView.hidden = !isTimeline;

    ancestorsControl.hidden = isFan || isEditorial;
    fanControls.hidden = !isFan;
    artifactsControls.hidden = !isArtifacts;
    timelineControls.hidden = !isTimeline;
    updateFanBreadcrumb();

    if (isFan) {
      rightHint.hidden = false;
      rightHint.innerHTML = '<span class="hatch-chip" aria-hidden="true"></span><span>Fra en bog eller uafklaret</span>';
    } else {
      rightHint.hidden = true;
    }
  }

  function syncUrlHash() {
    if (state.view === 'story') return; // STORY_VIEW manages #historie/<chapter>
    const hash = state.view === 'fan' ? '' : `#${state.view}`;
    history.replaceState(null, '', hash || location.pathname + location.search);
  }

  function switchView(nextView, { skipHash = false } = {}) {
    if (state.view === nextView) return;
    if (['story', 'artifacts', 'timeline'].includes(nextView)) stopPlayback();
    state.view = nextView;
    state.hoveredId = null;
    state.hoveredPlaceId = null;
    tooltip.hidden = true;

    tabs.forEach(t => {
      const active = t.dataset.view === nextView;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    updateContextChrome();
    updateTabIndicator();
    window.STORY_VIEW.setActive(nextView === 'story');
    if (!skipHash) syncUrlHash();
    if (nextView === 'timeline') {
      requestAnimationFrame(() => window.TIMELINE_VIEW.refresh());
    }
    if (['family', 'tree', 'places', 'fan'].includes(nextView)) {
      render();
    }
  }

  // =========================================================================
  // TIMELINE PLAYBACK
  // =========================================================================
  function stopPlayback() {
    state.playing = false;
    if (rafPlay) cancelAnimationFrame(rafPlay);
    rafPlay = null;
    updateTimelineUI();
  }

  function tickPlayback(now) {
    if (!state.playing) return;
    const dt = Math.min(0.08, (now - lastTick) / 1000);
    lastTick = now;
    // 626 years in ~14 seconds (~45 years/sec)
    const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 90 : 44;
    state.year += dt * speed;
    if (state.year >= data.yearMax) {
      state.year = data.yearMax;
      render();
      stopPlayback();
      return;
    }
    render();
    rafPlay = requestAnimationFrame(tickPlayback);
  }

  function togglePlayback() {
    if (state.playing) {
      stopPlayback();
    } else {
      if (state.year >= data.yearMax - 1) {
        state.year = data.yearMin;
      }
      state.playing = true;
      lastTick = performance.now();
      updateTimelineUI();
      rafPlay = requestAnimationFrame(tickPlayback);
    }
  }

  // =========================================================================
  // PAN & ZOOM (Wheel + Drag + Single-Pointer Toolbar Buttons)
  // =========================================================================
  let dragging = false;
  let dragStart = { x: 0, y: 0, tx: 0, ty: 0 };

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('.viz-node, .viz-wedge, .viz-cluster')) return;
    dragging = true;
    svg.classList.add('is-panning');
    const t = state.transforms[state.view];
    dragStart = { x: e.clientX, y: e.clientY, tx: t.x, ty: t.y };
    svg.setPointerCapture(e.pointerId);
  });

  svg.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const t = state.transforms[state.view];
    t.x = dragStart.tx + (e.clientX - dragStart.x);
    t.y = dragStart.ty + (e.clientY - dragStart.y);
    render();
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    svg.classList.remove('is-panning');
  }

  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    applyZoom(factor, mx, my);
  }, { passive: false });

  function applyZoom(factor, cx, cy) {
    const rect = stage.getBoundingClientRect();
    const px = cx !== undefined ? cx : rect.width / 2;
    const py = cy !== undefined ? cy : rect.height / 2;
    const t = state.transforms[state.view];
    const nextK = Math.max(0.55, Math.min(8, t.k * factor));
    const ratio = nextK / t.k;
    t.x = px - (px - t.x) * ratio;
    t.y = py - (py - t.y) * ratio;
    t.k = nextK;
    render();
  }

  function resetTransform() {
    state.transforms[state.view] = { x: 0, y: 0, k: 1 };
    render();
  }

  // =========================================================================
  // SEARCH COMMAND PALETTE
  // =========================================================================
  function renderSearchList(query) {
    const q = query.trim().toLowerCase();
    const matches = (!q
      ? data.people.filter(p => p.deed || p.gen <= 4 || (p.scans && p.scans.length >= 2))
      : data.people
          .map(p => {
            const nameL = p.name.toLowerCase();
            const pl = p.placeId ? data.places[p.placeId] : null;
            const placeL = pl ? `${pl.name} ${pl.region} ${pl.country}`.toLowerCase() : '';
            const roleL = (p.role || '').toLowerCase();
            const hay = [nameL, roleL, p.birthDisplay, p.deathDisplay, p.notes, p.deed, ...(p.findings || []).map(f => f.text), `gen ${p.gen}`, `grad ${p.grade}`, `generation ${p.gen}`, gradeLabel(p.grade), relationToRoot(p), placeL].join(' ').toLowerCase();
            if (!hay.includes(q)) return null;
            const score = nameL.startsWith(q) ? 4 : nameL.includes(q) ? 3 : (placeL.includes(q) || roleL.includes(q)) ? 2 : 1;
            return { p, score };
          })
          .filter(Boolean)
          .sort((a, b) => b.score - a.score || a.p.gen - b.p.gen)
          .map(x => x.p)
    ).slice(0, 30);

    searchActiveIndex = 0;

    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-empty">Ingen personer eller sogne matcher »${escapeHtml(query)}«.</div>`;
      return;
    }

    searchResults.innerHTML = matches.map((p, idx) => {
      const col = (data.branches[p.branch] || data.branches.root).color;
      const pl = p.placeId ? data.places[p.placeId] : null;
      const meta = [p.birthDisplay, pl ? pl.name : null].filter(Boolean).join(', ');
      return `
        <button type="button" class="search-result-btn${idx === 0 ? ' is-active' : ''}" role="option" aria-selected="${idx === 0}" data-person-id="${p.id}">
          <span class="search-result-left">
            <span class="branch-dot" style="background:${col}"></span>
            <span style="min-width:0">
              <div class="search-result-name">${escapeHtml(p.name)}</div>
              <div class="search-result-meta">${escapeHtml(meta || p.role || '')}</div>
            </span>
          </span>
          <span style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0">
            ${p.grade !== 'A' ? `<span class="gps-badge gps-${p.grade}">${p.grade}</span>` : ''}
            <span class="relation-tag">${p.gen}. generation</span>
          </span>
        </button>
      `;
    }).join('');

    searchResults.querySelectorAll('.search-result-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.personId;
        searchDialog.close();
        if (state.year < (byId.get(pid)?.birthYear || 0)) {
          state.year = data.yearMax;
        }
        if (!byId.get(pid)?.ancestor && state.ancestorsOnly) {
          state.ancestorsOnly = false;
          ancestorsOnlyCheckbox.checked = false;
          buildHistogram();
        }
        openPersonDrawer(pid);
      });
    });
  }

  function openSearch() {
    searchInput.value = '';
    renderSearchList('');
    searchDialog.showModal();
    searchInput.focus();
  }

  // =========================================================================
  // EVENT WIRING
  // =========================================================================
  tabs.forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));

  ancestorsOnlyCheckbox.addEventListener('change', () => {
    state.ancestorsOnly = ancestorsOnlyCheckbox.checked;
    updateContextChrome();
    buildHistogram();
    render();
  });

  fanDepthSelect.addEventListener('change', () => {
    state.fanDepth = Number(fanDepthSelect.value);
    render();
  });

  fanLayoutBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.fanLayout;
      if (state.fanLayout === mode) return;
      state.fanLayout = mode;
      fanLayoutBtns.forEach(b => {
        const active = b.dataset.fanLayout === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      liveStatus.textContent = mode === 'compact'
        ? 'Aneviften vises med tilpassede felter'
        : 'Aneviften vises med lige store felter i hvert led';
      render();
    });
  });

  artifactsModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.artifactsMode;
      artifactsModeBtns.forEach(b => {
        const active = b.dataset.artifactsMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      window.ARTIFACTS_VIEW.setMode(mode);
      liveStatus.textContent = mode === 'gallery' ? 'Arkivet vises som galleri' : 'Arkivet vises som liste';
    });
  });

  timelineModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.timelineMode;
      timelineModeBtns.forEach(b => {
        const active = b.dataset.timelineMode === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      window.TIMELINE_VIEW.setMode(mode);
      liveStatus.textContent = mode === 'stories' ? 'Tidslinjen viser udvalgte fortællinger' : 'Tidslinjen viser alle begivenheder';
    });
  });

  playBtn.addEventListener('click', togglePlayback);

  yearSlider.addEventListener('input', () => {
    state.year = Number(yearSlider.value);
    stopPlayback();
    render();
  });

  resetYearBtn.addEventListener('click', () => {
    stopPlayback();
    state.year = data.yearMax;
    render();
  });

  branchPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const b = pill.dataset.branch;
      state.branchFilter = state.branchFilter === b ? null : b;
      branchPills.forEach(el => {
        const active = state.branchFilter === el.dataset.branch;
        el.classList.toggle('is-selected', active);
        el.classList.toggle('is-unselected', Boolean(state.branchFilter) && !active);
        el.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  });

  legendBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = legendPopover.hidden;
    legendPopover.hidden = !opening;
    legendBtn.setAttribute('aria-expanded', String(opening));
  });

  document.addEventListener('click', (e) => {
    if (!legendPopover.hidden && !legendPopover.contains(e.target) && e.target !== legendBtn) {
      legendPopover.hidden = true;
      legendBtn.setAttribute('aria-expanded', 'false');
    }
  });

  zoomInBtn.addEventListener('click', () => applyZoom(1.28));
  zoomOutBtn.addEventListener('click', () => applyZoom(1 / 1.28));
  zoomResetBtn.addEventListener('click', resetTransform);

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  closeDrawerBtn.addEventListener('click', closeDrawer);
  searchBtn.addEventListener('click', openSearch);
  closeSearchBtn.addEventListener('click', () => searchDialog.close());

  searchDialog.addEventListener('click', (e) => {
    if (e.target === searchDialog) searchDialog.close();
  });

  searchInput.addEventListener('input', () => renderSearchList(searchInput.value));
  searchInput.addEventListener('keydown', (e) => {
    const items = Array.from(searchResults.querySelectorAll('.search-result-btn'));
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      searchActiveIndex = (searchActiveIndex + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      searchActiveIndex = (searchActiveIndex - 1 + items.length) % items.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      items[searchActiveIndex]?.click();
      return;
    } else {
      return;
    }
    items.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === searchActiveIndex);
      el.setAttribute('aria-selected', String(idx === searchActiveIndex));
    });
    items[searchActiveIndex]?.scrollIntoView({ block: 'nearest' });
  });

  // Global keyboard shortcuts (/, Cmd+K, Esc, 1-4 views, Space play/pause)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
      return;
    }
    const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
    if (e.key === 'Escape') {
      if (!legendPopover.hidden) {
        legendPopover.hidden = true;
        legendBtn.setAttribute('aria-expanded', 'false');
      } else if (!detailDrawer.hidden && !searchDialog.open && !artifactDialog?.open) {
        closeDrawer();
      }
      return;
    }
    if (inField || searchDialog.open || artifactDialog?.open) return;
    if (e.key === '/') {
      e.preventDefault();
      openSearch();
    } else if (e.key === '1') switchView('family');
    else if (e.key === '2') switchView('tree');
    else if (e.key === '3') switchView('places');
    else if (e.key === '4') switchView('fan');
    else if (e.key === '5') switchView('artifacts');
    else if (e.key === '6') switchView('timeline');
    else if (e.key === '7') switchView('story');
    else if (['story', 'artifacts', 'timeline'].includes(state.view)) return;
    else if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') {
      e.preventDefault();
      togglePlayback();
    }
  });

  // Resize observer
  const ro = new ResizeObserver(() => {
    updateTabIndicator();
    render();
  });
  ro.observe(stage);

  // Written family story (Danish), Artifacts Gallery/Inspector, & Scrollable Timeline
  window.ARTIFACTS_VIEW.mount(artifactsView, {
    data,
    openPerson: openPersonDrawer
  });

  window.TIMELINE_VIEW.mount(timelineView, {
    data,
    openPerson: openPersonDrawer,
    openArtifact: openScanLightbox
  });

  window.STORY_VIEW.mount(storyView, {
    data,
    openPerson: openPersonDrawer,
    openImage: openScanLightbox,
    show: () => switchView('story')
  });

  const initialHash = location.hash.replace(/^#/, '');
  if (['family', 'tree', 'places', 'fan', 'artifacts', 'timeline'].includes(initialHash)) {
    switchView(initialHash, { skipHash: true });
  }

  // Initial boot
  updateContextChrome();
  buildHistogram();
  requestAnimationFrame(() => {
    updateTabIndicator();
    if (['family', 'tree', 'places', 'fan'].includes(state.view)) render();
  });
})();
