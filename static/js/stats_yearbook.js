function yearbookTripMeta(trip) {
  const parts = [
    `${fmtDate(trip.start_date)} - ${fmtDate(trip.end_date)}`,
    `${trip.days || 0} dni`,
  ];
  if (trip.purpose) parts.push(escapeHtml(trip.purpose));
  if (trip.rating) parts.push(stars(trip.rating));
  if (trip.amount > 0) parts.push(formatCost(trip.amount, trip.currency || 'PLN'));
  return parts.join(' · ');
}

function yearbookHighlight(label, trip, valueHtml, subHtml = '') {
  if (!trip) return '';
  const tag = trip.id ? 'button' : 'div';
  const actionAttr = trip.id ? ` type="button" onclick="openTravel(${trip.id})"` : '';
  return `<${tag} class="yearbook-highlight"${actionAttr}>
    <div class="yearbook-highlight-label">${escapeHtml(label)}</div>
    <div class="yearbook-highlight-value">${valueHtml}</div>
    <div class="yearbook-highlight-name">${escapeHtml(trip.name || '(bez nazwy)')}</div>
    ${subHtml ? `<div class="yearbook-highlight-sub">${subHtml}</div>` : ''}
  </${tag}>`;
}

function yearbookCountryChips(countries, emptyText, tone = '') {
  if (!countries || !countries.length) return `<span class="yearbook-muted">${escapeHtml(emptyText)}</span>`;
  const toneClass = tone ? ` ${tone}` : '';
  return countries.map(c => `<button type="button" class="yearbook-chip yearbook-chip-btn${toneClass}" onclick="openCountryInLocations('${jsStringArg(c.name || '')}')">${escapeHtml(c.name)}${c.trips > 1 ? ` · ${c.trips}×` : ''}</button>`).join('');
}

