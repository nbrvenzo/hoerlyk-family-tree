/**
 * Four Gallery-Grade Genealogy Visualization Engines:
 *   1. renderFan     - Semi-circular pedigree fan chart (Leque)
 *   2. renderTree    - Botanical upward-growing tree (Árvore)
 *   3. renderFamily  - Concentric radial constellation (Família)
 *   4. renderPlaces  - Natural Earth editorial map with multi-branch rings (Lugares)
 */
window.VIZ_ENGINES = (() => {
  const NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs = {}, text = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) node.setAttribute(k, String(v));
    }
    if (text !== null) node.textContent = text;
    return node;
  }

  function ordinal(n) {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function dashForGrade(grade) {
    if (grade === 'B') return '5.5 3.5';
    if (grade === 'C') return '2.2 3.2';
    if (grade === 'D') return '1.4 3.4';
    return null;
  }

  function addSharedDefs(svg) {
    const defs = el('defs');

    // Diagonal hatch pattern for "In research" / [D] or [C] leads
    const hatch = el('pattern', {
      id: 'hatchPattern',
      width: 7,
      height: 7,
      patternUnits: 'userSpaceOnUse',
      patternTransform: 'rotate(45)'
    });
    hatch.appendChild(el('line', {
      x1: 0, y1: 0, x2: 0, y2: 7,
      stroke: 'rgba(17, 19, 21, 0.16)',
      'stroke-width': 1.3
    }));
    defs.appendChild(hatch);

    // Subtle soft shadow for map cluster badges
    const shadow = el('filter', { id: 'mapBadgeShadow', x: '-30%', y: '-30%', width: '160%', height: '160%' });
    shadow.appendChild(el('feDropShadow', {
      dx: 0, dy: 1.5, stdDeviation: 2.2,
      'flood-color': '#111315', 'flood-opacity': '0.10'
    }));
    defs.appendChild(shadow);

    svg.appendChild(defs);
  }

  /**
   * Compute full set of ancestors & descendants of a given person ID
   * so hovering/selecting highlights the exact bloodline path.
   */
  function getLineageSet(startId, byId, childrenMap) {
    const set = new Set([startId]);
    const up = [startId];
    while (up.length) {
      const cur = byId.get(up.pop());
      if (!cur) continue;
      if (cur.fatherId && !set.has(cur.fatherId)) {
        set.add(cur.fatherId);
        up.push(cur.fatherId);
      }
      if (cur.motherId && !set.has(cur.motherId)) {
        set.add(cur.motherId);
        up.push(cur.motherId);
      }
    }
    const down = [startId];
    while (down.length) {
      const id = down.pop();
      const kids = childrenMap.get(id) || [];
      for (const k of kids) {
        if (!set.has(k)) {
          set.add(k);
          down.push(k);
        }
      }
    }
    return set;
  }

  function isVisibleByFilters(person, state) {
    if (state.ancestorsOnly && !person.ancestor) return false;
    if (person.birthYear && person.birthYear > state.year) return false;
    return true;
  }

  function matchesBranchFilter(person, state) {
    if (!state.branchFilter) return true;
    if (person.branch === 'root') return true;
    return person.branch === state.branchFilter;
  }

  // Blend branch pastel slightly lighter with deeper generation
  function wedgeFillColor(branch, gen, data) {
    const b = data.branches[branch] || data.branches.root;
    const baseHex = b.pastel || '#E5E7EB';
    const r = parseInt(baseHex.slice(1, 3), 16);
    const g = parseInt(baseHex.slice(3, 5), 16);
    const bl = parseInt(baseHex.slice(5, 7), 16);
    // Gentle progression toward crisp white on outer generations
    const t = Math.min(0.46, Math.max(0, (gen - 3) * 0.036));
    const mr = Math.round(r + (255 - r) * t);
    const mg = Math.round(g + (255 - g) * t);
    const mb = Math.round(bl + (255 - bl) * t);
    return `rgb(${mr}, ${mg}, ${mb})`;
  }

  function polar(cx, cy, r, angleRad) {
    return [cx + r * Math.cos(angleRad), cy + r * Math.sin(angleRad)];
  }

  function annularSectorPath(cx, cy, r0, r1, a0, a1) {
    const [x0, y0] = polar(cx, cy, r1, a0);
    const [x1, y1] = polar(cx, cy, r1, a1);
    const [x2, y2] = polar(cx, cy, r0, a1);
    const [x3, y3] = polar(cx, cy, r0, a0);
    const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
    return [
      `M ${x0.toFixed(2)} ${y0.toFixed(2)}`,
      `A ${r1.toFixed(2)} ${r1.toFixed(2)} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `L ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `A ${r0.toFixed(2)} ${r0.toFixed(2)} 0 ${large} 0 ${x3.toFixed(2)} ${y3.toFixed(2)}`,
      'Z'
    ].join(' ');
  }

  // =========================================================================
  // VIEW 1: FAN CHART (LEQUE)
  // =========================================================================
  function renderFan(svg, ctx) {
    const { data, byId, childrenMap, state, width, height, transform, callbacks } = ctx;
    svg.innerHTML = '';
    addSharedDefs(svg);

    const gViewport = el('g', {
      transform: `translate(${transform.x.toFixed(1)}, ${transform.y.toFixed(1)}) scale(${transform.k.toFixed(4)})`
    });
    svg.appendChild(gViewport);

    const focusRootId = state.fanRootId && byId.has(state.fanRootId) ? state.fanRootId : data.rootId;
    const rootPerson = byId.get(focusRootId);
    const isDrilledDown = focusRootId !== data.rootId;
    const isCompact = (state.fanLayout || 'compact') === 'compact';
    const maxDepthLimit = Math.max(1, Math.min((state.fanDepth || 15) - 1, 14));

    // Measure actual reachable depth under focusRootId so drilling down fills the entire 180° semicircle
    function getMaxRing(personId, ring) {
      const p = byId.get(personId);
      if (!p || ring >= maxDepthLimit) return ring;
      let best = ring;
      if (p.fatherId && byId.has(p.fatherId)) best = Math.max(best, getMaxRing(p.fatherId, ring + 1));
      if (p.motherId && byId.has(p.motherId)) best = Math.max(best, getMaxRing(p.motherId, ring + 1));
      return best;
    }
    const maxReachable = Math.max(
      1,
      rootPerson.fatherId && byId.has(rootPerson.fatherId) ? getMaxRing(rootPerson.fatherId, 1) : 0,
      rootPerson.motherId && byId.has(rootPerson.motherId) ? getMaxRing(rootPerson.motherId, 1) : 0
    );
    const maxDepth = Math.min(maxDepthLimit, maxReachable);

    const marginBottom = 104;
    const marginTop = isDrilledDown ? 54 : 22;
    const maxR = Math.max(120, Math.min((width - 64) / 2, height - marginBottom - marginTop));
    const cx = width / 2;
    const cy = Math.min(height - marginBottom, marginTop + maxR + 8);
    const hubR = Math.max(28, Math.min(isDrilledDown ? 42 : 34, maxR * 0.095));

    // Soft pale 180° semicircular architectural backdrop
    gViewport.appendChild(el('path', {
      d: annularSectorPath(cx, cy, hubR, maxR, Math.PI, Math.PI * 2),
      fill: '#f6f7f8',
      stroke: 'none'
    }));

    // Compute tapered ring radii: balanced rings for shallow/focused fans, spacious outer rings in Compact mode
    const weights = [];
    for (let ring = 1; ring <= maxDepth; ring++) {
      if (maxDepth <= 6) weights.push(1.15);
      else if (ring <= 2) weights.push(1.42);
      else if (ring <= 5) weights.push(1.26);
      else if (ring <= 9) weights.push(1.08);
      else weights.push(isCompact ? 0.88 : 0.68);
    }
    const totalW = weights.reduce((a, b) => a + b, 0);
    const ringBounds = [hubR];
    let acc = hubR;
    for (const w of weights) {
      acc += ((maxR - hubR) * w) / totalW;
      ringBounds.push(acc);
    }

    // Memoized leaf weights for Compact (leaf-weighted) layout (structure-based so timeline stays steady)
    const weightMemo = new Map();
    function weightOf(personId, ring) {
      const key = `${personId}:${ring}`;
      if (weightMemo.has(key)) return weightMemo.get(key);
      const p = byId.get(personId);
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

    // Build recursive pedigree slots: slot = { person, ring, a0, a1, branch }
    const slots = [];
    const activeLineage = state.hoveredId
      ? getLineageSet(state.hoveredId, byId, childrenMap)
      : state.selectedId
      ? getLineageSet(state.selectedId, byId, childrenMap)
      : null;

    function visit(personId, ring, a0, a1, fallbackBranch) {
      const p = byId.get(personId);
      if (!p || ring > maxDepth) return;
      const visible = !p.birthYear || p.birthYear <= state.year;
      const br = p.branch === 'root' ? fallbackBranch : p.branch;
      if (visible) {
        slots.push({ person: p, ring, a0, a1, branch: br });
      }
      if (ring < maxDepth) {
        const hasF = Boolean(p.fatherId && byId.has(p.fatherId));
        const hasM = Boolean(p.motherId && byId.has(p.motherId));
        if (isCompact) {
          const fW = hasF ? weightOf(p.fatherId, ring + 1) : 0;
          const mW = hasM ? weightOf(p.motherId, ring + 1) : 0;
          if (fW > 0 && mW > 0) {
            const split = a0 + ((a1 - a0) * fW) / (fW + mW);
            visit(p.fatherId, ring + 1, a0, split, br);
            visit(p.motherId, ring + 1, split, a1, br);
          } else if (fW > 0) {
            visit(p.fatherId, ring + 1, a0, a1, br);
          } else if (mW > 0) {
            visit(p.motherId, ring + 1, a0, a1, br);
          }
        } else {
          const mid = (a0 + a1) / 2;
          if (hasF) visit(p.fatherId, ring + 1, a0, mid, br);
          if (hasM) visit(p.motherId, ring + 1, mid, a1, br);
        }
      }
    }

    // Root sits in center hub; allocate 180° across father & mother
    const rootHasF = Boolean(rootPerson.fatherId && byId.has(rootPerson.fatherId));
    const rootHasM = Boolean(rootPerson.motherId && byId.has(rootPerson.motherId));
    const fatherFallback = rootPerson.branch === 'root' ? 'larsen' : rootPerson.branch;
    const motherFallback = rootPerson.branch === 'root' ? 'horlyk' : rootPerson.branch;
    if (isCompact) {
      const fW = rootHasF ? weightOf(rootPerson.fatherId, 1) : 0;
      const mW = rootHasM ? weightOf(rootPerson.motherId, 1) : 0;
      if (fW > 0 && mW > 0) {
        const split = Math.PI + (Math.PI * fW) / (fW + mW);
        visit(rootPerson.fatherId, 1, Math.PI, split, fatherFallback);
        visit(rootPerson.motherId, 1, split, Math.PI * 2, motherFallback);
      } else if (fW > 0) {
        visit(rootPerson.fatherId, 1, Math.PI, Math.PI * 2, fatherFallback);
      } else if (mW > 0) {
        visit(rootPerson.motherId, 1, Math.PI, Math.PI * 2, motherFallback);
      }
    } else {
      if (rootHasF) visit(rootPerson.fatherId, 1, Math.PI, Math.PI * 1.5, fatherFallback);
      if (rootHasM) visit(rootPerson.motherId, 1, Math.PI * 1.5, Math.PI * 2, motherFallback);
    }

    // Compute non-overlapping expanded hit-target bounds per ring for ultra-narrow Strict-mode wedges
    const slotsByRing = new Map();
    for (const s of slots) {
      if (!slotsByRing.has(s.ring)) slotsByRing.set(s.ring, []);
      slotsByRing.get(s.ring).push(s);
    }
    for (const ringSlots of slotsByRing.values()) {
      ringSlots.sort((a, b) => a.a0 - b.a0);
      for (let i = 0; i < ringSlots.length; i++) {
        const s = ringSlots[i];
        const r0 = ringBounds[s.ring - 1];
        const r1 = ringBounds[s.ring];
        const midR = (r0 + r1) / 2;
        const screenArc = midR * (s.a1 - s.a0) * transform.k;
        if (screenArc < 16) {
          const wantPadRad = ((16 - screenArc) / 2) / (midR * transform.k);
          const prevEnd = i > 0 ? ringSlots[i - 1].a1 : Math.PI;
          const nextStart = i < ringSlots.length - 1 ? ringSlots[i + 1].a0 : Math.PI * 2;
          const leftPad = Math.min(wantPadRad, Math.max(0, (s.a0 - prevEnd) * 0.46));
          const rightPad = Math.min(wantPadRad, Math.max(0, (nextStart - s.a1) * 0.46));
          if (leftPad > 0.0005 || rightPad > 0.0005) {
            s.hitA0 = s.a0 - leftPad;
            s.hitA1 = s.a1 + rightPad;
          }
        }
      }
    }

    const invK = 1 / Math.max(0.6, Math.pow(transform.k, 0.72));
    const gWedges = el('g', { class: 'fan-wedges-layer' });
    const gSelectionOverlay = el('g', { class: 'fan-selection-layer', 'pointer-events': 'none' });
    const gFocusOverlay = el('g', { class: 'fan-focus-layer', 'pointer-events': 'none' });
    gViewport.appendChild(gWedges);
    gViewport.appendChild(gSelectionOverlay);
    gViewport.appendChild(gFocusOverlay);

    function renderArcHighlight(container, pathD, fill, p, s, r0, r1, strokeColor) {
      const midR = (r0 + r1) / 2;
      const midA = (s.a0 + s.a1) / 2;
      const screenArc = midR * (s.a1 - s.a0) * transform.k;
      const haloW = Math.min(5.2, Math.max(3.2, 4.6 * invK));
      const ringW = Math.min(3.0, Math.max(1.8, 2.6 * invK));

      // Outer white knockout halo + dark outer ring, then crisp fill on top so thin wedges are NEVER swallowed!
      container.appendChild(el('path', {
        d: pathD,
        fill: 'none',
        stroke: '#ffffff',
        'stroke-width': haloW.toFixed(2),
        'stroke-linejoin': 'round'
      }));
      container.appendChild(el('path', {
        d: pathD,
        fill: 'none',
        stroke: strokeColor,
        'stroke-width': ringW.toFixed(2),
        'stroke-linejoin': 'round'
      }));
      if (fill) {
        container.appendChild(el('path', {
          d: pathD,
          fill,
          stroke: 'none'
        }));
        if (p.grade === 'D' || p.grade === 'C') {
          container.appendChild(el('path', {
            d: pathD,
            fill: 'url(#hatchPattern)',
            opacity: p.grade === 'D' ? 0.95 : 0.42
          }));
        }
      }
      // In Strict mode, add a tiny aligned outer dot beacon when the needle is narrower than 3.5px
      if (screenArc < 3.5) {
        const [bx, by] = polar(cx, cy, r1 + 5.5 * invK, midA);
        container.appendChild(el('circle', {
          cx: bx.toFixed(2),
          cy: by.toFixed(2),
          r: (3.2 * invK).toFixed(2),
          fill: strokeColor,
          stroke: '#ffffff',
          'stroke-width': (1.4 * invK).toFixed(2)
        }));
      }
    }

    function appendWedgeLabel(container, p, s, r0, r1) {
      const midA = (s.a0 + s.a1) / 2;
      const midR = (r0 + r1) / 2;
      const arcLen = midR * (s.a1 - s.a0);
      const radThick = r1 - r0;
      const [lx, ly] = polar(cx, cy, midR, midA);

      const useTangential = arcLen > radThick * 1.15 && arcLen >= 34;
      const useRadial = !useTangential && arcLen >= 8.5 && radThick >= 20;

      if (useTangential) {
        let deg = (midA * 180) / Math.PI + 90;
        const fontSize = s.ring <= 2 ? 11.5 : s.ring <= 4 ? 10 : 8.5;
        const maxChars = Math.max(5, Math.floor((arcLen - 8) / (fontSize * 0.56)));
        const words = p.shortName.split(' ');
        const lines = [];
        let cur = '';
        for (const w of words) {
          if ((cur + ' ' + w).trim().length <= maxChars) {
            cur = (cur + ' ' + w).trim();
          } else {
            if (cur) lines.push(cur);
            cur = w;
          }
        }
        if (cur) lines.push(cur);
        const shown = lines.slice(0, radThick >= 34 ? 2 : 1).map(l =>
          l.length > maxChars ? l.slice(0, Math.max(3, maxChars - 1)) + '…' : l
        );
        const textEl = el('text', {
          x: lx.toFixed(1),
          y: ly.toFixed(1),
          class: 'svg-fan-label',
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          'font-size': `${fontSize}px`,
          transform: `rotate(${deg.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`
        });
        shown.forEach((line, idx) => {
          const dy = shown.length === 1 ? 0 : idx === 0 ? -fontSize * 0.56 : fontSize * 1.12;
          textEl.appendChild(el('tspan', { x: lx.toFixed(1), dy: dy.toFixed(1) }, line));
        });
        container.appendChild(textEl);
      } else if (useRadial) {
        // Flip left-side radial labels 180° so text is always right-side-up
        let deg = (midA * 180) / Math.PI;
        if (deg > 90 && deg < 270) deg += 180;
        const fontSize = Math.min(9.2, Math.max(6.2, arcLen * 0.58));
        const maxChars = Math.max(4, Math.floor((radThick - 6) / (fontSize * 0.55)));
        const labelText = p.shortName.length > maxChars
          ? p.shortName.slice(0, Math.max(3, maxChars - 1)) + '…'
          : p.shortName;
        container.appendChild(el('text', {
          x: lx.toFixed(1),
          y: ly.toFixed(1),
          class: 'svg-fan-label',
          'text-anchor': 'middle',
          'dominant-baseline': 'central',
          'font-size': `${fontSize.toFixed(1)}px`,
          transform: `rotate(${deg.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`
        }, labelText));
      }
    }

    // Draw concentric wedges
    for (const s of slots) {
      const r0 = ringBounds[s.ring - 1];
      const r1 = ringBounds[s.ring];
      const pathD = annularSectorPath(cx, cy, r0, r1, s.a0, s.a1);
      const p = s.person;

      const isSelected = state.selectedId === p.id;
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(p, state);
      const dimmedByHover = activeLineage && !activeLineage.has(p.id);
      const isDimmed = dimmedByBranch || dimmedByHover;
      const canFocus = Boolean(p.fatherId || p.motherId);

      const gWedge = el('g', {
        class: `viz-wedge${isDimmed ? ' is-dimmed' : ''}`,
        tabindex: 0,
        role: 'button',
        'aria-label': `${p.name}, ${p.gen}. generation${p.birthDisplay ? `, ${p.birthDisplay}` : ''}${canFocus ? '. Dobbeltklik eller tryk Skift+Enter for at vise denne persons forfædre' : ''}`
      });

      // Invisible non-overlapping expanded hit target for narrow Strict-mode needles
      if (s.hitA0 !== undefined && s.hitA1 !== undefined) {
        gWedge.appendChild(el('path', {
          d: annularSectorPath(cx, cy, r0, r1, s.hitA0, s.hitA1),
          fill: 'transparent',
          stroke: 'none'
        }));
      }

      const midR = (r0 + r1) / 2;
      const arcLen = midR * (s.a1 - s.a0);
      const sepStrokeW = Math.min(0.95 * invK, Math.max(0.2 * invK, arcLen * 0.22));
      const fill = p.branch === 'root' ? '#e7eaee' : wedgeFillColor(s.branch, s.ring, data);

      gWedge.appendChild(el('path', {
        d: pathD,
        fill,
        stroke: '#ffffff',
        'stroke-width': sepStrokeW.toFixed(2)
      }));

      // Overlay subtle diagonal hatch for [C] or [D] leads
      if (p.grade === 'D' || p.grade === 'C') {
        gWedge.appendChild(el('path', {
          d: pathD,
          fill: 'url(#hatchPattern)',
          opacity: p.grade === 'D' ? 0.95 : 0.42,
          'pointer-events': 'none'
        }));
      }

      // Inline vector focus ring fallback (follows exact curved wedge arc on :focus-visible)
      gWedge.appendChild(el('path', {
        d: pathD,
        class: 'wedge-focus-halo',
        fill: 'none',
        stroke: '#ffffff',
        'stroke-width': (3.8 * invK).toFixed(2),
        'stroke-linejoin': 'round'
      }));
      gWedge.appendChild(el('path', {
        d: pathD,
        class: 'wedge-focus-ring',
        fill: 'none',
        stroke: '#111315',
        'stroke-width': (1.9 * invK).toFixed(2),
        'stroke-linejoin': 'round'
      }));

      appendWedgeLabel(gWedge, p, s, r0, r1);

      if (isSelected) {
        renderArcHighlight(gSelectionOverlay, pathD, fill, p, s, r0, r1, '#111315');
        appendWedgeLabel(gSelectionOverlay, p, s, r0, r1);
      }

      gWedge.addEventListener('pointerenter', (e) => callbacks.onHoverPerson(p.id, e));
      gWedge.addEventListener('pointermove', (e) => callbacks.onMoveTooltip(e));
      gWedge.addEventListener('pointerleave', () => callbacks.onHoverPerson(null));
      gWedge.addEventListener('click', (e) => {
        e.stopPropagation();
        callbacks.onSelectPerson(p.id);
      });
      gWedge.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        if (canFocus && callbacks.onFocusFanRoot) {
          callbacks.onFocusFanRoot(p.id);
        }
      });
      gWedge.addEventListener('focus', () => {
        gFocusOverlay.innerHTML = '';
        if (gWedge.matches(':focus-visible')) {
          renderArcHighlight(gFocusOverlay, pathD, fill, p, s, r0, r1, '#111315');
          appendWedgeLabel(gFocusOverlay, p, s, r0, r1);
        }
      });
      gWedge.addEventListener('blur', () => {
        gFocusOverlay.innerHTML = '';
      });
      gWedge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.shiftKey && canFocus && callbacks.onFocusFanRoot) {
          e.preventDefault();
          callbacks.onFocusFanRoot(p.id);
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          callbacks.onSelectPerson(p.id);
        }
      });

      gWedges.appendChild(gWedge);
    }

    // Center dark Hub (Jytte & Lis by default, or focused ancestor when drilled down)
    const hubBranchColor = (data.branches[rootPerson.branch] || data.branches.root).color;
    const gHub = el('g', {
      class: 'viz-node',
      tabindex: 0,
      role: 'button',
      'aria-label': isDrilledDown
        ? `${rootPerson.name} (Viftens midte - dobbeltklik for at vende tilbage til Jytte og Lis)`
        : `${rootPerson.name} (udgangspunkt)`
    });
    gHub.appendChild(el('circle', {
      cx: cx.toFixed(1),
      cy: cy.toFixed(1),
      r: (hubR + 3.5).toFixed(1),
      class: 'hub-focus-ring',
      fill: 'none',
      stroke: '#111315',
      'stroke-width': '2'
    }));
    gHub.appendChild(el('circle', {
      cx: cx.toFixed(1),
      cy: cy.toFixed(1),
      r: hubR.toFixed(1),
      fill: '#111315',
      stroke: isDrilledDown ? hubBranchColor : '#ffffff',
      'stroke-width': isDrilledDown ? 2.8 : 2
    }));
    const hubText = el('text', {
      x: cx.toFixed(1),
      y: cy.toFixed(1),
      fill: '#ffffff',
      'font-size': isDrilledDown ? '9.5px' : '10.5px',
      'font-weight': '600',
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      'pointer-events': 'none'
    });
    if (!isDrilledDown) {
      hubText.appendChild(el('tspan', { x: cx.toFixed(1), dy: '-5.5' }, 'Jytte'));
      hubText.appendChild(el('tspan', { x: cx.toFixed(1), dy: '12' }, '& Lis'));
    } else {
      const words = rootPerson.shortName.split(' ');
      const line1 = words[0].slice(0, 11);
      const rest = words.slice(1).join(' ');
      const line2 = rest ? (rest.length > 11 ? rest.slice(0, 10) + '…' : rest) : '';
      if (line2) {
        hubText.appendChild(el('tspan', { x: cx.toFixed(1), dy: '-5.5' }, line1));
        hubText.appendChild(el('tspan', { x: cx.toFixed(1), dy: '11.5' }, line2));
      } else {
        hubText.appendChild(el('tspan', { x: cx.toFixed(1), dy: '0' }, line1));
      }
    }
    gHub.appendChild(hubText);

    gHub.addEventListener('pointerenter', (e) => callbacks.onHoverPerson(rootPerson.id, e));
    gHub.addEventListener('pointermove', (e) => callbacks.onMoveTooltip(e));
    gHub.addEventListener('pointerleave', () => callbacks.onHoverPerson(null));
    gHub.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onSelectPerson(rootPerson.id);
    });
    gHub.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (isDrilledDown && callbacks.onFocusFanRoot) {
        callbacks.onFocusFanRoot(data.rootId);
      }
    });
    gHub.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        callbacks.onSelectPerson(rootPerson.id);
      }
    });
    gViewport.appendChild(gHub);
  }

  // =========================================================================
  // SHARED ANCESTOR SUBTREE LAYOUT (Used by both Tree & Family Radial)
  // =========================================================================
  function buildAncestorTreeLayout(data, byId, state) {
    // Build a spanning tree of direct ancestors from Lena while remembering pedigree-collapse cross-edges
    const visited = new Set();
    const extraEdges = []; // { childId, parentId, grade }

    function buildNode(id, depth) {
      const p = byId.get(id);
      if (!p) return null;
      if (visited.has(id)) return null;
      visited.add(id);

      const node = { id, person: p, depth, children: [], leafWeight: 0, u: 0 };
      const parentIds = [p.fatherId, p.motherId].filter(Boolean);
      for (const pid of parentIds) {
        if (visited.has(pid)) {
          extraEdges.push({ childId: id, parentId: pid, grade: p.edgeGrade || byId.get(pid).grade });
        } else {
          const childNode = buildNode(pid, depth + 1);
          if (childNode) node.children.push(childNode);
        }
      }
      if (node.children.length === 0) {
        node.leafWeight = 1;
      } else {
        node.leafWeight = node.children.reduce((s, c) => s + c.leafWeight, 0);
      }
      return node;
    }

    const rootNode = buildNode(data.rootId, 0);

    // Assign normalized horizontal/angular coordinate u in [0, 1]
    const totalLeaves = rootNode.leafWeight;
    let cursor = 0;

    function assignU(node) {
      if (node.children.length === 0) {
        node.u = (cursor + node.leafWeight / 2) / totalLeaves;
        cursor += node.leafWeight;
      } else {
        for (const c of node.children) assignU(c);
        node.u = (node.children[0].u + node.children[node.children.length - 1].u) / 2;
      }
    }
    assignU(rootNode);

    const nodes = [];
    const edges = [];
    function collect(node) {
      nodes.push(node);
      for (const c of node.children) {
        edges.push({
          child: node,
          parent: c,
          grade: node.person.edgeGrade || c.person.grade,
          branch: c.person.branch === 'root' ? 'root' : c.person.branch
        });
        collect(c);
      }
    }
    collect(rootNode);

    const nodeById = new Map(nodes.map(n => [n.id, n]));
    for (const ex of extraEdges) {
      const child = nodeById.get(ex.childId);
      const parent = nodeById.get(ex.parentId);
      if (child && parent) {
        edges.push({
          child,
          parent,
          grade: ex.grade,
          branch: parent.person.branch,
          isCollapse: true
        });
      }
    }

    return { rootNode, nodes, edges, nodeById };
  }

  function renderNodeSymbol(parentG, x, y, person, r, color, isSelected) {
    // Invisible generous hit area for effortless hover/click
    parentG.appendChild(el('circle', {
      cx: x.toFixed(1),
      cy: y.toFixed(1),
      r: Math.max(9, r + 5),
      fill: 'transparent'
    }));

    if (isSelected) {
      parentG.appendChild(el('circle', {
        cx: x.toFixed(1),
        cy: y.toFixed(1),
        r: (r + 4.5).toFixed(1),
        fill: 'none',
        stroke: '#111315',
        'stroke-width': 1.5
      }));
    }

    if (person.isSistersRoot) {
      // Paired dual-circle dark root symbol representing the two sisters Jytte & Lis
      parentG.appendChild(el('circle', {
        cx: (x - r * 0.65).toFixed(1),
        cy: y.toFixed(1),
        r: (r * 0.88).toFixed(1),
        fill: color,
        stroke: '#ffffff',
        'stroke-width': 1
      }));
      parentG.appendChild(el('circle', {
        cx: (x + r * 0.65).toFixed(1),
        cy: y.toFixed(1),
        r: (r * 0.88).toFixed(1),
        fill: color,
        stroke: '#ffffff',
        'stroke-width': 1
      }));
      return;
    }

    if (person.sex === 'M') {
      const size = r * 1.92;
      parentG.appendChild(el('rect', {
        x: (x - size / 2).toFixed(1),
        y: (y - size / 2).toFixed(1),
        width: size.toFixed(1),
        height: size.toFixed(1),
        rx: 1.2,
        fill: color,
        stroke: '#ffffff',
        'stroke-width': 0.75
      }));
    } else {
      parentG.appendChild(el('circle', {
        cx: x.toFixed(1),
        cy: y.toFixed(1),
        r: r.toFixed(1),
        fill: color,
        stroke: '#ffffff',
        'stroke-width': 0.75
      }));
    }
  }

  // =========================================================================
  // VIEW 2: BOTANICAL ANCESTOR TREE (ÁRVORE)
  // =========================================================================
  function renderTree(svg, ctx) {
    const { data, byId, childrenMap, state, width, height, transform, callbacks } = ctx;
    svg.innerHTML = '';
    addSharedDefs(svg);

    const gViewport = el('g', {
      transform: `translate(${transform.x.toFixed(1)}, ${transform.y.toFixed(1)}) scale(${transform.k.toFixed(4)})`
    });
    svg.appendChild(gViewport);

    const layout = buildAncestorTreeLayout(data, byId, state);
    const maxDepth = Math.max(...layout.nodes.map(n => n.depth));

    const padX = Math.max(48, width * 0.065);
    const padTop = 40;
    const padBottom = state.ancestorsOnly ? 92 : 124;
    const usableW = Math.max(360, width - padX * 2);
    const usableH = Math.max(240, height - padTop - padBottom);

    // Non-linear vertical curve: taller graceful trunk at bottom (Gen 1-4), denser canopy up top
    const depthY = [];
    const stepWeights = [];
    for (let d = 1; d <= maxDepth; d++) {
      if (d <= 2) stepWeights.push(2.15);
      else if (d <= 4) stepWeights.push(1.55);
      else if (d <= 8) stepWeights.push(1.0);
      else stepWeights.push(0.76);
    }
    const sumW = stepWeights.reduce((a, b) => a + b, 0);
    let yAcc = height - padBottom;
    depthY[0] = yAcc;
    for (let d = 1; d <= maxDepth; d++) {
      yAcc -= (usableH * stepWeights[d - 1]) / sumW;
      depthY[d] = yAcc;
    }

    const pos = new Map();
    for (const n of layout.nodes) {
      let x = padX + n.u * usableW;
      // Keep Lena centered gracefully at bottom of trunk
      if (n.depth === 0) x = width * 0.5;
      pos.set(n.id, { x, y: depthY[n.depth] });
    }

    // Add collateral family nodes when "Ancestors only" is unchecked
    const collateralNodes = [];
    const collateralEdges = [];
    if (!state.ancestorsOnly) {
      const collaterals = data.people.filter(p => !p.ancestor);
      // Group siblings & descendants cleanly around their family anchor
      const byAnchor = new Map();
      for (const c of collaterals) {
        if (['ole_mathiesen', 'erik_petersen', 'jan_mathiesen', 'pia_mathiesen', 'lena'].includes(c.id)) continue;
        const anchorId = c.fatherId || c.motherId || (c.spouseIds && c.spouseIds[0]) || data.rootId;
        if (!byAnchor.has(anchorId)) byAnchor.set(anchorId, []);
        byAnchor.get(anchorId).push(c);
      }
      for (const [anchorId, list] of byAnchor.entries()) {
        const ap = pos.get(anchorId);
        if (!ap) continue;
        list.forEach((c, idx) => {
          const spread = (idx - (list.length - 1) / 2) * 18;
          const isSpouse = !c.fatherId && !c.motherId && c.spouseIds && c.spouseIds.length;
          const cx = ap.x + (isSpouse ? 24 : spread + 28);
          const cy = isSpouse ? ap.y : Math.min(height - 54, ap.y + 38);
          pos.set(c.id, { x: cx, y: cy });
          collateralNodes.push(c);
          collateralEdges.push({ from: anchorId, to: c.id, person: c, isSpouse });
        });
      }
      // Symmetrically place Jytte's & Lis's husbands and children right below the two sisters
      const rootPos = pos.get(data.rootId);
      if (rootPos) {
        const familyLayout = [
          { id: 'ole_mathiesen', dx: -44, dy: 0, from: data.rootId, isSpouse: true },
          { id: 'erik_petersen', dx: 44, dy: 0, from: data.rootId, isSpouse: true },
          { id: 'jan_mathiesen', dx: -56, dy: 34, from: 'ole_mathiesen', isSpouse: false },
          { id: 'pia_mathiesen', dx: -26, dy: 34, from: 'ole_mathiesen', isSpouse: false },
          { id: 'lena', dx: 44, dy: 34, from: 'erik_petersen', isSpouse: false }
        ];
        for (const f of familyLayout) {
          const p = byId.get(f.id);
          if (!p) continue;
          pos.set(f.id, { x: rootPos.x + f.dx, y: rootPos.y + f.dy });
          collateralNodes.push(p);
          collateralEdges.push({ from: f.from, to: f.id, person: p, isSpouse: f.isSpouse });
        }
      }
    }

    const activeLineage = state.hoveredId
      ? getLineageSet(state.hoveredId, byId, childrenMap)
      : state.selectedId
      ? getLineageSet(state.selectedId, byId, childrenMap)
      : null;

    const gEdges = el('g');
    const gNodes = el('g');
    gViewport.appendChild(gEdges);
    gViewport.appendChild(gNodes);

    // Draw botanical upward Bézier branches
    for (const e of layout.edges) {
      const pChild = e.child.person;
      const pParent = e.parent.person;
      if (!isVisibleByFilters(pChild, state) || !isVisibleByFilters(pParent, state)) continue;

      const a = pos.get(pChild.id);
      const b = pos.get(pParent.id);
      if (!a || !b) continue;

      const color = e.branch === 'root' ? '#6b7280' : data.branches[e.branch].color;
      const strokeWidth = e.child.depth <= 1 ? 2.0 : e.child.depth <= 3 ? 1.55 : e.child.depth <= 7 ? 1.15 : 0.9;
      const dash = dashForGrade(e.grade);

      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(pParent, state);
      const dimmedByHover = activeLineage && !(activeLineage.has(pChild.id) && activeLineage.has(pParent.id));
      const baseOpacity = e.grade === 'D' ? 0.45 : e.isCollapse ? 0.72 : 0.88;

      const midY = a.y + (b.y - a.y) * 0.52;
      const dPath = e.isCollapse
        ? `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${(a.x + 22).toFixed(1)} ${midY.toFixed(1)}, ${(b.x + 18).toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
        : `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${a.x.toFixed(1)} ${midY.toFixed(1)}, ${b.x.toFixed(1)} ${(a.y + (b.y - a.y) * 0.44).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

      gEdges.appendChild(el('path', {
        d: dPath,
        class: `viz-edge${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        stroke: color,
        'stroke-width': strokeWidth,
        'stroke-dasharray': dash,
        'stroke-linecap': 'round',
        opacity: baseOpacity
      }));
    }

    // Draw collateral edges
    for (const ce of collateralEdges) {
      if (!isVisibleByFilters(ce.person, state)) continue;
      const a = pos.get(ce.from);
      const b = pos.get(ce.to);
      if (!a || !b) continue;
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(ce.person, state);
      const dimmedByHover = activeLineage && !activeLineage.has(ce.person.id);
      const color = data.branches[ce.person.branch]?.color || '#9ca3af';
      const dPath = ce.isSpouse
        ? `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
        : `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${a.x.toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}, ${b.x.toFixed(1)} ${((a.y + b.y) / 2).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      gEdges.appendChild(el('path', {
        d: dPath,
        class: `viz-edge${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        stroke: color,
        'stroke-width': 1,
        'stroke-dasharray': ce.isSpouse ? '2 2' : null,
        opacity: 0.48
      }));
    }

    // Draw all visible nodes (ancestors + optional collaterals)
    const allDrawable = [
      ...layout.nodes.map(n => ({ person: n.person, depth: n.depth })),
      ...collateralNodes.map(p => ({ person: p, depth: p.gen }))
    ];

    for (const item of allDrawable) {
      const p = item.person;
      if (!isVisibleByFilters(p, state)) continue;
      const pt = pos.get(p.id);
      if (!pt) continue;

      const isRoot = p.id === data.rootId;
      const isSelected = state.selectedId === p.id;
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(p, state);
      const dimmedByHover = activeLineage && !activeLineage.has(p.id);

      const color = isRoot
        ? '#111315'
        : p.branch === 'root'
        ? '#525860'
        : data.branches[p.branch].color;
      const r = isRoot ? 5.2 : item.depth <= 2 ? 3.8 : item.depth <= 5 ? 3.2 : 2.55;

      const gNode = el('g', {
        class: `viz-node viz-node-group${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        tabindex: 0,
        role: 'button',
        'aria-label': `${p.name} (${p.birthDisplay || 'ukendt'})`
      });

      renderNodeSymbol(gNode, pt.x, pt.y, p, r, color, isSelected);

      // Subtle anchor labels for Root and the 4 great-grandparent branch heads when uncrowded
      if (isRoot) {
        gNode.appendChild(el('text', {
          x: pt.x.toFixed(1),
          y: (pt.y + 18).toFixed(1),
          'text-anchor': 'middle',
          fill: '#111315',
          'font-size': '11.5px',
          'font-weight': '600',
          'pointer-events': 'none'
        }, 'Jytte & Lis'));
      }

      gNode.addEventListener('pointerenter', (e) => callbacks.onHoverPerson(p.id, e));
      gNode.addEventListener('pointermove', (e) => callbacks.onMoveTooltip(e));
      gNode.addEventListener('pointerleave', () => callbacks.onHoverPerson(null));
      gNode.addEventListener('click', (e) => {
        e.stopPropagation();
        callbacks.onSelectPerson(p.id);
      });
      gNode.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          callbacks.onSelectPerson(p.id);
        }
      });

      gNodes.appendChild(gNode);
    }
  }

  // =========================================================================
  // VIEW 3: CONCENTRIC RADIAL FAMILY CONSTELLATION (FAMÍLIA)
  // =========================================================================
  function renderFamily(svg, ctx) {
    const { data, byId, childrenMap, state, width, height, transform, callbacks } = ctx;
    svg.innerHTML = '';
    addSharedDefs(svg);

    const gViewport = el('g', {
      transform: `translate(${transform.x.toFixed(1)}, ${transform.y.toFixed(1)}) scale(${transform.k.toFixed(4)})`
    });
    svg.appendChild(gViewport);

    const layout = buildAncestorTreeLayout(data, byId, state);
    const maxDepth = Math.max(...layout.nodes.map(n => n.depth));
    const cx = width / 2;
    const cy = height / 2 - 22;
    const maxR = Math.min(width - 72, height - 108) / 2;

    // Non-linear radial spacing: spacious inner rings, sleek dense outer rings
    const ringR = [0];
    const rWeights = [];
    for (let d = 1; d <= maxDepth; d++) {
      rWeights.push(d <= 3 ? 1.45 : d <= 7 ? 1.05 : 0.85);
    }
    const rSum = rWeights.reduce((a, b) => a + b, 0);
    let rAcc = 0;
    for (let d = 1; d <= maxDepth; d++) {
      rAcc += (maxR * rWeights[d - 1]) / rSum;
      ringR[d] = rAcc;
    }

    // Concentric hairline circles & vertical 12-o'clock generation labels (1st .. 15th)
    const gGuides = el('g', { 'pointer-events': 'none' });
    for (let d = 1; d <= maxDepth; d++) {
      gGuides.appendChild(el('circle', {
        cx: cx.toFixed(1),
        cy: cy.toFixed(1),
        r: ringR[d].toFixed(1),
        fill: 'none',
        stroke: '#eef0f2',
        'stroke-width': 0.9
      }));
      // White pill halo behind label
      const ly = cy - ringR[d];
      gGuides.appendChild(el('rect', {
        x: (cx - 13).toFixed(1),
        y: (ly - 6.5).toFixed(1),
        width: 26,
        height: 13,
        fill: '#ffffff',
        rx: 3
      }));
      gGuides.appendChild(el('text', {
        x: cx.toFixed(1),
        y: (ly + 3.2).toFixed(1),
        class: 'svg-ring-label'
      }, ordinal(d)));
    }
    gViewport.appendChild(gGuides);

    // Map u in [0,1] onto 322° leaving a clean 38° vertical corridor at 12 o'clock (-PI/2)
    const startAngle = -Math.PI / 2 + (19 * Math.PI) / 180;
    const sweepAngle = (322 * Math.PI) / 180;

    const polarPos = new Map();
    for (const n of layout.nodes) {
      if (n.depth === 0) {
        polarPos.set(n.id, { r: 0, a: 0, x: cx, y: cy });
      } else {
        const a = startAngle + n.u * sweepAngle;
        const r = ringR[n.depth];
        const [x, y] = polar(cx, cy, r, a);
        polarPos.set(n.id, { r, a, x, y });
      }
    }

    // Collateral relatives when "Ancestors only" is unchecked
    const collateralNodes = [];
    const collateralEdges = [];
    if (!state.ancestorsOnly) {
      const collaterals = data.people.filter(p => !p.ancestor);
      const byAnchor = new Map();
      for (const c of collaterals) {
        if (['ole_mathiesen', 'erik_petersen', 'jan_mathiesen', 'pia_mathiesen', 'lena'].includes(c.id)) continue;
        const anchorId = c.fatherId || c.motherId || (c.spouseIds && c.spouseIds[0]) || data.rootId;
        if (!byAnchor.has(anchorId)) byAnchor.set(anchorId, []);
        byAnchor.get(anchorId).push(c);
      }
      for (const [anchorId, list] of byAnchor.entries()) {
        const ap = polarPos.get(anchorId);
        if (!ap) continue;
        list.forEach((c, idx) => {
          const isSpouse = !c.fatherId && !c.motherId && c.spouseIds && c.spouseIds.length;
          const baseA = ap.r === 0 ? Math.PI * 0.65 : ap.a;
          const a = baseA + (idx - (list.length - 1) / 2) * 0.14 + (isSpouse ? 0.11 : 0.08);
          const r = Math.max(24, ap.r + (isSpouse ? 8 : -16));
          const [x, y] = polar(cx, cy, r, a);
          polarPos.set(c.id, { r, a, x, y });
          collateralNodes.push(c);
          collateralEdges.push({ from: anchorId, to: c.id, person: c, isSpouse });
        });
      }
      // Place husbands & children cleanly in an intimate ring near the center hub
      const innerRing = [
        { id: 'ole_mathiesen', a: Math.PI * 0.68, r: 18, from: data.rootId, isSpouse: true },
        { id: 'erik_petersen', a: Math.PI * 0.32, r: 18, from: data.rootId, isSpouse: true },
        { id: 'jan_mathiesen', a: Math.PI * 0.78, r: 30, from: 'ole_mathiesen', isSpouse: false },
        { id: 'pia_mathiesen', a: Math.PI * 0.60, r: 30, from: 'ole_mathiesen', isSpouse: false },
        { id: 'lena', a: Math.PI * 0.32, r: 30, from: 'erik_petersen', isSpouse: false }
      ];
      for (const item of innerRing) {
        const p = byId.get(item.id);
        if (!p) continue;
        const [x, y] = polar(cx, cy, item.r, item.a);
        polarPos.set(item.id, { r: item.r, a: item.a, x, y });
        collateralNodes.push(p);
        collateralEdges.push({ from: item.from, to: item.id, person: p, isSpouse: item.isSpouse });
      }
    }

    const activeLineage = state.hoveredId
      ? getLineageSet(state.hoveredId, byId, childrenMap)
      : state.selectedId
      ? getLineageSet(state.selectedId, byId, childrenMap)
      : null;

    const gEdges = el('g');
    const gNodes = el('g');
    gViewport.appendChild(gEdges);
    gViewport.appendChild(gNodes);

    // Draw smooth radial Bézier curves
    for (const e of layout.edges) {
      const pChild = e.child.person;
      const pParent = e.parent.person;
      if (!isVisibleByFilters(pChild, state) || !isVisibleByFilters(pParent, state)) continue;

      const a = polarPos.get(pChild.id);
      const b = polarPos.get(pParent.id);
      if (!a || !b) continue;

      const color = e.branch === 'root' ? '#6b7280' : data.branches[e.branch].color;
      const strokeWidth = e.child.depth <= 1 ? 1.9 : e.child.depth <= 3 ? 1.45 : e.child.depth <= 7 ? 1.05 : 0.85;
      const dash = dashForGrade(e.grade);
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(pParent, state);
      const dimmedByHover = activeLineage && !(activeLineage.has(pChild.id) && activeLineage.has(pParent.id));

      const rMid = (a.r + b.r) / 2;
      const [c1x, c1y] = a.r === 0 ? polar(cx, cy, b.r * 0.45, b.a) : polar(cx, cy, rMid, a.a);
      const [c2x, c2y] = polar(cx, cy, rMid, b.a);
      const dPath = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

      gEdges.appendChild(el('path', {
        d: dPath,
        class: `viz-edge${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        stroke: color,
        'stroke-width': strokeWidth,
        'stroke-dasharray': dash,
        'stroke-linecap': 'round',
        opacity: e.grade === 'D' ? 0.45 : 0.88
      }));
    }

    // Collateral radial links
    for (const ce of collateralEdges) {
      if (!isVisibleByFilters(ce.person, state)) continue;
      const a = polarPos.get(ce.from);
      const b = polarPos.get(ce.to);
      if (!a || !b) continue;
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(ce.person, state);
      const dimmedByHover = activeLineage && !activeLineage.has(ce.person.id);
      const color = data.branches[ce.person.branch]?.color || '#9ca3af';
      gEdges.appendChild(el('path', {
        d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
        class: `viz-edge${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        stroke: color,
        'stroke-width': 0.95,
        'stroke-dasharray': ce.isSpouse ? '2 2' : null,
        opacity: 0.46
      }));
    }

    // Draw nodes
    const allDrawable = [
      ...layout.nodes.map(n => ({ person: n.person, depth: n.depth })),
      ...collateralNodes.map(p => ({ person: p, depth: p.gen }))
    ];

    for (const item of allDrawable) {
      const p = item.person;
      if (!isVisibleByFilters(p, state)) continue;
      const pt = polarPos.get(p.id);
      if (!pt) continue;

      const isRoot = p.id === data.rootId;
      const isSelected = state.selectedId === p.id;
      const dimmedByBranch = state.branchFilter && !matchesBranchFilter(p, state);
      const dimmedByHover = activeLineage && !activeLineage.has(p.id);

      const color = isRoot
        ? '#111315'
        : p.branch === 'root'
        ? '#525860'
        : data.branches[p.branch].color;
      const r = isRoot ? 5.2 : item.depth <= 2 ? 3.8 : item.depth <= 6 ? 3.0 : 2.45;

      const gNode = el('g', {
        class: `viz-node viz-node-group${dimmedByBranch || dimmedByHover ? ' is-dimmed' : ''}`,
        tabindex: 0,
        role: 'button',
        'aria-label': `${p.name}, ${p.gen}. generation`
      });

      renderNodeSymbol(gNode, pt.x, pt.y, p, r, color, isSelected);

      gNode.addEventListener('pointerenter', (e) => callbacks.onHoverPerson(p.id, e));
      gNode.addEventListener('pointermove', (e) => callbacks.onMoveTooltip(e));
      gNode.addEventListener('pointerleave', () => callbacks.onHoverPerson(null));
      gNode.addEventListener('click', (e) => {
        e.stopPropagation();
        callbacks.onSelectPerson(p.id);
      });
      gNode.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          callbacks.onSelectPerson(p.id);
        }
      });

      gNodes.appendChild(gNode);
    }
  }

  // =========================================================================
  // VIEW 4: NATURAL EARTH PLACES MAP (LUGARES)
  // =========================================================================
  function projectMercator(lon, lat, centerLon, centerLat, scale, cx, cy) {
    const rad = Math.PI / 180;
    const x = cx + (lon - centerLon) * rad * scale;
    const mercY = (phi) => Math.log(Math.tan(Math.PI / 4 + (phi * rad) / 2));
    const y = cy - (mercY(lat) - mercY(centerLat)) * scale;
    return [x, y];
  }

  function renderPlaces(svg, ctx) {
    const { data, byId, state, width, height, transform, callbacks } = ctx;
    svg.innerHTML = '';
    addSharedDefs(svg);

    const gViewport = el('g', {
      transform: `translate(${transform.x.toFixed(1)}, ${transform.y.toFixed(1)}) scale(${transform.k.toFixed(4)})`
    });
    svg.appendChild(gViewport);

    // Frame Denmark + Schleswig-Holstein + Southern/Central Sweden (Kräcklinge, Örebro län)
    const centerLon = 10.75;
    const centerLat = 57.12;
    const baseScale = Math.min(width / 0.30, height / 0.168) * 0.85;
    const cx = width * 0.49;
    const cy = height * 0.49;

    // 1. Natural Earth 50m Land Polygons
    const gMap = el('g', { 'pointer-events': 'none' });
    const features = window.EUROPE_MAP_DATA || [];
    for (const feat of features) {
      const dParts = [];
      for (const poly of feat.polys) {
        for (const ring of poly) {
          for (let i = 0; i < ring.length; i++) {
            const [px, py] = projectMercator(ring[i][0], ring[i][1], centerLon, centerLat, baseScale, cx, cy);
            dParts.push(`${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`);
          }
          dParts.push('Z');
        }
      }
      if (dParts.length) {
        gMap.appendChild(el('path', {
          d: dParts.join(' '),
          fill: '#eaefed',
          stroke: '#d6dfdc',
          'stroke-width': (0.8 / transform.k).toFixed(2),
          'fill-rule': 'evenodd'
        }));
      }
    }
    gViewport.appendChild(gMap);

    // 2. Group visible people by placeId
    const peopleByPlace = new Map();
    for (const p of data.people) {
      if (!isVisibleByFilters(p, state)) continue;
      if (state.branchFilter && !matchesBranchFilter(p, state)) continue;
      if (!p.placeId || !data.places[p.placeId]) continue;
      if (!peopleByPlace.has(p.placeId)) peopleByPlace.set(p.placeId, []);
      peopleByPlace.get(p.placeId).push(p);
    }

    // 3. Dynamic zoom-aware screen-space clustering
    const rawPlaces = [];
    for (const [placeId, people] of peopleByPlace.entries()) {
      const pl = data.places[placeId];
      const [x, y] = projectMercator(pl.lon, pl.lat, centerLon, centerLat, baseScale, cx, cy);
      rawPlaces.push({ placeId, place: pl, x, y, people });
    }
    // Sort largest first so cluster anchors gravitate to the most populated parish (e.g., Kolding, Hammelev)
    rawPlaces.sort((a, b) => b.people.length - a.people.length);

    const clusterRadius = 46 / transform.k;
    const clusters = [];
    for (const item of rawPlaces) {
      let merged = null;
      for (const c of clusters) {
        const dist = Math.hypot(c.x - item.x, c.y - item.y);
        if (dist < clusterRadius) {
          merged = c;
          break;
        }
      }
      if (merged) {
        const w1 = merged.people.length;
        const w2 = item.people.length;
        merged.x = (merged.x * w1 + item.x * w2) / (w1 + w2);
        merged.y = (merged.y * w1 + item.y * w2) / (w1 + w2);
        merged.people.push(...item.people);
        merged.places.push(item.place);
        merged.placeIds.push(item.placeId);
      } else {
        clusters.push({
          x: item.x,
          y: item.y,
          primaryName: item.place.name,
          primaryRegion: item.place.region,
          people: [...item.people],
          places: [item.place],
          placeIds: [item.placeId]
        });
      }
    }

    // 4. Subtle migration curves connecting hovered/selected cluster to parent/child clusters
    const gArcs = el('g', { 'pointer-events': 'none' });
    gViewport.appendChild(gArcs);

    const clusterOfPlace = new Map();
    clusters.forEach((c, idx) => {
      c.id = `cluster_${idx}`;
      c.placeIds.forEach(pid => clusterOfPlace.set(pid, c));
    });

    // Draw faint subtle lineage migration arcs between distinct clusters
    const arcPairs = new Map();
    for (const p of data.people) {
      if (!isVisibleByFilters(p, state)) continue;
      if (state.branchFilter && !matchesBranchFilter(p, state)) continue;
      const cChild = clusterOfPlace.get(p.placeId);
      if (!cChild) continue;
      for (const pid of [p.fatherId, p.motherId]) {
        if (!pid) continue;
        const par = byId.get(pid);
        if (!par || !isVisibleByFilters(par, state)) continue;
        const cPar = clusterOfPlace.get(par.placeId);
        if (!cPar || cPar === cChild) continue;
        const key = `${cPar.id}->${cChild.id}`;
        if (!arcPairs.has(key)) {
          arcPairs.set(key, { from: cPar, to: cChild, branch: par.branch === 'root' ? p.branch : par.branch, count: 0 });
        }
        arcPairs.get(key).count++;
      }
    }

    for (const arc of arcPairs.values()) {
      const mx = (arc.from.x + arc.to.x) / 2;
      const my = (arc.from.y + arc.to.y) / 2 - Math.hypot(arc.to.x - arc.from.x, arc.to.y - arc.from.y) * 0.16;
      const col = data.branches[arc.branch]?.color || '#64748b';
      const isFocused = state.hoveredPlaceId && (arc.from.id === state.hoveredPlaceId || arc.to.id === state.hoveredPlaceId);
      gArcs.appendChild(el('path', {
        d: `M ${arc.from.x.toFixed(1)} ${arc.from.y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${arc.to.x.toFixed(1)} ${arc.to.y.toFixed(1)}`,
        fill: 'none',
        stroke: col,
        'stroke-width': ((isFocused ? 1.8 : 0.9) / transform.k).toFixed(2),
        'stroke-dasharray': `${(3 / transform.k).toFixed(1)} ${(3 / transform.k).toFixed(1)}`,
        opacity: state.hoveredPlaceId ? (isFocused ? 0.65 : 0.06) : 0.18
      }));
    }

    // 5. Render multi-color donut ring cluster markers (exact signature of ref_frame_3.jpg)
    const gMarkers = el('g');
    gViewport.appendChild(gMarkers);

    // Keep badge screen size stable across zoom so zooming in separates overlapping parishes cleanly
    const invK = 1 / transform.k;

    for (const c of clusters) {
      const count = c.people.length;
      const baseR = (12.5 + Math.min(8.5, Math.log2(count + 1) * 2.1)) * invK;
      const ringWidth = 2.4 * invK;

      // Branch breakdown for segmented outer ring
      const countsByBranch = new Map();
      for (const p of c.people) {
        const b = p.branch === 'root' ? 'horlyk' : p.branch;
        countsByBranch.set(b, (countsByBranch.get(b) || 0) + 1);
      }

      const gMarker = el('g', {
        class: 'viz-cluster',
        tabindex: 0,
        role: 'button',
        'aria-label': `${c.primaryName}: ${count} ${count === 1 ? 'person' : 'personer'}`
      });

      // Crisp white circle interior
      gMarker.appendChild(el('circle', {
        cx: c.x.toFixed(1),
        cy: c.y.toFixed(1),
        r: baseR.toFixed(2),
        fill: '#ffffff',
        filter: 'url(#mapBadgeShadow)'
      }));

      // Multi-branch ring border segments
      const entries = Array.from(countsByBranch.entries());
      if (entries.length === 1) {
        gMarker.appendChild(el('circle', {
          cx: c.x.toFixed(1),
          cy: c.y.toFixed(1),
          r: baseR.toFixed(2),
          fill: 'none',
          stroke: data.branches[entries[0][0]].color,
          'stroke-width': ringWidth.toFixed(2)
        }));
      } else {
        let aStart = -Math.PI / 2;
        for (const [bId, bCount] of entries) {
          const sweep = (bCount / count) * Math.PI * 2;
          const aEnd = aStart + sweep;
          const [x0, y0] = polar(c.x, c.y, baseR, aStart);
          const [x1, y1] = polar(c.x, c.y, baseR, aEnd - 0.01);
          const large = sweep > Math.PI ? 1 : 0;
          gMarker.appendChild(el('path', {
            d: `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${baseR.toFixed(2)} ${baseR.toFixed(2)} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`,
            fill: 'none',
            stroke: data.branches[bId].color,
            'stroke-width': ringWidth.toFixed(2)
          }));
          aStart = aEnd;
        }
      }

      // Centered tabular count
      gMarker.appendChild(el('text', {
        x: c.x.toFixed(1),
        y: c.y.toFixed(1),
        class: 'svg-place-count',
        'font-size': `${(11.2 * invK).toFixed(2)}px`
      }, String(count)));

      // Label positioned cleanly below (or above for Aarhus / Vandborg / Kolding to avoid neighboring overlaps)
      const labelAbove = c.primaryName === 'Aarhus' || c.primaryName.includes('Vandborg') || c.primaryName === 'Kolding';
      const ly = labelAbove ? c.y - baseR - 7 * invK : c.y + baseR + 13 * invK;
      const shortLabel = c.places.length > 1
        ? `${c.primaryName.split(',')[0]} (+${c.places.length - 1})`
        : c.primaryName.split(',')[0];

      // White halo for effortless legibility over coastlines
      gMarker.appendChild(el('text', {
        x: c.x.toFixed(1),
        y: ly.toFixed(1),
        class: 'svg-place-name',
        'font-size': `${(11.4 * invK).toFixed(2)}px`,
        stroke: '#ffffff',
        'stroke-width': `${(3.4 * invK).toFixed(2)}`,
        'stroke-linejoin': 'round'
      }, shortLabel));

      gMarker.appendChild(el('text', {
        x: c.x.toFixed(1),
        y: ly.toFixed(1),
        class: 'svg-place-name',
        'font-size': `${(11.4 * invK).toFixed(2)}px`
      }, shortLabel));

      gMarker.addEventListener('pointerenter', (e) => callbacks.onHoverCluster(c, e));
      gMarker.addEventListener('pointermove', (e) => callbacks.onMoveTooltip(e));
      gMarker.addEventListener('pointerleave', () => callbacks.onHoverCluster(null));
      gMarker.addEventListener('click', (e) => {
        e.stopPropagation();
        callbacks.onSelectCluster(c);
      });
      gMarker.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          callbacks.onSelectCluster(c);
        }
      });

      gMarkers.appendChild(gMarker);
    }
  }

  return {
    renderFan,
    renderTree,
    renderFamily,
    renderPlaces,
    getLineageSet,
    isVisibleByFilters,
    ordinal
  };
})();
