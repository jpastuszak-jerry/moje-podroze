const CHART_PALETTE = ['#1a6fdb','#f97316','#059669','#7c3aed','#e11d48','#0891b2','#d97706','#9f1239'];
let statsRenderGeneration = 0;

function svgDonut(data, { nameKey = 'name', valueKey = 'count' } = {}) {
  if (!data || !data.length) return '';
  const total = data.reduce((s, d) => s + (d[valueKey] || 0), 0);
  if (!total) return '';
  const cx = 80, cy = 80, rOut = 70, rIn = 46;
  let angle = -Math.PI / 2;
  const segments = data.map((d, i) => {
    const v = d[valueKey] || 0;
    const sweep = (v / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const color = CHART_PALETTE[i % CHART_PALETTE.length];
    if (data.length === 1) {
      return `<circle cx="${cx}" cy="${cy}" r="${(rOut+rIn)/2}" fill="none" stroke="${color}" stroke-width="${rOut-rIn}"/>`;
    }
    const x0o = cx + rOut * Math.cos(a0), y0o = cy + rOut * Math.sin(a0);
    const x1o = cx + rOut * Math.cos(a1), y1o = cy + rOut * Math.sin(a1);
    const x0i = cx + rIn * Math.cos(a0), y0i = cy + rIn * Math.sin(a0);
    const x1i = cx + rIn * Math.cos(a1), y1i = cy + rIn * Math.sin(a1);
    const large = sweep > Math.PI ? 1 : 0;
    return `<path d="M ${x0o} ${y0o} A ${rOut} ${rOut} 0 ${large} 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${rIn} ${rIn} 0 ${large} 0 ${x0i} ${y0i} Z" fill="${color}"/>`;
  }).join('');
  const legend = data.map((d, i) => {
    const pct = Math.round((d[valueKey] || 0) / total * 100);
    const color = CHART_PALETTE[i % CHART_PALETTE.length];
    return `<div class="chart-legend-row">
      <div class="chart-legend-dot" style="background:${color}"></div>
      <div class="chart-legend-name">${escapeHtml(d[nameKey] || '-')}</div>
      <div class="chart-legend-val">${d[valueKey]} <span style="color:var(--text3)">·&nbsp;${pct}%</span></div>
    </div>`;
  }).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 160 160" class="chart-svg donut-svg">
      ${segments}
      <text x="${cx}" y="${cy-4}" text-anchor="middle" font-size="22" font-weight="700" fill="var(--text)">${total}</text>
      <text x="${cx}" y="${cy+14}" text-anchor="middle" font-size="10" fill="var(--text2)" letter-spacing="1">RAZEM</text>
    </svg>
    <div class="chart-legend">${legend}</div>
  </div>`;
}

const STATS_MONTH_FULL = ['', 'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
let currentStatsTrendMetric = 'days';
let _lastStatsByYear = [];

function selectHeatmapCell(year, month, days) {
  const el = document.getElementById('heatmap-selection');
  if (!el) return;
  const label = `${STATS_MONTH_FULL[month] || month} ${year}`;
  const daysText = `${days} ${polishPlural(days, 'dzień', 'dni', 'dni')} w trasie`;
  el.innerHTML = `<span class="heatmap-selection-text"><strong>${escapeHtml(label)}</strong> · ${escapeHtml(daysText)}</span>
    <button type="button" class="heatmap-selection-btn" onclick="setStatsYear(${Number(year)})">Pokaż ${Number(year)} ›</button>`;
}

function renderSeasonalityStrip(data) {
  if (!data || !data.length) return '';
  const monthTotals = Array(12).fill(0);
  data.forEach(d => {
    const idx = Number(d.month) - 1;
    if (idx >= 0 && idx < 12) monthTotals[idx] += Number(d.days || 0);
  });
  const totalDays = monthTotals.reduce((a, b) => a + b, 0);
  if (!totalDays) return '';
  const maxMonth = Math.max(...monthTotals, 1);
  const monthLabels = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];
  const peakIdx = monthTotals.indexOf(maxMonth);

  const bars = monthTotals.map((days, idx) => {
    const share = days > 0 ? Math.max(10, Math.round((days / maxMonth) * 100)) : 0;
    const isPeak = idx === peakIdx && days > 0;
    return `<div class="season-month${isPeak ? ' peak' : ''}" title="${STATS_MONTH_FULL[idx + 1]}: ${days} dni">
      <div class="season-month-val">${days || ''}</div>
      <div class="season-month-track"><span style="height:${share}%"></span></div>
      <div class="season-month-lbl">${monthLabels[idx]}</div>
    </div>`;
  }).join('');

  const seasons = [
    { icon: '🌸', name: 'Wiosna', days: monthTotals[2] + monthTotals[3] + monthTotals[4] },
    { icon: '☀️', name: 'Lato', days: monthTotals[5] + monthTotals[6] + monthTotals[7] },
    { icon: '🍂', name: 'Jesień', days: monthTotals[8] + monthTotals[9] + monthTotals[10] },
    { icon: '❄️', name: 'Zima', days: monthTotals[11] + monthTotals[0] + monthTotals[1] },
  ];
  const bestSeasonDays = Math.max(...seasons.map(s => s.days), 0);

  return `<div class="seasonality-block">
    <div class="seasonality-head">
      <div class="yearbook-mini-label">Ulubione miesiące i pory roku (łącznie dni)</div>
      <span class="seasonality-peak">Szczyt: <strong>${escapeHtml(STATS_MONTH_FULL[peakIdx + 1])}</strong> (${maxMonth} dni)</span>
    </div>
    <div class="season-month-grid">${bars}</div>
    <div class="season-pills">
      ${seasons.map(s => {
        const pct = Math.round((s.days / totalDays) * 100);
        const topCls = s.days === bestSeasonDays && s.days > 0 ? ' top' : '';
        return `<div class="season-pill${topCls}">
          <span class="season-pill-name">${s.icon} ${escapeHtml(s.name)}</span>
          <strong>${pct}%</strong>
          <span class="season-pill-days">${s.days} d</span>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function svgHeatmap(data) {
  if (!data || !data.length) return '';
  const map = {};
  data.forEach(d => { map[`${d.year}-${d.month}`] = d.days; });
  const years = [...new Set(data.map(d => d.year))].sort();
  const allYears = [];
  for (let y = years[years.length - 1]; y >= years[0]; y--) allYears.push(y);
  const maxDays = Math.max(...data.map(d => d.days), 1);
  const cellW = 30, cellH = 22, gap = 4, padL = 38, padT = 22;
  const W = padL + 12 * (cellW + gap) - gap + 4;
  const H = padT + allYears.length * (cellH + gap) - gap + 4;
  const monthLabels = ['Sty','Lut','Mar','Kwi','Maj','Cze','Lip','Sie','Wrz','Paź','Lis','Gru'];
  const colors = [
    'rgba(127,127,127,0.12)',
    'rgba(26,111,219,0.28)',
    'rgba(26,111,219,0.5)',
    'rgba(26,111,219,0.74)',
    '#1a6fdb',
  ];
  const headerLabels = monthLabels.map((m, i) =>
    `<text x="${padL + i * (cellW + gap) + cellW/2}" y="15" text-anchor="middle" font-size="10" fill="var(--text3)" font-weight="700">${m}</text>`
  ).join('');
  const yearLabels = allYears.map((y, i) =>
    `<text x="${padL - 8}" y="${padT + i * (cellH + gap) + cellH/2 + 4}" text-anchor="end" font-size="10" fill="var(--text2)" font-weight="600">${y}</text>`
  ).join('');
  const cells = allYears.map((y, ri) =>
    Array.from({ length: 12 }, (_, i) => {
      const mo = i + 1;
      const days = map[`${y}-${mo}`] || 0;
      let level = 0;
      if (days > 0) {
        const ratio = days / maxDays;
        level = ratio < 0.25 ? 1 : ratio < 0.5 ? 2 : ratio < 0.75 ? 3 : 4;
      }
      const x = padL + i * (cellW + gap);
      const yPos = padT + ri * (cellH + gap);
      const clickAttr = days > 0 ? ` class="heatmap-cell-active" onclick="selectHeatmapCell(${y}, ${mo}, ${days})"` : '';
      return `<rect x="${x}" y="${yPos}" width="${cellW}" height="${cellH}" rx="3" fill="${colors[level]}"${clickAttr}><title>${y}-${String(mo).padStart(2, '0')}: ${days} dni</title></rect>`;
    }).join('')
  ).join('');
  const legendY = H + 18;
  const legendX = padL;
  const legend = `<text x="${legendX}" y="${legendY}" font-size="9" fill="var(--text3)">mniej</text>` +
    colors.map((c, i) => `<rect x="${legendX + 32 + i * 12}" y="${legendY - 8}" width="10" height="10" rx="2" fill="${c}"/>`).join('') +
    `<text x="${legendX + 32 + colors.length * 12 + 4}" y="${legendY}" font-size="9" fill="var(--text3)">więcej</text>`;
  return `<svg viewBox="0 0 ${W} ${H + 28}" class="chart-svg heatmap-svg" style="width:100%;height:auto">
    ${headerLabels}${yearLabels}${cells}${legend}
  </svg>
  <div class="heatmap-selection" id="heatmap-selection">
    <span class="heatmap-selection-hint">Dotknij zaznaczonego miesiąca, aby zobaczyć liczbę dni i przejść do roku.</span>
  </div>
  ${renderSeasonalityStrip(data)}`;
}

let currentStatsYear = null;
let currentStatsSection = 'overview';

const STATS_SECTIONS = [
  { id: 'overview', label: 'Podsumowanie' },
  { id: 'yearbook', label: 'Rocznik' },
  { id: 'countries', label: 'Kraje i miejsca' },
  { id: 'costs', label: 'Koszty' },
  { id: 'participants', label: 'Uczestnicy' },
  { id: 'quality', label: 'Jakość danych' },
];

function setStatsYear(y) {
  navigateTo('stats', {
    section: currentStatsSection,
    year: y || null,
  });
}

function setStatsSection(sectionId) {
  if (!STATS_SECTIONS.some(section => section.id === sectionId)) return;
  navigateTo('stats', {
    section: sectionId,
    year: currentStatsYear,
  });
}

function applyStatsRouteParams(params = {}) {
  const section = STATS_SECTIONS.some(item => item.id === params.section)
    ? params.section
    : 'overview';
  const year = parseInt(params.year, 10);
  currentStatsSection = section;
  currentStatsYear = year > 0 ? year : null;
}

function statsApiPath() {
  const endpoint = currentStatsSection === 'overview'
    ? '/api/stats/overview'
    : `/api/stats/section/${encodeURIComponent(currentStatsSection)}`;
  return endpoint + (currentStatsYear ? '?year=' + currentStatsYear : '');
}

function pluralTrips(n) {
  return polishPlural(n, 'podróż', 'podróże', 'podróży');
}

function pluralYears(n) {
  return polishPlural(n, 'rok', 'lata', 'lat');
}

function formatCost(value, currency, digits = 0) {
  if (value == null || Number.isNaN(Number(value))) return '–';
  return Number(value).toLocaleString('pl-PL', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }) + (currency ? ' ' + escapeHtml(currency) : '');
}

function renderCurrencyRankingGroups(groups, fallbackItems, renderRow) {
  const normalizedGroups = Array.isArray(groups) && groups.length
    ? groups.filter(group => Array.isArray(group.items) && group.items.length)
    : (Array.isArray(fallbackItems) && fallbackItems.length ? [{ currency: null, items: fallbackItems }] : []);
  if (!normalizedGroups.length) return '';
  const showCurrencyHeading = normalizedGroups.length > 1;
  return normalizedGroups.map(group => {
    const heading = showCurrencyHeading && group.currency
      ? `<div class="cost-ranking-currency">${escapeHtml(group.currency)}</div>`
      : '';
    return `<div class="cost-ranking-group">${heading}${group.items.map(renderRow).join('')}</div>`;
  }).join('');
}

function renderCostRankingRow(t, index, { showIndex = false, valueHtml = '' } = {}) {
  const prefix = showIndex ? `${index + 1}. ` : '';
  const clickable = Boolean(t.id);
  const onclickAttr = clickable ? ` onclick="openTravel(${Number(t.id)})" style="cursor:pointer"` : '';
  return `<div class="purpose-row${clickable ? ' cost-ranking-clickable' : ''}"${onclickAttr}>
    <div class="purpose-name" style="font-size:11px;line-height:1.4">${prefix}${escapeHtml(t.name)}</div>
    <div style="min-width:110px;text-align:right;font-size:11px;font-weight:500;color:var(--text)">${valueHtml}</div>
  </div>`;
}

function renderCostSummary(summary) {
  if (!summary || !summary.length) return '';
  const rows = summary.map(row => {
    const currency = row.currency || 'PLN';
    return `<div class="cost-summary-row">
      <div class="cost-summary-head">
        <div>
          <div class="cost-currency">${escapeHtml(currency)}</div>
          <div class="cost-sub">${row.trip_count} ${pluralTrips(row.trip_count)} z kosztem · ${row.days || 0} dni</div>
        </div>
        <div class="cost-total">${formatCost(row.total, currency)}</div>
      </div>
      <div class="cost-metrics">
        <div><span>średnio</span><strong>${formatCost(row.avg_trip, currency)}</strong></div>
        <div><span>mediana</span><strong>${formatCost(row.median_trip, currency)}</strong></div>
        <div><span>za dzień</span><strong>${row.avg_per_day == null ? '–' : formatCost(row.avg_per_day, currency, 0) + '/d'}</strong></div>
      </div>
    </div>`;
  }).join('');
  return renderSectionCard({
    title: '💸 Koszty według walut',
    className: 'chart-card cost-summary-card',
    body: `<div class="cost-summary-list">${rows}</div>`,
  });
}

function costPeriodLabel(period, mode) {
  if (mode === 'month') {
    return ['', 'Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'][period] || String(period);
  }
  return String(period);
}

let currentTopCountriesMetric = 'days';
let _lastCountriesPayload = null;

function formatCompactCost(value) {
  const num = Number(value || 0);
  if (!num) return '–';
  if (Math.abs(num) >= 10000) {
    return `${(num / 1000).toLocaleString('pl-PL', { maximumFractionDigits: 1 })}k`;
  }
  return Math.round(num).toLocaleString('pl-PL');
}

function selectCostTimelinePoint(seriesIdx, periodLabel, amountText, tripLabel) {
  const el = document.getElementById(`cost-timeline-selection-${seriesIdx}`);
  if (!el) return;
  el.innerHTML = `<strong>${escapeHtml(periodLabel)}</strong> · ${escapeHtml(amountText)} · <span>${escapeHtml(tripLabel)}</span>`;
}

function renderCostTimeline(timeline, coverage = null) {
  const series = timeline?.series || [];
  if (!series.length) return '';
  const mode = timeline.mode === 'month' ? 'month' : 'year';
  const coverageHtml = coverage && coverage.total_trips > 0
    ? `<div class="cost-coverage-banner">Koszt wpisany w <strong>${coverage.paid_trips} z ${coverage.total_trips}</strong> ${pluralTrips(coverage.total_trips)} (${coverage.pct}%)</div>`
    : '';
  const body = coverageHtml + series.map((item, seriesIdx) => {
    const points = item.points || [];
    const maxTotal = Math.max(...points.map(point => Number(point.total) || 0), 1);
    const bars = points.map(point => {
      const total = Number(point.total) || 0;
      const share = total > 0 ? Math.max(4, Math.round(total / maxTotal * 100)) : 0;
      const periodLbl = costPeriodLabel(point.period, mode);
      const fullAmount = total > 0 ? formatCost(total, item.currency) : '–';
      const shortAmount = total > 0 ? formatCompactCost(total) : '–';
      const tripLabel = `${point.trip_count || 0} ${pluralTrips(point.trip_count || 0)}`;
      const isPeak = item.peak && Number(item.peak.period) === Number(point.period) && total > 0;
      const clickAttr = total > 0
        ? ` onclick="selectCostTimelinePoint(${seriesIdx}, '${jsStringArg(periodLbl)}', '${jsStringArg(fullAmount)}', '${jsStringArg(tripLabel)}')"`
        : '';
      return `<button type="button" class="cost-period${isPeak ? ' peak' : ''}${total > 0 ? ' clickable' : ''}" title="${escapeAttr(`${periodLbl}: ${fullAmount} · ${tripLabel}`)}"${clickAttr}>
        <div class="cost-period-track"><span style="--cost-share:${share}%"></span></div>
        <strong>${escapeHtml(periodLbl)}</strong>
        <span>${escapeHtml(shortAmount)}</span>
      </button>`;
    }).join('');
    const peak = item.peak;
    const peakHtml = peak
      ? `<div><span>Najdroższy ${mode === 'month' ? 'miesiąc' : 'rok'}</span><strong>${escapeHtml(costPeriodLabel(peak.period, mode))} · ${formatCost(peak.total, item.currency)}</strong></div>`
      : '';
    const yoy = item.year_over_year;
    let yoyHtml = '';
    if (yoy?.year) {
      if (Number(yoy.previous_total) > 0) {
        const delta = Number(yoy.delta) || 0;
        const sign = delta > 0 ? '+' : '';
        const percent = yoy.percent == null ? '' : ` (${sign}${Number(yoy.percent).toLocaleString('pl-PL')}%)`;
        yoyHtml = `<div><span>${yoy.year} vs ${yoy.previous_year}</span><strong>${sign}${formatCost(delta, item.currency)}${percent}</strong></div>`;
      } else {
        yoyHtml = `<div><span>${yoy.year} vs ${yoy.previous_year}</span><strong>Brak kosztów w roku bazowym</strong></div>`;
      }
    }
    return `<section class="cost-timeline-series">
      <div class="cost-timeline-head">
        <div>
          <div class="cost-currency">${escapeHtml(item.currency)}</div>
          <div class="cost-sub">Według ${mode === 'month' ? 'miesiąca' : 'roku'} rozpoczęcia podróży</div>
        </div>
        <div class="cost-timeline-summary">${peakHtml}${yoyHtml}</div>
      </div>
      <div class="cost-timeline-scroll">
        <div class="cost-period-grid cost-period-grid-${mode}" style="--cost-period-count:${Math.max(points.length, 1)}">${bars}</div>
      </div>
      <div class="cost-timeline-selection" id="cost-timeline-selection-${seriesIdx}">
        <span class="heatmap-selection-hint">Dotknij słupka, aby zobaczyć pełną kwotę i liczbę podróży.</span>
      </div>
    </section>`;
  }).join('');
  return renderSectionCard({
    title: 'Koszty w czasie',
    className: 'chart-card cost-timeline-card',
    body,
  });
}

function renderCostByPurpose(groups) {
  const validGroups = Array.isArray(groups)
    ? groups.filter(g => Array.isArray(g.items) && g.items.length)
    : [];
  if (!validGroups.length) return '';
  const showCurrency = validGroups.length > 1;
  const body = validGroups.map(group => {
    const maxTotal = Math.max(...group.items.map(i => Number(i.total || 0)), 1);
    const heading = showCurrency
      ? `<div class="cost-ranking-currency">${escapeHtml(group.currency)}</div>`
      : '';
    const rows = group.items.map(item => {
      const pct = Math.max(8, Math.round((Number(item.total || 0) / maxTotal) * 100));
      const perDay = item.avg_per_day != null ? ` · śr. ${formatCost(item.avg_per_day, group.currency, 0)}/d` : '';
      return `<div class="cost-purpose-row">
        <div class="cost-purpose-head">
          <span class="cost-purpose-name">${purposeIcon(item.purpose)} ${escapeHtml(item.purpose)}</span>
          <strong class="cost-purpose-total">${formatCost(item.total, group.currency)}</strong>
        </div>
        <div class="gbar-track"><div class="gbar-fill" style="width:${pct}%;background:var(--blue)"></div></div>
        <div class="cost-purpose-sub">${item.trip_count} ${pluralTrips(item.trip_count)} · śr. ${formatCost(item.avg_trip, group.currency)}${perDay}</div>
      </div>`;
    }).join('');
    return `<div class="cost-ranking-group">${heading}${rows}</div>`;
  }).join('');
  return renderSectionCard({
    title: '🎯 Koszty według celu',
    className: 'chart-card cost-purpose-card',
    body,
  });
}

function formatYoyNumber(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return escapeHtml(value);
  if (Number.isInteger(numeric)) return String(numeric);
  return numeric.toLocaleString('pl-PL', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
}

function yoyDelta(current, prev, lowerBetter = false) {
  if (prev == null) return '';
  const delta = Number(current) - Number(prev);
  if (!Number.isFinite(delta)) return '';
  if (delta === 0) return `<div class="yoy yoy-flat">= ${formatYoyNumber(prev)}</div>`;
  const arrow = delta > 0 ? '↑' : '↓';
  const isGood = lowerBetter ? delta < 0 : delta > 0;
  const cls = isGood ? 'yoy-up' : 'yoy-down';
  const sign = delta > 0 ? '+' : '';
  return `<div class="yoy ${cls}">${arrow} ${sign}${formatYoyNumber(delta)}</div>`;
}

function simpleBar(val, max, color) {
  const pct = max > 0 ? Math.round((val / max) * 100) : 0;
  return `<div class="purpose-track"><div class="purpose-fill" style="width:${pct}%;background:${color}"></div></div>`;
}

function renderQualityHealthHeader(complete, total, unitLabel) {
  const pct = total > 0 ? Math.round((complete / total) * 100) : 100;
  const tone = pct >= 85 ? 'var(--green)' : pct >= 55 ? 'var(--blue)' : 'var(--orange)';
  return `<div class="quality-health-head">
    <div class="quality-health-score" style="--quality-tone:${tone}">
      <strong>${pct}%</strong>
      <span>kompletnych</span>
    </div>
    <div class="quality-health-copy">
      <div class="quality-health-count"><strong>${complete}</strong> z ${total} ${escapeHtml(unitLabel)} bez braków</div>
      <div class="quality-health-bar"><span style="width:${pct}%;background:${tone}"></span></div>
    </div>
  </div>`;
}

function renderDataQuality(q) {
  if (!q || !q.total) return '';
  const labels = {
    missing_cost: 'Bez kosztu',
    missing_rating: 'Bez oceny',
    missing_locations: 'Bez miejsc',
    missing_reflections: 'Bez wspomnień',
    missing_album: 'Bez albumu',
    incomplete_description: 'Opis niekompletny',
  };
  const completeCount = q.complete != null
    ? Number(q.complete)
    : Math.max(0, Number(q.total) - (q.needs_attention || []).length);
  const rows = Object.entries(labels)
    .map(([key, label]) => ({ key, label, value: q.counts?.[key] || 0 }))
    .filter(r => r.value > 0)
    .sort((a, b) => b.value - a.value);
  const maxV = Math.max(...rows.map(r => r.value), 1);
  const bars = rows.length
    ? rows.map(r => `<div class="purpose-row">
        <div class="purpose-name">${escapeHtml(r.label)}</div>
        ${simpleBar(r.value, maxV, 'var(--orange)')}
        <div class="purpose-count">${r.value}</div>
      </div>`).join('')
    : `<div style="color:var(--text2);font-size:13px">Wszystkie podróże w tym zakresie wyglądają kompletnie.</div>`;
  const attention = (q.needs_attention || []).length
    ? `<div style="margin-top:12px;border-top:1px solid var(--border);padding-top:10px">
        ${(q.needs_attention || []).slice(0, 5).map(t => `
          <div class="purpose-row cost-ranking-clickable" onclick="openTravel(${t.id})" style="cursor:pointer">
            <div class="purpose-name" style="font-size:11px;line-height:1.35">${escapeHtml(t.name)}</div>
            <div style="font-size:11px;color:var(--text2);text-align:right;max-width:45%">${escapeHtml((t.missing || []).slice(0, 3).join(', '))}</div>
          </div>`).join('')}
      </div>`
    : '';
  return renderSectionCard({
    title: '🧭 Jakość danych · Podróże',
    className: 'purpose-bar',
    headerClass: 'section-header stats-card-header',
    actionsHtml: '<button class="btn-add-small" onclick="openTodoView(currentStatsYear)">Lista</button>',
    body: `${renderQualityHealthHeader(completeCount, Number(q.total), pluralTrips(q.total))}${bars}${attention}`,
  });
}

function renderLocationDataQuality(lq) {
  if (!lq || !lq.total) return '';
  const items = [
    { key: 'missing_gps', label: 'Bez GPS', color: 'var(--orange)' },
    { key: 'missing_address', label: 'Bez adresu/opisu', color: 'var(--purple)' },
    { key: 'missing_notes', label: 'Bez notatek', color: 'var(--blue)' },
    { key: 'not_visited', label: 'Bez wizyt', color: 'var(--green)' },
  ].map(item => ({ ...item, value: Number(lq.counts?.[item.key] || 0) }))
    .filter(item => item.value > 0)
    .sort((a, b) => b.value - a.value);
  const maxV = Math.max(...items.map(i => i.value), 1);
  const bars = items.length
    ? items.map(item => `<button type="button" class="purpose-row quality-loc-row" onclick="navigateTo('locationTodo', { missing: '${jsStringArg(item.key)}' })">
        <div class="purpose-name">${escapeHtml(item.label)}</div>
        ${simpleBar(item.value, maxV, item.color)}
        <div class="purpose-count">${item.value}</div>
      </button>`).join('')
    : '<div style="color:var(--text2);font-size:13px">Wszystkie miejsca w bazie wyglądają kompletnie.</div>';

  return renderSectionCard({
    title: '📍 Jakość danych · Miejsca',
    className: 'purpose-bar',
    headerClass: 'section-header stats-card-header',
    actionsHtml: '<button class="btn-add-small" onclick="openLocationTodoView()">Lista miejsc</button>',
    body: `${renderQualityHealthHeader(Number(lq.complete || 0), Number(lq.total), polishPlural(lq.total, 'miejsca', 'miejsc', 'miejsc'))}${bars}`,
  });
}

function renderCountryMilestones(milestones, year) {
  if (!year || !milestones) return '';
  const newCountries = milestones.new || [];
  const returning = milestones.returning || [];
  if (!newCountries.length && !returning.length) return '';
  const newHtml = newCountries.length
    ? `<div class="yearbook-chip-row">${newCountries.map(c => `<button type="button" class="yearbook-chip yearbook-chip-btn new" onclick="openCountryInLocations('${jsStringArg(c.name || '')}')">${escapeHtml(c.name)}${c.first_visit ? ` · ${fmtDate(c.first_visit)}` : ''}</button>`).join('')}</div>`
    : `<div class="yearbook-muted">Brak nowych krajów w tym roku.</div>`;
  const returningHtml = returning.length
    ? `<div class="yearbook-chip-row">${returning.map(c => `<button type="button" class="yearbook-chip yearbook-chip-btn" onclick="openCountryInLocations('${jsStringArg(c.name || '')}')">${escapeHtml(c.name)}${c.trips > 1 ? ` · ${c.trips}×` : ''}</button>`).join('')}</div>`
    : `<div class="yearbook-muted">Brak powrotów do wcześniej odwiedzonych krajów.</div>`;
  return renderSectionCard({
    title: `🌱 Kraje w ${year}`,
    className: 'chart-card stats-full-card',
    body: `<div class="yearbook-countries" style="margin-bottom:0">
      <div>
        <div class="yearbook-mini-label">Nowe kraje (${newCountries.length})</div>
        ${newHtml}
      </div>
      <div>
        <div class="yearbook-mini-label">Powroty (${returning.length})</div>
        ${returningHtml}
      </div>
    </div>`,
  });
}

function countryDurationLabel(days) {
  const n = Number(days || 0);
  if (n < 31) return `${n} dni`;
  if (n < 365) return `${Math.round(n / 30)} mies.`;
  return `${(n / 365).toFixed(1).replace('.', ',')} lat`;
}

function countryActiveDays(country, year) {
  return year ? (country.period_days || 0) : (country.days_spent || 0);
}

function countryActiveLocationCount(country, year) {
  return year ? (country.period_location_count || 0) : (country.location_count || 0);
}

function locationTypeSummary(types) {
  if (!types || !types.length) return 'brak rozbicia typów miejsc';
  return types.slice(0, 3)
    .map(type => `${type.location_type || 'Inne'}: ${type.locations || 0}`)
    .join(' · ');
}

function setTopCountriesMetric(metric) {
  currentTopCountriesMetric = ['days', 'trips', 'locations'].includes(metric) ? metric : 'days';
  const host = document.getElementById('top-countries-card-host');
  if (host && _lastCountriesPayload) {
    host.outerHTML = renderTopCountriesCard(_lastCountriesPayload, currentStatsYear);
  }
}

function renderTopCountriesCard(s, year) {
  const historyCountries = Array.isArray(s.country_history?.countries) ? s.country_history.countries : [];
  const fallbackTop = Array.isArray(s.top_countries) ? s.top_countries : [];
  if (!historyCountries.length && !fallbackTop.length) return '';

  const rows = historyCountries.length
    ? historyCountries.map(c => ({
      name: c.name,
      days: countryActiveDays(c, year),
      trips: year ? Number(c.period_trips || 0) : Number(c.trips || 0),
      locations: countryActiveLocationCount(c, year),
    }))
    : fallbackTop.map(c => ({
      name: c.country,
      days: Number(c.days_spent || 0),
      trips: Number(c.visits || 0),
      locations: 0,
    }));

  const metric = historyCountries.length ? currentTopCountriesMetric : 'trips';
  const sorted = [...rows]
    .filter(r => Number(r[metric] || 0) > 0 || metric === 'trips')
    .sort((a, b) => (b[metric] - a[metric]) || (b.days - a.days) || (b.trips - a.trips))
    .slice(0, 8);
  if (!sorted.length) return '';

  const maxV = Math.max(...sorted.map(r => Number(r[metric] || 0)), 1);
  const colorMap = { days: 'var(--blue)', trips: 'var(--green)', locations: 'var(--purple)' };
  const barColor = colorMap[metric] || 'var(--green)';

  const barsHtml = sorted.map(r => {
    const val = Number(r[metric] || 0);
    const pct = Math.max(8, Math.round((val / maxV) * 100));
    const rightLabel = metric === 'days'
      ? `${r.days} dni · ${r.trips}×`
      : metric === 'locations'
        ? `${r.locations} miejsc · ${r.days} dni`
        : `${r.trips}× · ${r.days} dni`;
    return `<button type="button" class="gbar-row gbar-clickable" onclick="openCountryInLocations('${jsStringArg(r.name || '')}')">
      <div class="gbar-name">${escapeHtml(r.name || '-')}</div>
      <div class="gbar-track"><div class="gbar-fill" style="width:${pct}%;background:${barColor}"></div></div>
      <div class="gbar-val">${escapeHtml(rightLabel)}</div>
    </button>`;
  }).join('');

  const actionsHtml = historyCountries.length
    ? `<div class="loc-group-toggle" role="group" aria-label="Sortowanie krajów">
        <button type="button" class="loc-group-toggle-btn${metric === 'days' ? ' active' : ''}" onclick="setTopCountriesMetric('days')">Dni</button>
        <button type="button" class="loc-group-toggle-btn${metric === 'trips' ? ' active' : ''}" onclick="setTopCountriesMetric('trips')">Podróże</button>
        <button type="button" class="loc-group-toggle-btn${metric === 'locations' ? ' active' : ''}" onclick="setTopCountriesMetric('locations')">Miejsca</button>
      </div>`
    : '';

  return `<div id="top-countries-card-host" class="chart-card stats-full-card">
    <div class="section-header stats-card-header">
      <div class="section-title">🌍 Top krajów</div>
      ${actionsHtml}
    </div>
    ${barsHtml}
  </div>`;
}

function renderTopPlacesCard(topPlaces) {
  if (!topPlaces || !topPlaces.length) return '';
  const items = topPlaces.slice(0, 6);
  const maxV = Math.max(...items.map(p => Number(p.visit_count || 0)), 1);
  const rows = items.map(p => {
    const pct = Math.max(8, Math.round((Number(p.visit_count || 0) / maxV) * 100));
    const clickAttr = p.id ? ` onclick="openLocation(${Number(p.id)})"` : '';
    const icon = typeof locationIcon === 'function' ? locationIcon(p.location_type) : '📍';
    return `<button type="button" class="gbar-row gbar-clickable"${clickAttr}>
      <div class="gbar-name">${icon} ${escapeHtml(p.location_name || '-')}</div>
      <div class="gbar-track"><div class="gbar-fill" style="width:${pct}%;background:var(--purple)"></div></div>
      <div class="gbar-val">${p.visit_count}× · ${p.days_spent || 0} dni</div>
    </button>`;
  }).join('');
  return renderSectionCard({
    title: '📍 Top miast i wysp',
    body: rows,
  });
}

function renderLocationTypesCard(types) {
  if (!types || !types.length) return '';
  const items = types.slice(0, 8);
  const maxLocs = Math.max(...items.map(t => Number(t.locations || 0)), 1);
  const catColors = {
    place: 'var(--blue)',
    nature: 'var(--teal, #0d9488)',
    food: 'var(--orange)',
    culture: 'var(--purple)',
    transit: 'var(--slate, #475569)',
  };
  const rows = items.map(t => {
    const name = t.location_type || 'Inne';
    const icon = typeof locationIcon === 'function' ? locationIcon(name) : '📍';
    const cat = typeof locationCategory === 'function' ? locationCategory(name) : 'place';
    const color = catColors[cat] || 'var(--blue)';
    const pct = Math.max(8, Math.round((Number(t.locations || 0) / maxLocs) * 100));
    return `<div class="gbar-row">
      <div class="gbar-name">${icon} ${escapeHtml(name)}</div>
      <div class="gbar-track"><div class="gbar-fill" style="width:${pct}%;background:${color}"></div></div>
      <div class="gbar-val">${t.locations || 0} miejsc</div>
    </div>`;
  }).join('');
  return renderSectionCard({
    title: '🏷️ Kategorie miejsc',
    body: rows,
  });
}

function countryHistoryRows(rows, { title, name, value, sub, empty, onclick }) {
  const body = rows && rows.length
    ? rows.slice(0, 5).map(c => {
      const action = onclick ? onclick(c) : '';
      const rowClass = action ? 'country-history-row clickable' : 'country-history-row';
      const rowAction = action ? ` onclick="${escapeAttr(action)}"` : '';
      return `<div class="${escapeAttr(rowClass)}"${rowAction}>
        <div class="country-history-main">
          <div class="country-history-name">${escapeHtml(name ? name(c) : c.name)}</div>
          <div class="country-history-sub">${escapeHtml(sub(c))}</div>
        </div>
        <div class="country-history-value">${value(c)}</div>
      </div>`;
    }).join('')
    : `<div class="country-history-empty">${escapeHtml(empty)}</div>`;
  return `<div class="country-history-panel">
    <div class="country-history-panel-title">${escapeHtml(title)}</div>
    ${body}
  </div>`;
}

function renderCountryHistory(history, year) {
  if (!history || !history.summary || !history.summary.countries) return '';
  const summary = history.summary;
  const shownCountries = year ? summary.active_countries : summary.countries;
  const scopeLabel = year ? `kraje aktywne w ${year}` : 'kraje w historii podróży';
  const firstMetricLabel = year ? `W ${year}` : 'W historii';
  const avgDays = Number(summary.avg_days_per_country || 0).toLocaleString('pl-PL', { maximumFractionDigits: 1 });
  const locationMetric = summary.locations || 0;
  const typeMetric = summary.location_types || 0;

  return renderSectionCard({
    title: '🌍 Historia krajów',
    className: 'chart-card country-history-card',
    body: `<div class="country-history-subtitle">${escapeHtml(scopeLabel)}</div>
      <div class="country-history-metrics">
        <div><strong>${shownCountries || 0}</strong><span>${escapeHtml(firstMetricLabel)}</span></div>
        <div><strong>${locationMetric}</strong><span>miejsc</span></div>
        <div><strong>${typeMetric}</strong><span>typów miejsc</span></div>
        <div><strong>${avgDays}</strong><span>śr. dni/kraj</span></div>
      </div>
      <div class="country-history-grid">
        ${countryHistoryRows(history.longest_places || [], {
        title: 'Najdłużej w konkretnych miejscach',
        name: p => p.name,
        value: p => countryDurationLabel(p.days_spent),
        sub: p => `${p.country || 'bez kraju'} · ${p.location_type || 'miejsce'} · ${p.visit_count || 0}×`,
        empty: 'Brak miejsc z policzalnymi datami pobytu.',
        onclick: p => p.id ? `openLocation(${p.id})` : '',
      })}
        ${countryHistoryRows(history.most_regular || [], {
        title: 'Najregularniej odwiedzane',
        value: c => `${c.years_visited || 0} ${pluralYears(c.years_visited || 0)}`,
        sub: c => `${c.trips || 0} ${pluralTrips(c.trips || 0)} · ${c.days_spent || 0} dni`,
        empty: 'Jeszcze brak krajów odwiedzanych w wielu latach.',
        onclick: c => c.name ? `openCountryInLocations('${jsStringArg(c.name)}')` : '',
      })}
      </div>
      <details class="country-history-more">
        <summary class="hof-more-toggle">Ciekawostki krajowe (przerwy, powroty, pojedyncze wizyty)</summary>
        <div class="country-history-grid country-history-grid-extra">
          ${countryHistoryRows(history.longest_absences || [], {
          title: 'Najdłużej niewidziane',
          value: c => countryDurationLabel(c.days_since_last_visit),
          sub: c => `ostatnia wizyta ${fmtDate(c.last_visit)} · ${c.trips || 0}×`,
          empty: 'Brak zakończonych wizyt do policzenia przerwy.',
          onclick: c => c.name ? `openCountryInLocations('${jsStringArg(c.name)}')` : '',
        })}
          ${countryHistoryRows(history.longest_gaps || [], {
          title: 'Najdłuższe przerwy między wizytami',
          value: c => countryDurationLabel(c.longest_gap_days),
          sub: c => `${fmtDate(c.longest_gap_from)} → ${fmtDate(c.longest_gap_to)}`,
          empty: 'Brak powrotów z policzalną przerwą.',
          onclick: c => c.name ? `openCountryInLocations('${jsStringArg(c.name)}')` : '',
        })}
          ${countryHistoryRows(history.only_once || [], {
          title: 'Kraje odwiedzone tylko raz',
          value: c => fmtDate(c.first_visit),
          sub: c => `${c.days_spent || 0} dni · ostatnio ${fmtDate(c.last_visit)}`,
          empty: 'Każdy kraj z tego zakresu ma już powrót.',
          onclick: c => c.name ? `openCountryInLocations('${jsStringArg(c.name)}')` : '',
        })}
        </div>
      </details>`,
  });
}

function renderParticipantStyleCards(summary) {
  if (!summary) return '';
  let html = '';
  if (Array.isArray(summary.trip_styles) && summary.trip_styles.length) {
    const largest = summary.largest_group;
    const avgSize = summary.avg_group_size
      ? Number(summary.avg_group_size).toLocaleString('pl-PL', { maximumFractionDigits: 1 })
      : '–';
    const extras = `<div class="participant-mini-grid">
      <div class="participant-mini-box">
        <span>Średnia ekipa</span>
        <strong>${escapeHtml(avgSize)} os.</strong>
      </div>
      ${largest ? `<button type="button" class="participant-mini-box clickable" onclick="openTravel(${Number(largest.id)})">
        <span>Największa ekipa</span>
        <strong>${largest.count} os. · ${escapeHtml(largest.name)}</strong>
      </button>` : ''}
    </div>`;
    html += renderSectionCard({
      title: '🧭 Styl podróżowania',
      body: `${svgDonut(summary.trip_styles)}${extras}`,
    });
  }
  if (Array.isArray(summary.by_relation) && summary.by_relation.length) {
    html += renderSectionCard({
      title: '🤝 Według relacji',
      body: renderRankingBars(summary.by_relation, {
        nameKey: 'name',
        valueKey: 'trips',
        color: 'var(--teal, #0d9488)',
        valueLabel: r => `${r.trips} ${pluralTrips(r.trips)} · ${r.people} os.`,
      }),
    });
  }
  return html;
}

function renderParticipantsRankingCard(participants) {
  if (!participants || !participants.length) return '';
  const maxTrips = Math.max(...participants.map(p => Number(p.trips || 0)), 1);
  const rows = participants.map(p => {
    const pct = Math.max(8, Math.round((Number(p.trips || 0) / maxTrips) * 100));
    const extras = [
      p.relation_type ? escapeHtml(p.relation_type) : '',
      p.avg_rating != null ? `★ ${Number(p.avg_rating).toLocaleString('pl-PL', { maximumFractionDigits: 1 })}` : '',
      p.last_trip ? `ostatnio ${fmtDate(p.last_trip)}` : '',
    ].filter(Boolean).join(' · ');
    return `<div class="participant-rank-row">
      <div class="avatar participant-rank-avatar">${escapeHtml(initials(p.name || '?'))}</div>
      <div class="participant-rank-main">
        <div class="participant-rank-head">
          <span class="participant-rank-name">${escapeHtml(p.name || '-')}</span>
          <span class="participant-rank-val">${p.trips} ${pluralTrips(p.trips)} · ${p.days || 0} dni</span>
        </div>
        <div class="gbar-track"><div class="gbar-fill" style="width:${pct}%;background:var(--blue)"></div></div>
        ${extras ? `<div class="participant-rank-sub">${extras}</div>` : ''}
      </div>
    </div>`;
  }).join('');

  return renderSectionCard({
    title: '👥 Uczestnicy',
    className: 'chart-card stats-full-card',
    body: `<div class="participant-rank-list">${rows}</div>`,
  });
}

function hallOfFameRecords(hof, monthLabels = []) {
  if (!hof) return [];
  return [
    hof.longest && {
      key: 'longest',
      icon: '📅',
      title: 'Najdłuższa',
      value: `${hof.longest.value} dni`,
      name: hof.longest.name,
      id: hof.longest.id,
      tone: '#1a6fdb',
      soft: 'rgba(26,111,219,0.12)',
      featured: true,
    },
    hof.priciest && {
      key: 'priciest',
      icon: '💰',
      title: 'Najdroższa',
      value: `${Math.round(hof.priciest.value).toLocaleString('pl-PL')} ${hof.priciest.currency}`,
      name: hof.priciest.name,
      sub: hof.priciest.currencies_count > 1
        ? `w ${hof.priciest.currency} · ${hof.priciest.currencies_count} ${polishPlural(hof.priciest.currencies_count, 'waluta', 'waluty', 'walut')}`
        : '',
      id: hof.priciest.id,
      tone: '#e11d48',
      soft: 'rgba(225,29,72,0.12)',
      featured: true,
    },
    hof.best_rated && {
      key: 'best_rated',
      icon: '⭐',
      title: 'Najwyżej oceniana',
      valueHtml: stars(hof.best_rated.value),
      name: hof.best_rated.name,
      id: hof.best_rated.id,
      tone: '#f97316',
      soft: 'rgba(249,115,22,0.13)',
      featured: true,
    },
    hof.most_places && {
      key: 'most_places',
      icon: '📍',
      title: 'Najwięcej miejsc',
      value: `${hof.most_places.value} miejsc`,
      name: hof.most_places.name,
      id: hof.most_places.id,
      tone: '#7c3aed',
      soft: 'rgba(124,58,237,0.12)',
    },
    hof.most_flights && {
      key: 'most_flights',
      icon: '🛫',
      title: 'Najwięcej lotów',
      value: `${hof.most_flights.value} lotów`,
      name: hof.most_flights.name,
      id: hof.most_flights.id,
      tone: '#0891b2',
      soft: 'rgba(8,145,178,0.12)',
    },
    hof.most_countries && {
      key: 'most_countries',
      icon: '🌍',
      title: 'Najwięcej krajów',
      value: `${hof.most_countries.value} krajów`,
      name: hof.most_countries.name,
      id: hof.most_countries.id,
      tone: '#059669',
      soft: 'rgba(5,150,105,0.12)',
    },
    hof.top_country && {
      key: 'top_country',
      icon: '🏳️',
      title: 'Najczęstszy kraj',
      value: `${hof.top_country.visits}×`,
      name: hof.top_country.name,
      sub: `${hof.top_country.days} dni`,
      tone: '#d97706',
      soft: 'rgba(217,119,6,0.13)',
    },
    hof.longest_gap && {
      key: 'longest_gap',
      icon: '⏳',
      title: 'Najdłuższa przerwa',
      value: `${hof.longest_gap.value} dni`,
      name: hof.longest_gap.name,
      id: hof.longest_gap.id,
      tone: '#9f1239',
      soft: 'rgba(159,18,57,0.12)',
    },
    hof.longest_streak && {
      key: 'longest_streak',
      icon: '🔥',
      title: 'Najdłuższa seria',
      value: `${hof.longest_streak.value} dni`,
      name: `${fmtDate(hof.longest_streak.start_date)} – ${fmtDate(hof.longest_streak.end_date)}`,
      tone: '#dc2626',
      soft: 'rgba(220,38,38,0.12)',
    },
    hof.best_month && {
      key: 'best_month',
      icon: '🗓',
      title: 'Najlepszy miesiąc',
      value: `${hof.best_month.value} dni`,
      name: `${monthLabels[hof.best_month.month] || hof.best_month.month} ${hof.best_month.year}`,
      tone: '#4f46e5',
      soft: 'rgba(79,70,229,0.12)',
    },
  ].filter(Boolean);
}

function renderHallOfFameCard(record) {
  const classes = ['hof-card'];
  if (record.featured) classes.push('featured');
  if (record.id) classes.push('hof-clickable');
  const style = `--hof-accent:${record.tone};--hof-soft:${record.soft}`;
  const value = record.valueHtml != null ? record.valueHtml : escapeHtml(record.value);
  const body = `<div class="hof-icon">${record.icon}</div>
    <div class="hof-main">
      <div class="hof-cat">${escapeHtml(record.title)}</div>
      <div class="hof-value">${value}</div>
      <div class="hof-name">${escapeHtml(record.name)}</div>
      ${record.sub ? `<div class="hof-sub">${escapeHtml(record.sub)}</div>` : ''}
    </div>`;
  if (record.id) {
    const ariaLabel = `Otwórz podróż: ${record.title}, ${record.name}`;
    return `<button type="button" class="${escapeAttr(classes.join(' '))}" style="${escapeAttr(style)}" aria-label="${escapeAttr(ariaLabel)}" onclick="openTravel(${record.id})">${body}</button>`;
  }
  return `<div class="${escapeAttr(classes.join(' '))}" style="${escapeAttr(style)}">${body}</div>`;
}

function toggleStatsYearFilter(year) {
  setStatsYear(currentStatsYear === year ? null : year);
}

function setStatsTrendMetric(metric) {
  currentStatsTrendMetric = metric === 'count' ? 'count' : 'days';
  const host = document.getElementById('years-trend-card-host');
  if (host) host.outerHTML = renderYearsTrendCard(_lastStatsByYear, currentStatsYear);
}

function renderYearsTrendCard(byYear, selectedYear) {
  const rows = [...(byYear || [])].sort((a, b) => Number(a.year) - Number(b.year));
  if (rows.length < 2) return '';
  const metric = currentStatsTrendMetric === 'count' ? 'count' : 'days';
  const values = rows.map(r => Number(r[metric] || 0));
  const maxVal = Math.max(...values, 1);
  const totalVal = values.reduce((a, b) => a + b, 0);
  const avgVal = (totalVal / rows.length).toLocaleString('pl-PL', { maximumFractionDigits: 1 });
  const peakRow = rows.reduce((best, cur) => (Number(cur[metric] || 0) >= Number(best[metric] || 0) ? cur : best), rows[0]);
  const unitLabel = metric === 'count' ? 'podróży' : 'dni';

  const bars = rows.map(row => {
    const val = Number(row[metric] || 0);
    const share = val > 0 ? Math.max(8, Math.round((val / maxVal) * 100)) : 0;
    const isPeak = Number(row.year) === Number(peakRow.year) && val > 0;
    const isActive = Number(selectedYear) === Number(row.year);
    const classes = ['year-trend-col'];
    if (isPeak) classes.push('peak');
    if (isActive) classes.push('active');
    return `<button type="button" class="${classes.join(' ')}" onclick="toggleStatsYearFilter(${Number(row.year)})" title="${row.year}: ${row.days} dni · ${row.count} ${pluralTrips(row.count)}">
      <span class="year-trend-val">${val}</span>
      <span class="year-trend-track"><span style="height:${share}%"></span></span>
      <span class="year-trend-lbl">${row.year}</span>
    </button>`;
  }).join('');

  const actionsHtml = `<div class="loc-group-toggle" role="group" aria-label="Metryka trendu">
    <button type="button" class="loc-group-toggle-btn${metric === 'days' ? ' active' : ''}" onclick="setStatsTrendMetric('days')">Dni</button>
    <button type="button" class="loc-group-toggle-btn${metric === 'count' ? ' active' : ''}" onclick="setStatsTrendMetric('count')">Podróże</button>
  </div>`;

  return `<div id="years-trend-card-host" class="chart-card years-trend-card">
    <div class="section-header stats-card-header">
      <div class="section-title">📈 Podróże w latach</div>
      ${actionsHtml}
    </div>
    <div class="years-trend-summary">
      <span>Rekord: <strong>${peakRow.year} (${peakRow[metric]} ${unitLabel})</strong></span>
      <span>Średnio: <strong>${avgVal} ${unitLabel}/rok</strong></span>
      <span class="years-trend-hint">Kliknij słupek, aby filtrować rok</span>
    </div>
    <div class="years-trend-scroll">
      <div class="years-trend-grid" style="--years-count:${rows.length}">${bars}</div>
    </div>
  </div>`;
}

function renderRatingDistribution(distribution, totalTrips) {
  const rows = Array.isArray(distribution) ? distribution.filter(r => Number(r.count) > 0) : [];
  if (!rows.length) return '';
  const ratedTotal = rows.reduce((sum, r) => sum + Number(r.count || 0), 0);
  const maxCount = Math.max(...rows.map(r => Number(r.count || 0)), 1);
  const bars = rows.map(row => {
    const val = Number(row.rating);
    const count = Number(row.count || 0);
    const pct = Math.round((count / ratedTotal) * 100);
    const width = Math.max(8, Math.round((count / maxCount) * 100));
    const label = val.toLocaleString('pl-PL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `<div class="rating-dist-row">
      <div class="rating-dist-label"><span class="rating-dist-star">★</span> ${escapeHtml(label)}</div>
      <div class="gbar-track"><div class="gbar-fill" style="width:${width}%;background:var(--orange)"></div></div>
      <div class="rating-dist-val">${count} <span>· ${pct}%</span></div>
    </div>`;
  }).join('');

  return renderSectionCard({
    title: '⭐ Rozkład ocen',
    subtitle: `Oceniono ${ratedTotal} z ${totalTrips || ratedTotal} ${pluralTrips(totalTrips || ratedTotal)}`,
    subtitleClass: 'rating-dist-sub',
    body: `<div class="rating-dist-list">${bars}</div>`,
  });
}

function renderHallOfFame(hof, monthLabels = [], selectedYear = null) {
  const records = hallOfFameRecords(hof, monthLabels);
  if (!records.length) return '';
  const secondaryKeys = new Set(['longest_streak', 'longest_gap']);
  const primary = records.filter(r => !secondaryKeys.has(r.key));
  const secondary = records.filter(r => secondaryKeys.has(r.key));
  const title = selectedYear ? `🏆 Rekordy ${selectedYear}` : '🏆 Hall of Fame';
  const moreHtml = secondary.length
    ? `<details class="hof-more">
        <summary class="hof-more-toggle">Pokaż rekordy ciągłości i przerw (+${secondary.length})</summary>
        <div class="hof-grid hof-grid-secondary">${secondary.map(renderHallOfFameCard).join('')}</div>
      </details>`
    : '';
  return `<div class="hof-section">
    <div class="section-title hof-title-row">${escapeHtml(title)} <span class="hof-hint">${records.length} rekordów</span></div>
    <div class="hof-grid">${primary.map(renderHallOfFameCard).join('')}</div>
    ${moreHtml}
  </div>`;
}

function formatAmountLines(currencies) {
  if (!currencies.length) return '–';
  return currencies.map(([cur, amt]) =>
    `<span class="stat-amount-line">${Math.round(amt).toLocaleString('pl-PL')} <span>${escapeHtml(cur)}</span></span>`
  ).join('');
}

function pluralMonths(n) {
  if (n === 1) return 'miesiąc';
  return n < 5 ? 'miesiące' : 'miesięcy';
}

function renderOverviewContext(s, currentYear) {
  const cards = [];
  if (!currentYear && s.current_trip) {
    const ct = s.current_trip;
    cards.push(renderContextCard({
      icon: '🧳',
      label: 'Aktualnie w trasie',
      value: ct.name,
      sub: `dzień ${ct.days_in} z ${ct.days_total}`,
      onclick: `openTravel(${ct.id})`,
    }));
  }
  if (!currentYear && s.streak_months > 0) {
    cards.push(renderContextCard({
      icon: '🔥',
      label: 'Streak',
      value: `${s.streak_months} ${pluralMonths(s.streak_months)} z rzędu`,
      sub: 'co najmniej jedna podróż',
    }));
  }
  if (s.progress) {
    const total = Number(s.progress.total || 0);
    const described = Number(s.progress.described || 0);
    const pct = total > 0 ? Math.round((described / total) * 100) : 0;
    cards.push(renderContextCard({
      icon: '✍️',
      label: 'Kompletność opisów',
      value: `${described}/${total} (${pct}%)`,
      subHtml: `<div class="context-progress-track"><span style="width:${pct}%"></span></div><span>podróży opisanych · otwórz braki ›</span>`,
      onclick: `setStatsSection('quality')`,
    }));
  }
  if (!cards.length) return '';
  return `<div class="stats-context-grid">${cards.join('')}</div>`;
}

function renderOverviewMetrics(s, prev, currentYear, currencies) {
  const cards = [
    renderStatSummaryCard({
      tone: 'teal',
      icon: '🛫',
      value: s.flights,
      label: 'Lotów',
      extraHtml: prev ? yoyDelta(s.flights, prev.flights) : '',
    }),
    renderStatSummaryCard({
      tone: 'green',
      icon: '📷',
      value: s.albums,
      label: 'Albumów',
      extraHtml: prev ? yoyDelta(s.albums, prev.albums) : '',
    }),
    renderStatSummaryCard({
      tone: 'orange',
      icon: '⭐',
      value: s.avg_rating || '–',
      label: 'Śr. ocena',
      extraHtml: prev ? yoyDelta(s.avg_rating, prev.avg_rating) : '',
    }),
    renderStatSummaryCard({
      tone: 'blue',
      icon: '📆',
      value: s.avg_trip_days || '–',
      label: 'Śr. długość (dni)',
    }),
    renderStatSummaryCard({
      tone: 'rose',
      icon: '💰',
      valueHtml: formatAmountLines(currencies),
      label: currencies.length === 1 ? `${currencies[0][0]} wydane` : 'Wydane',
    }),
  ];
  if (!currentYear && s.locations != null) {
    const visitedPct = s.locations > 0 && s.visited_locations != null
      ? Math.round((Number(s.visited_locations) / Number(s.locations)) * 100)
      : null;
    cards.push(renderStatSummaryCard({
      tone: 'purple',
      icon: '🗂',
      value: s.locations,
      label: visitedPct != null ? `Miejsc w bazie (${visitedPct}% odwiedz.)` : 'Miejsc w bazie',
    }));
  }
  return `<div class="stats-grid">${cards.join('')}</div>`;
}

async function renderStats(params = null) {
  const renderGeneration = ++statsRenderGeneration;
  if (params !== null) applyStatsRouteParams(params);
  const view = document.getElementById('view');
  view.innerHTML = `<div class="page-header"><div class="page-title">Statystyki</div></div>` + skeletonCards(3);
  const s = await api(statsApiPath());
  if (
    renderGeneration !== statsRenderGeneration
    || currentTab !== 'stats'
  ) return;
  if (isApiError(s)) {
    view.innerHTML = emptyState({ icon: '📊', title: 'Nie udało się wczytać statystyk', message: apiErrorMessage(s, 'Spróbuj ponownie.') });
    return;
  }

  const months = ['','Sty','Lut','Mar','Kwi','Maj','Cze','Lip','Sie','Wrz','Paź','Lis','Gru'];
  _lastStatsByYear = Array.isArray(s.by_year) ? s.by_year : [];
  const yearsDesc = _lastStatsByYear.map(y => y.year).sort((a, b) => b - a);
  const filterBar = `<div class="sort-bar" style="margin-top:10px">
    <button class="sort-btn${!currentStatsYear ? ' active' : ''}" onclick="setStatsYear(null)">Wszystkie</button>
    ${yearsDesc.map(y => `<button class="sort-btn${currentStatsYear === y ? ' active' : ''}" onclick="setStatsYear(${y})">${y}</button>`).join('')}
  </div>`;

  let html = `<div class="page-header"><div class="page-title">Statystyki</div>${filterBar}</div>`;
  html += renderTabs(STATS_SECTIONS, currentStatsSection, {
    containerClass: 'stats-section-tabs',
    buttonClass: 'stats-section-tab',
    ariaLabel: 'Sekcje statystyk',
    onClick: section => `setStatsSection('${section.id}')`,
  });
  const heroLabel = currentStatsYear ? `Aktywność w ${currentStatsYear}` : 'Wszystkie podróże';
  const heroCurrencies = Object.entries(s.amount_by_currency || {});
  const prev = s.prev_period;

  if (currentStatsSection === 'overview') {
  html += `<div class="hero-card">
    <div class="hero-label">${escapeHtml(heroLabel)}${prev ? ` &nbsp;·&nbsp; <span style="opacity:0.6">vs ${prev.year}</span>` : ''}</div>
    ${renderHeroMetrics([
      { value: s.total_trips, label: currentStatsYear ? 'podróży w roku' : 'podróży', extraHtml: prev ? yoyDelta(s.total_trips, prev.total_trips) : '' },
      { value: s.total_days, label: 'dni w trasie', extraHtml: prev ? yoyDelta(s.total_days, prev.total_days) : '' },
      { value: s.countries, label: 'krajów', extraHtml: prev ? yoyDelta(s.countries, prev.countries) : '' },
      { value: s.visited_locations || 0, label: 'odwiedzonych miejsc', extraHtml: prev ? yoyDelta(s.visited_locations || 0, prev.visited_locations || 0) : '' },
    ])}
  </div>`;
  html += renderOverviewContext(s, currentStatsYear);
  html += renderOverviewMetrics(s, prev, currentStatsYear, heroCurrencies);
  html += renderHallOfFame(s.hall_of_fame, months, currentStatsYear);
  }

  html += '<div class="stats-2col">';
  let sectionItems = 0;
  if (currentStatsSection === 'overview') {
    const yearsTrendHtml = renderYearsTrendCard(_lastStatsByYear, currentStatsYear);
    if (yearsTrendHtml) {
      html += yearsTrendHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'yearbook') {
    const yearbookHtml = renderYearbook(s.yearbook, currentStatsYear);
    if (yearbookHtml) {
      html += yearbookHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'costs') {
    const costTimelineHtml = renderCostTimeline(s.cost_timeline, s.cost_coverage);
    if (costTimelineHtml) {
      html += costTimelineHtml;
      sectionItems++;
    }
    const costSummaryHtml = renderCostSummary(s.cost_summary);
    if (costSummaryHtml) {
      html += costSummaryHtml;
      sectionItems++;
    }
    const costPurposeHtml = renderCostByPurpose(s.cost_by_purpose);
    if (costPurposeHtml) {
      html += costPurposeHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'quality') {
    const dataQualityHtml = renderDataQuality(s.data_quality);
    if (dataQualityHtml) {
      html += dataQualityHtml;
      sectionItems++;
    }
    const locationQualityHtml = renderLocationDataQuality(s.location_quality);
    if (locationQualityHtml) {
      html += locationQualityHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'countries') {
    _lastCountriesPayload = s;
    const countryMilestonesHtml = renderCountryMilestones(s.country_milestones, currentStatsYear);
    if (countryMilestonesHtml) {
      html += countryMilestonesHtml;
      sectionItems++;
    }
    const topCountriesHtml = renderTopCountriesCard(s, currentStatsYear);
    if (topCountriesHtml) {
      html += topCountriesHtml;
      sectionItems++;
    }
    const topPlacesHtml = renderTopPlacesCard(s.top_places);
    if (topPlacesHtml) {
      html += topPlacesHtml;
      sectionItems++;
    }
    const locTypesHtml = renderLocationTypesCard(s.country_history?.top_location_types);
    if (locTypesHtml) {
      html += locTypesHtml;
      sectionItems++;
    }
    const mapped = (s.top_places || []).filter(p => p.lat != null && p.lon != null);
    if (mapped.length) {
      html += renderSectionCard({
        title: '🗺 Top miejsca na mapie',
        className: 'chart-card stats-map-card',
        body: '<div id="stats-mini-map" class="stats-mini-map"></div>',
      });
      sectionItems++;
    }
    const countryHistoryHtml = renderCountryHistory(s.country_history, currentStatsYear);
    if (countryHistoryHtml) {
      html += countryHistoryHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'overview' && s.purposes && s.purposes.length) {
    html += renderSectionCard({
      title: '🎯 Cel podróży',
      body: svgDonut(s.purposes.map(p => ({ name: p.name || 'Inne', count: p.count }))),
    });
    sectionItems++;
  }
  if (currentStatsSection === 'overview' && s.rating_distribution && s.rating_distribution.length) {
    const ratingDistHtml = renderRatingDistribution(s.rating_distribution, s.total_trips);
    if (ratingDistHtml) {
      html += ratingDistHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'participants') {
    const styleCardsHtml = renderParticipantStyleCards(s.participant_summary);
    if (styleCardsHtml) {
      html += styleCardsHtml;
      sectionItems++;
    }
    const participantsCardHtml = renderParticipantsRankingCard(s.participants);
    if (participantsCardHtml) {
      html += participantsCardHtml;
      sectionItems++;
    }
  }
  if (currentStatsSection === 'overview' && !currentStatsYear && s.heatmap && s.heatmap.length) {
    html += renderSectionCard({
      title: '🗓 Kalendarz podróży',
      className: 'chart-card heatmap-card',
      body: svgHeatmap(s.heatmap),
    });
    sectionItems++;
  } else if (currentStatsSection === 'overview' && currentStatsYear && s.by_month && s.by_month.length) {
    const maxM = Math.max(...s.by_month.map(m => m.days), 1);
    const rows = s.by_month.map(m =>
      '<div class="purpose-row"><div class="purpose-name">'+months[m.month]+'</div>'+simpleBar(m.days,maxM,'var(--orange)')+'<div class="purpose-count">'+m.days+'</div></div>'
    ).join('');
    html += renderSectionCard({
      title: '🗓 Dni w trasie wg miesięcy',
      className: 'purpose-bar',
      body: rows,
    });
    sectionItems++;
  }
  if (currentStatsSection === 'costs' && ((s.top_expensive_by_currency && s.top_expensive_by_currency.length) || (s.top_expensive && s.top_expensive.length))) {
    const body = renderCurrencyRankingGroups(
      s.top_expensive_by_currency,
      s.top_expensive,
      (t, i) => renderCostRankingRow(t, i, {
        showIndex: true,
        valueHtml: `${parseFloat(t.amount).toLocaleString('pl-PL')} ${escapeHtml(t.currency || 'PLN')}`,
      }),
    );
    if (body) {
      html += renderSectionCard({
        title: '💰 Top 10 najdroższych wyjazdów',
        className: 'purpose-bar',
        body,
      });
      sectionItems++;
    }
  }
  if (currentStatsSection === 'costs' && ((s.cost_per_day_by_currency && s.cost_per_day_by_currency.length) || (s.cost_per_day && s.cost_per_day.length))) {
    const body = renderCurrencyRankingGroups(
      s.cost_per_day_by_currency,
      s.cost_per_day,
      (t, i) => renderCostRankingRow(t, i, {
        valueHtml: `${parseFloat(t.cost_per_day).toLocaleString('pl-PL')} ${escapeHtml(t.currency || 'PLN')}/d`,
      }),
    );
    if (body) {
      html += renderSectionCard({
        title: '💸 Najdroższe wyjazdy per dzień',
        className: 'purpose-bar',
        body,
      });
      sectionItems++;
    }
  }
  if (sectionItems === 0 && currentStatsSection !== 'overview') {
    const emptyMessages = {
      yearbook: 'Brak podróży do pokazania w roczniku.',
      countries: 'Brak danych o krajach i miejscach dla wybranego zakresu.',
      costs: 'Brak wpisanych kosztów dla wybranego zakresu.',
      participants: 'Brak uczestników przypisanych do podróży w tym zakresie.',
      quality: 'Brak podróży do oceny jakości danych w tym zakresie.',
    };
    html += renderEmptyCard(
      STATS_SECTIONS.find(section => section.id === currentStatsSection)?.label || 'Brak danych',
      emptyMessages[currentStatsSection] || 'Brak danych dla wybranego zakresu.',
      {
        className: 'chart-card stats-empty-card',
        messageClass: 'stats-empty-text',
      }
    );
  }
  html += '</div><div style="height:16px"></div>';
  view.innerHTML = html;

  initStatsMiniMap(s.top_places || []);
}

function initStatsMiniMap(places) {
  const el = document.getElementById('stats-mini-map');
  if (!el || typeof L === 'undefined') return;
  const mapped = places.filter(p => p.lat != null && p.lon != null);
  if (!mapped.length) return;

  const m = L.map(el, { zoomControl: false, attributionControl: false, scrollWheelZoom: false });
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(m);

  const markers = mapped.map(p => {
    const icon = createColorIcon(p.location_type);
    const marker = L.marker([p.lat, p.lon], { icon });
    marker.bindTooltip(`${p.location_name} · ${p.visit_count}×`, { direction: 'top', offset: [0, -32] });
    marker.on('click', () => showTravelOnMap([p.id]));
    return marker;
  });
  const group = L.featureGroup(markers).addTo(m);
  m.fitBounds(group.getBounds(), { padding: [24, 24], maxZoom: 6 });
}