function yearbookMonthLabel(month) {
  const monthLabels = ['', 'Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];
  return monthLabels[Number(month)] || month;
}

function renderYearbookMetric(value, label) {
  return `<div class="yearbook-story-metric">
    <strong>${escapeHtml(String(value))}</strong>
    <span>${escapeHtml(label)}</span>
  </div>`;
}

function yearbookSpendLabel(amountByCurrency) {
  const entries = Object.entries(amountByCurrency || {}).filter(([, amt]) => Number(amt) > 0);
  if (!entries.length) return '';
  return entries.map(([cur, amt]) => formatCost(amt, cur)).join(' · ');
}

function renderYearbookStory(chapter) {
  const story = chapter.story || {};
  const featuredTrip = chapter.featured_trip || chapter.highlights?.best_rated || chapter.highlights?.longest;
  const featuredHtml = featuredTrip
    ? `<button class="yearbook-featured" type="button" onclick="openTravel(${featuredTrip.id})">
        <span class="yearbook-mini-label">Podróż roku</span>
        <strong>${escapeHtml(featuredTrip.name || '(bez nazwy)')}</strong>
        <span>${yearbookTripMeta(featuredTrip)}</span>
      </button>`
    : `<div class="yearbook-featured yearbook-featured-empty">
        <span class="yearbook-mini-label">Podróż roku</span>
        <strong>Brak danych</strong>
      </div>`;

  const metrics = [
    renderYearbookMetric(chapter.trips || 0, pluralTrips(chapter.trips || 0)),
    renderYearbookMetric(chapter.days || 0, 'dni'),
    renderYearbookMetric(chapter.countries || 0, 'krajów'),
    renderYearbookMetric(chapter.new_countries_count || 0, 'nowych'),
    renderYearbookMetric(chapter.returning_countries_count || 0, 'powrotów'),
  ];
  if (Number(chapter.locations_count || 0) > 0) {
    metrics.push(renderYearbookMetric(chapter.locations_count, 'miejsc'));
  }
  if (Number(chapter.flights || 0) > 0) {
    metrics.push(renderYearbookMetric(chapter.flights, 'lotów'));
  }
  const spendText = yearbookSpendLabel(chapter.amount_by_currency);

  return `<div class="yearbook-story">
    <div class="yearbook-story-copy">
      <div class="yearbook-story-title">${escapeHtml(story.title || `Rok ${chapter.year}`)}</div>
      <p>${escapeHtml(story.summary || 'Najważniejsze liczby i podróże z tego roku są zebrane poniżej.')}</p>
      <div class="yearbook-story-metrics">${metrics.join('')}</div>
      ${spendText ? `<div class="yearbook-spend-line">💸 Wydane w roku: <strong>${spendText}</strong></div>` : ''}
    </div>
    ${featuredHtml}
  </div>`;
}

function renderYearbookMonths(chapter) {
  const monthMap = new Map((chapter.months || []).map(item => [Number(item.month), Number(item.days || 0)]));
  if (!monthMap.size) return '';
  const maxDays = Math.max(...monthMap.values(), 1);
  const bars = Array.from({ length: 12 }, (_, index) => {
    const month = index + 1;
    const days = monthMap.get(month) || 0;
    const share = days ? Math.max(12, Math.round((days / maxDays) * 100)) : 0;
    return `<div class="yearbook-month${days ? ' has-days' : ''}" title="${yearbookMonthLabel(month)}: ${days} dni">
      <div class="yearbook-month-days">${days || ''}</div>
      <div class="yearbook-month-track">
        <span class="yearbook-month-bar" style="--month-share: ${share}%"></span>
      </div>
      <span>${yearbookMonthLabel(month)}</span>
    </div>`;
  }).join('');

  return `<div class="yearbook-months">
    <div class="yearbook-mini-label">Rytm roku (dni w trasie)</div>
    <div class="yearbook-month-grid">${bars}</div>
  </div>`;
}

function renderYearbookParticipants(chapter) {
  const people = Array.isArray(chapter.top_participants) ? chapter.top_participants : [];
  if (!people.length) return '';
  return `<div class="yearbook-participants">
    <div class="yearbook-mini-label">Towarzysze roku</div>
    <div class="yearbook-chip-row">
      ${people.map(person => `<span class="yearbook-person-chip">${escapeHtml(person.name)} <strong>${person.trips}×</strong></span>`).join('')}
    </div>
  </div>`;
}

function renderYearbookTripRow(t) {
  return `<button class="yearbook-trip" type="button" onclick="openTravel(${t.id})">
    <span class="yearbook-trip-name">${escapeHtml(t.name || '(bez nazwy)')}</span>
    <span class="yearbook-trip-meta">${yearbookTripMeta(t)}</span>
  </button>`;
}

function renderYearbookTripsBlock(chapter) {
  const trips = Array.isArray(chapter.trips_list) ? chapter.trips_list : [];
  if (!trips.length) {
    return `<div class="yearbook-trips">
      <div class="yearbook-mini-label">Podróże roku</div>
      <div class="yearbook-muted">Brak podróży do pokazania.</div>
    </div>`;
  }
  const initialLimit = 6;
  const primary = trips.slice(0, initialLimit);
  const rest = trips.slice(initialLimit);
  const moreHtml = rest.length
    ? `<details class="yearbook-more-trips">
        <summary>Pokaż pozostałe podróże (+${rest.length})</summary>
        ${rest.map(renderYearbookTripRow).join('')}
      </details>`
    : '';
  return `<div class="yearbook-trips">
    <div class="yearbook-mini-label">Podróże roku (${trips.length})</div>
    ${primary.map(renderYearbookTripRow).join('')}
    ${moreHtml}
  </div>`;
}

function renderYearbookChapterBody(chapter, selectedYear) {
  const highlights = chapter.highlights || {};
  const topMonth = chapter.top_month;
  const topMonthHtml = topMonth
    ? `<div class="yearbook-highlight">
        <div class="yearbook-highlight-label">Najaktywniejszy miesiąc</div>
        <div class="yearbook-highlight-value">${yearbookMonthLabel(topMonth.month)}</div>
        <div class="yearbook-highlight-name">${topMonth.days || 0} dni w trasie</div>
      </div>`
    : '';
  const highlightHtml = [
    yearbookHighlight('Najdłuższa', highlights.longest, `${highlights.longest?.days || 0} dni`, yearbookTripMeta(highlights.longest || {})),
    yearbookHighlight('Najwyżej oceniana', highlights.best_rated, highlights.best_rated?.rating ? stars(highlights.best_rated.rating) : '-', yearbookTripMeta(highlights.best_rated || {})),
    yearbookHighlight('Najwyższy koszt', highlights.priciest, highlights.priciest?.amount > 0 ? formatCost(highlights.priciest.amount, highlights.priciest.currency || 'PLN') : '-', yearbookTripMeta(highlights.priciest || {})),
    topMonthHtml,
  ].filter(Boolean).join('');

  const yearAction = selectedYear
    ? `<button class="section-action secondary" type="button" onclick="setStatsYear(null)">‹ Wszystkie lata</button>`
    : `<button class="section-action secondary" type="button" onclick="setStatsYear(${chapter.year})">Pokaż cały rok ${chapter.year}</button>`;

  return `<div class="yearbook-chapter-body">
    ${renderYearbookStory(chapter)}
    ${renderYearbookMonths(chapter)}
    ${highlightHtml ? `<div class="yearbook-highlights">${highlightHtml}</div>` : ''}
    ${renderYearbookParticipants(chapter)}
    <div class="yearbook-countries">
      <div>
        <div class="yearbook-mini-label">Nowe kraje (${chapter.new_countries_count || 0})</div>
        <div class="yearbook-chip-row">${yearbookCountryChips(chapter.new_countries, 'Brak nowych krajów', 'new')}</div>
      </div>
      <div>
        <div class="yearbook-mini-label">Powroty (${chapter.returning_countries_count || 0})</div>
        <div class="yearbook-chip-row">${yearbookCountryChips(chapter.returning_countries, 'Brak powrotów')}</div>
      </div>
    </div>
    ${renderYearbookTripsBlock(chapter)}
    <div class="yearbook-chapter-foot">${yearAction}</div>
  </div>`;
}

function renderYearbookChapter(chapter, { selectedYear = null, defaultOpen = true } = {}) {
  const storyTitle = chapter.story?.title || `Rok ${chapter.year}`;
  const featured = chapter.featured_trip || chapter.highlights?.best_rated || chapter.highlights?.longest;
  if (selectedYear) {
    return `<section class="yearbook-chapter yearbook-chapter-single">
      <div class="yearbook-head">
        <div>
          <div class="yearbook-year">${chapter.year}</div>
          <div class="yearbook-sub">${chapter.trips || 0} ${pluralTrips(chapter.trips || 0)} · ${chapter.days || 0} dni · ${chapter.countries || 0} krajów</div>
        </div>
        <button class="section-action secondary" type="button" onclick="setStatsYear(null)">‹ Wszystkie lata</button>
      </div>
      ${renderYearbookChapterBody(chapter, selectedYear)}
    </section>`;
  }

  return `<details class="yearbook-chapter yearbook-chapter-details"${defaultOpen ? ' open' : ''}>
    <summary class="yearbook-cover">
      <div class="yearbook-cover-left">
        <div class="yearbook-year">${chapter.year}</div>
        <div class="yearbook-cover-copy">
          <div class="yearbook-cover-title">${escapeHtml(storyTitle)}</div>
          <div class="yearbook-sub">${chapter.trips || 0} ${pluralTrips(chapter.trips || 0)} · ${chapter.days || 0} dni · ${chapter.countries || 0} krajów${chapter.new_countries_count ? ` · +${chapter.new_countries_count} nowe` : ''}</div>
        </div>
      </div>
      <div class="yearbook-cover-right">
        ${featured ? `<span class="yearbook-cover-featured">★ ${escapeHtml(featured.name || '')}</span>` : ''}
        <span class="yearbook-cover-chevron" aria-hidden="true">⌄</span>
      </div>
    </summary>
    ${renderYearbookChapterBody(chapter, selectedYear)}
  </details>`;
}

function toggleAllYearbookChapters(expand) {
  document.querySelectorAll('.yearbook-chapter-details').forEach((el, index) => {
    el.open = expand ? true : index === 0;
  });
}

function renderYearbook(yearbook, selectedYear) {
  const source = Array.isArray(yearbook) ? yearbook : [];
  const chapters = selectedYear ? source.filter(chapter => chapter.year === selectedYear) : source;
  if (!chapters.length) return '';
  const subtitle = selectedYear
    ? `Najważniejsze momenty z ${selectedYear}.`
    : `Wszystkie ${chapters.length} ${pluralYears(chapters.length)} jako rozdziały — kliknij rok, żeby rozwinąć.`;
  const actionsHtml = !selectedYear && chapters.length > 1
    ? `<div class="yearbook-bulk-actions">
        <button type="button" class="loc-atlas-sort-btn" onclick="toggleAllYearbookChapters(true)">Rozwiń wszystkie</button>
        <button type="button" class="loc-atlas-sort-btn" onclick="toggleAllYearbookChapters(false)">Zwiń starsze</button>
      </div>`
    : '';
  return renderSectionCard({
    title: '📖 Rocznik podróży',
    className: 'chart-card yearbook-card',
    headerClass: 'section-header stats-card-header',
    actionsHtml,
    body: `<div class="yearbook-subtitle">${escapeHtml(subtitle)}</div>
      ${chapters.map((chapter, index) => renderYearbookChapter(chapter, {
        selectedYear,
        defaultOpen: Boolean(selectedYear) || index === 0,
      })).join('')}`,
  });
}
