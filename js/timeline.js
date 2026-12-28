/**
 * Scrollable Archival Timeline View (Stories + All Events)
 * Modeled after a clean editorial chronological scroll: large serif years,
 * vertical hairline spine, clickable archival thumbnails, narrative cards,
 * monogrammed people chips, and a floating era jump rail.
 */
window.TIMELINE_VIEW = (() => {
  let root = null;
  let app = null;
  let byId = new Map();
  let mode = 'stories'; // 'stories' | 'all'
  let branchFilter = null;
  let eventTypeFilter = 'all'; // 'all' | 'birth' | 'death' | 'deed'
  let eventsExpanded = false;
  let allEventsCache = null;

  const ERA_TICKS = [1400, 1600, 1700, 1750, 1800, 1850, 1900, 1950, 2000];

  const escapeHtml = (str) => String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  // [[person-id|Navn]] becomes a subtle clickable inline link opening the person drawer
  const prose = (str) => escapeHtml(str).replace(
    /\[\[([^|\]]+)\|([^\]]+)\]\]/g,
    (_, id, label) => `<button type="button" class="tl-inline-person" data-tl-person="${escapeHtml(id)}">${label}</button>`
  );

  function initialsOf(name) {
    const clean = String(name || '').replace(/[()“”"]/g, '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function branchInfo(branchId) {
    return app.data.branches[branchId] || app.data.branches.root;
  }

  function buildAllEvents() {
    if (allEventsCache) return allEventsCache;
    const events = [];
    for (const p of app.data.people) {
      const place = p.placeId ? app.data.places[p.placeId] : null;
      const placeName = place ? `${place.name}, ${place.region}` : '';
      const leadScan = p.scans && p.scans.length ? p.scans[0].file : null;

      if (p.birthYear && !p.birthYearEstimated) {
        events.push({
          id: `b_${p.id}`,
          year: p.birthYear,
          dateLabel: p.birthDisplay || String(p.birthYear),
          type: 'birth',
          typeLabel: 'Fødsel',
          branch: p.branch,
          grade: p.grade,
          title: `${p.name} bliver født`,
          place: placeName,
          detail: p.role || p.notes || '',
          peopleIds: [p.id],
          artifactFile: leadScan
        });
      }

      if (p.deed) {
        const yMatch = p.deed.match(/\b(1[4-9]\d{2}|20\d{2})\b/);
        const deedYear = yMatch ? Number(yMatch[1]) : (p.birthYear ? p.birthYear + 30 : 1700);
        events.push({
          id: `h_${p.id}`,
          year: deedYear,
          dateLabel: yMatch ? yMatch[1] : (p.birthDisplay || String(deedYear)),
          type: 'deed',
          typeLabel: 'Historisk note',
          branch: p.branch,
          grade: p.grade,
          title: p.name,
          place: placeName,
          detail: p.deed,
          peopleIds: [p.id],
          artifactFile: leadScan
        });
      }

      if (p.deathYear) {
        const deathScan = (p.scans || []).find(s => /død|begrav|bisætt|dødsannonce|death|burial|obituary|D_/i.test(s.label + s.file))?.file || leadScan;
        events.push({
          id: `d_${p.id}`,
          year: p.deathYear,
          dateLabel: p.deathDisplay || String(p.deathYear),
          type: 'death',
          typeLabel: 'Dødsfald',
          branch: p.branch,
          grade: p.grade,
          title: `${p.name} dør`,
          place: placeName,
          detail: p.role || (p.birthYear ? `Født ${p.birthDisplay || p.birthYear}` : ''),
          peopleIds: [p.id],
          artifactFile: deathScan
        });
      }
    }
    events.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'da-DK'));
    allEventsCache = events;
    return events;
  }

  function peopleRowHtml(peopleIds) {
    const people = peopleIds.map(id => byId.get(id)).filter(Boolean);
    if (!people.length) return '';
    const badges = people.slice(0, 4).map(p => {
      const b = branchInfo(p.branch);
      return `<span class="tl-monogram" style="background:${b.pastel || '#eceef1'};color:${b.color === '#111315' ? '#111315' : b.color}" aria-hidden="true">${escapeHtml(initialsOf(p.shortName || p.name))}</span>`;
    }).join('');
    const names = people.map(p =>
      `<button type="button" class="tl-person-link" data-tl-person="${p.id}">${escapeHtml(p.name)}</button>`
    ).join('<span class="tl-comma">, </span>');
    return `
      <div class="tl-people-row">
        <span class="tl-monograms">${badges}</span>
        <span class="tl-people-names">${names}</span>
      </div>
    `;
  }

  function renderStories() {
    const stories = window.ARCHIVE_DATA.TIMELINE_STORIES.filter(s => !branchFilter || s.branch === branchFilter || s.branch === 'root');
    if (!stories.length) {
      return '<div class="archive-empty">Der er ingen fortællinger om denne slægtsgren.</div>';
    }
    return `
      <div class="tl-stream tl-stream-stories">
        ${stories.map(s => {
          const b = branchInfo(s.branch);
          const thumb = s.thumb || s.artifactFile;
          return `
            <article class="tl-row" data-year="${s.year}">
              <div class="tl-year-col">
                <span class="tl-year">${escapeHtml(s.yearDisplay)}</span>
              </div>
              <div class="tl-axis-col">
                <span class="tl-dot" style="background:${b.color}" aria-hidden="true"></span>
                ${thumb ? `
                  <button type="button" class="tl-thumb-btn" data-tl-artifact="${escapeHtml(s.artifactFile || thumb)}" data-tl-caption="${escapeHtml(s.title)}" aria-label="Se kilden til ${escapeHtml(s.title)}">
                    <img src="${escapeHtml(thumb)}" alt="${escapeHtml(s.title)}" loading="lazy" />
                  </button>
                ` : '<div class="tl-thumb-spacer" aria-hidden="true"></div>'}
              </div>
              <div class="tl-content-col">
                <h2 class="tl-title">${escapeHtml(s.title)}</h2>
                ${(s.paragraphs || (s.body ? [s.body] : [])).map(p => `<p class="tl-body">${prose(p)}</p>`).join('')}
                ${s.quote ? `
                  <blockquote class="tl-quote">
                    <p>${escapeHtml(s.quote.text)}</p>
                    ${s.quote.by ? `<footer>- ${escapeHtml(s.quote.by)}</footer>` : ''}
                  </blockquote>
                ` : ''}
                ${s.photos && s.photos.length ? `
                  <div class="tl-photo-strip">
                    ${s.photos.map(ph => `
                      <figure class="tl-photo-card">
                        <button type="button" class="tl-photo-btn" data-tl-artifact="${escapeHtml(ph.full || ph.src)}" data-tl-caption="${escapeHtml(ph.caption || ph.alt || s.title)}" aria-label="Vis stort: ${escapeHtml(ph.caption || ph.alt || s.title)}">
                          <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.alt || ph.caption || '')}" loading="lazy" />
                        </button>
                        ${ph.caption ? `<figcaption>${escapeHtml(ph.caption)}</figcaption>` : ''}
                      </figure>
                    `).join('')}
                  </div>
                ` : ''}
                ${peopleRowHtml(s.peopleIds)}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderAllEvents() {
    const allMatching = buildAllEvents().filter(ev => {
      if (branchFilter && ev.branch !== branchFilter && ev.branch !== 'root') return false;
      if (eventTypeFilter !== 'all' && ev.type !== eventTypeFilter) return false;
      return true;
    });
    if (!allMatching.length) {
      return '<div class="archive-empty">Ingen begivenheder passer til de valgte filtre.</div>';
    }

    const INITIAL_CAP = 80;
    const events = eventsExpanded ? allMatching : allMatching.slice(0, INITIAL_CAP);
    const remaining = allMatching.length - events.length;

    // Group events by year
    const byYear = [];
    for (const ev of events) {
      const last = byYear[byYear.length - 1];
      if (last && last.year === ev.year) last.items.push(ev);
      else byYear.push({ year: ev.year, items: [ev] });
    }

    return `
      <div class="tl-stream tl-stream-events">
        ${byYear.map(group => {
          const leadBranch = branchInfo(group.items[0].branch);
          return `
            <section class="tl-row tl-year-group" data-year="${group.year}">
              <div class="tl-year-col">
                <span class="tl-year">${group.year}</span>
              </div>
              <div class="tl-axis-col tl-axis-compact">
                <span class="tl-dot" style="background:${leadBranch.color}" aria-hidden="true"></span>
              </div>
              <div class="tl-content-col tl-events-list">
                ${group.items.map(ev => {
                  const b = branchInfo(ev.branch);
                  return `
                    <div class="tl-event-card">
                      <div class="tl-event-main">
                        <div class="tl-event-meta">
                          <span class="branch-dot" style="background:${b.color}"></span>
                          <span class="tl-event-type">${escapeHtml(ev.typeLabel)}</span>
                          <span class="tl-event-date">${escapeHtml(ev.dateLabel)}</span>
                          ${ev.place ? `<span class="tl-event-place">${escapeHtml(ev.place)}</span>` : ''}
                          ${ev.grade !== 'A' ? `<span class="gps-badge gps-${ev.grade}">${ev.grade}</span>` : ''}
                        </div>
                        <div class="tl-event-title">
                          <button type="button" class="tl-event-person-btn" data-tl-person="${ev.peopleIds[0]}">${escapeHtml(ev.title)}</button>
                        </div>
                        ${ev.detail ? `<p class="tl-event-detail">${escapeHtml(ev.detail)}</p>` : ''}
                      </div>
                      ${ev.artifactFile ? `
                        <button type="button" class="tl-mini-thumb" data-tl-artifact="${escapeHtml(ev.artifactFile)}" data-tl-caption="${escapeHtml(ev.title)}" aria-label="Se skanningen for ${escapeHtml(ev.title)}">
                          <img src="${escapeHtml(ev.artifactFile)}" alt="" loading="lazy" />
                        </button>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>
      ${remaining > 0 ? `
        <div class="tl-show-more-wrap">
          <button type="button" class="tl-show-more-btn" id="tlShowMoreBtn">Vis alle ${allMatching.length} begivenheder</button>
        </div>
      ` : ''}
    `;
  }

  function updateActiveEra() {
    if (!root || root.hidden || root.clientHeight === 0) return;
    const rows = root.querySelectorAll('.tl-row[data-year]');
    if (!rows.length) return;
    const refTop = root.getBoundingClientRect().top + 140;
    let activeYear = Number(rows[0].dataset.year);
    for (const r of rows) {
      if (r.getBoundingClientRect().top <= refTop) {
        activeYear = Number(r.dataset.year);
      } else {
        break;
      }
    }
    let bestTick = ERA_TICKS[0];
    for (const t of ERA_TICKS) {
      if (t <= activeYear) bestTick = t;
    }
    root.querySelectorAll('[data-era-tick]').forEach(btn => {
      const on = Number(btn.dataset.eraTick) === bestTick;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-current', on ? 'true' : 'false');
    });
  }

  function jumpToEra(eraYear) {
    if (!root) return;
    if (mode === 'all' && !eventsExpanded) {
      eventsExpanded = true;
      render();
    }
    const rows = Array.from(root.querySelectorAll('.tl-row[data-year]'));
    const target = rows.find(r => Number(r.dataset.year) >= eraYear) || rows[rows.length - 1];
    if (target) {
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function render() {
    if (!root) return;
    const branches = ['larsen', 'schjonnemann', 'horlyk', 'jensen'];
    const totalCount = mode === 'stories'
      ? window.ARCHIVE_DATA.TIMELINE_STORIES.filter(s => !branchFilter || s.branch === branchFilter || s.branch === 'root').length
      : buildAllEvents().filter(ev => (!branchFilter || ev.branch === branchFilter || ev.branch === 'root') && (eventTypeFilter === 'all' || ev.type === eventTypeFilter)).length;

    root.innerHTML = `
      <div class="tl-shell">
        <div class="tl-toolbar">
          <div class="archive-branch-row" role="group" aria-label="Filtrér tidslinjen efter slægtsgren">
            <button type="button" class="archive-chip${!branchFilter ? ' is-active' : ''}" data-tl-branch="" aria-pressed="${!branchFilter}">Alle</button>
            ${branches.map(b => {
              const info = app.data.branches[b];
              const active = branchFilter === b;
              return `
                <button type="button" class="branch-pill${active ? ' is-selected' : branchFilter ? ' is-unselected' : ''}" data-tl-branch="${b}" aria-pressed="${active}">
                  <span class="branch-dot" style="background:${info.color}"></span>
                  <span>${escapeHtml(info.short || info.label)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${mode === 'all' ? `
            <div class="tl-toolbar-right">
              <div class="archive-filter-row" role="group" aria-label="Filtrér efter begivenhed">
                ${[
                  { id: 'all', label: 'Alle' },
                  { id: 'birth', label: 'Fødsler' },
                  { id: 'deed', label: 'Noter' },
                  { id: 'death', label: 'Dødsfald' }
                ].map(t => `
                  <button type="button" class="archive-chip${eventTypeFilter === t.id ? ' is-active' : ''}" data-tl-type="${t.id}" aria-pressed="${eventTypeFilter === t.id}">${t.label}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <div class="tl-canvas">
          ${mode === 'stories' ? renderStories() : renderAllEvents()}
        </div>

        <nav class="tl-era-rail" aria-label="Gå til århundrede">
          ${ERA_TICKS.map(yr => `
            <button type="button" class="tl-era-btn" data-era-tick="${yr}">${yr}</button>
          `).join('')}
        </nav>
      </div>
    `;

    root.querySelectorAll('[data-tl-branch]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = btn.dataset.tlBranch || null;
        branchFilter = branchFilter === b ? null : b;
        render();
      });
    });

    root.querySelectorAll('[data-tl-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        eventTypeFilter = btn.dataset.tlType;
        render();
      });
    });

    root.querySelectorAll('[data-tl-person]').forEach(btn => {
      btn.addEventListener('click', () => app.openPerson(btn.dataset.tlPerson));
    });

    root.querySelectorAll('[data-tl-artifact]').forEach(btn => {
      btn.addEventListener('click', () => app.openArtifact(btn.dataset.tlArtifact, btn.dataset.tlCaption));
    });

    root.querySelectorAll('[data-era-tick]').forEach(btn => {
      btn.addEventListener('click', () => jumpToEra(Number(btn.dataset.eraTick)));
    });

    root.querySelector('#tlShowMoreBtn')?.addEventListener('click', () => {
      eventsExpanded = true;
      render();
    });

    updateActiveEra();
  }

  function setMode(nextMode) {
    if (mode === nextMode) return;
    mode = nextMode;
    render();
    if (root) root.scrollTop = 0;
  }

  function mount(containerEl, appApi) {
    root = containerEl;
    app = appApi;
    byId = new Map(app.data.people.map(p => [p.id, p]));
    root.addEventListener('scroll', updateActiveEra, { passive: true });
    render();
  }

  return {
    mount,
    setMode,
    refresh: updateActiveEra
  };
})();
