/* Location data quality worklist view, filters, grouping and assignment. */

let currentLocationTodoFilter = getPref('locationTodoFilter', 'all');
let currentLocationTodoSort = getPref('locationTodoSort', 'priority');
let currentLocationTodoGroup = getPref('locationTodoGroup', 'none');
let locationTodoDataCache = null;
let locationTodoLoadPromise = null;
let locationTodoRenderGeneration = 0;

async function getLocationTodoData() {
  if (locationTodoDataCache) return locationTodoDataCache;
  if (locationTodoLoadPromise) return locationTodoLoadPromise;
  const requestVersion = getFrontendDataCacheVersion();
  const pending = api('/api/locations/todo').then(data => {
    if (requestVersion !== getFrontendDataCacheVersion()) {
      return getLocationTodoData();
    }
    if (data && !data.error) locationTodoDataCache = data;
    return data;
  }).finally(() => {
    if (locationTodoLoadPromise === pending) locationTodoLoadPromise = null;
  });
  locationTodoLoadPromise = pending;
  return pending;
}

registerDataCacheInvalidator(() => {
  locationTodoDataCache = null;
  locationTodoLoadPromise = null;
});

const LOCATION_TODO_SORTS = [
  { key: 'priority', label: 'Priorytet' },
  { key: 'missing_desc', label: 'Najwięcej braków' },
  { key: 'country_name', label: 'Kraj i nazwa' },
  { key: 'name_asc', label: 'Nazwa A-Z' },
  { key: 'visit_count_asc', label: 'Najmniej wizyt' },
];

const LOCATION_TODO_BADGE_TONES = {
  missing_gps: 'orange',
  missing_address: 'purple',
  missing_notes: 'blue',
  not_visited: 'green',
};

const LOCATION_TODO_GROUPS = [
  { key: 'none', label: 'Bez grupowania' },
  { key: 'country', label: 'Kraj' },
  { key: 'missing', label: 'Typ braku' },
];

const LOCATION_TODO_MISSING_GROUP_ORDER = [
  'missing_gps',
  'missing_address',
  'missing_notes',
  'not_visited',
];

const LOCATION_TODO_ACTIONS = {
  missing_gps: { label: 'GPS', focus: 'gps' },
  missing_address: { label: 'Adres', focus: 'address' },
  missing_notes: { label: 'Notatki', focus: 'notes' },
  not_visited: { label: 'Przypisz', view: 'assign' },
};

function openLocationTodoView() {
  showTab('locationTodo');
}

function setLocationTodoFilter(filter) {
  currentLocationTodoFilter = filter || 'all';
  savePref('locationTodoFilter', currentLocationTodoFilter === 'all' ? null : currentLocationTodoFilter);
  syncLocationTodoRoute();
  renderLocationTodo();
}

function setLocationTodoSort(sort) {
  currentLocationTodoSort = sort || 'priority';
  savePref('locationTodoSort', currentLocationTodoSort === 'priority' ? null : currentLocationTodoSort);
  syncLocationTodoRoute();
  renderLocationTodo();
}

function setLocationTodoGroup(group) {
  currentLocationTodoGroup = group || 'none';
  savePref('locationTodoGroup', currentLocationTodoGroup === 'none' ? null : currentLocationTodoGroup);
  syncLocationTodoRoute();
  renderLocationTodo();
}

function resetLocationTodoControls() {
  currentLocationTodoFilter = 'all';
  currentLocationTodoSort = 'priority';
  currentLocationTodoGroup = 'none';
  savePref('locationTodoFilter', null);
  savePref('locationTodoSort', null);
  savePref('locationTodoGroup', null);
  syncLocationTodoRoute();
  renderLocationTodo();
}

function renderLocationTodoControls({ filters, totalItems, visibleItems }) {
  const activeFilter = filters.find(f => f.key === currentLocationTodoFilter);
  const activeSort = LOCATION_TODO_SORTS.find(s => s.key === currentLocationTodoSort) || LOCATION_TODO_SORTS[0];
  const activeGroup = LOCATION_TODO_GROUPS.find(g => g.key === currentLocationTodoGroup) || LOCATION_TODO_GROUPS[0];
  const details = [];
  if (activeFilter) details.push(activeFilter.label);
  if (activeSort.key !== 'priority') details.push(activeSort.label);
  if (activeGroup.key !== 'none') details.push(`Grupowanie: ${activeGroup.label}`);
  const hasActiveControls = currentLocationTodoFilter !== 'all'
    || currentLocationTodoSort !== 'priority'
    || currentLocationTodoGroup !== 'none';
  return renderFilterPanel({
    controls: [
      {
        label: 'Typ braku',
        id: 'location-todo-filter-select',
        onchange: 'setLocationTodoFilter(this.value)',
        options: filters,
        selectedValue: currentLocationTodoFilter,
        valueKey: 'key',
        emptyOption: { key: 'all', label: 'Wszystkie braki' },
      },
      {
        label: 'Sortowanie',
        id: 'location-todo-sort-select',
        onchange: 'setLocationTodoSort(this.value)',
        options: LOCATION_TODO_SORTS,
        selectedValue: currentLocationTodoSort,
        valueKey: 'key',
      },
      {
        label: 'Grupowanie',
        id: 'location-todo-group-select',
        onchange: 'setLocationTodoGroup(this.value)',
        options: LOCATION_TODO_GROUPS,
        selectedValue: currentLocationTodoGroup,
        valueKey: 'key',
      },
    ],
    gridClass: 'aux-filter-grid location-todo-filter-grid',
    summary: {
      count: visibleItems,
      countLabel: worklistCountLabel(visibleItems),
      detail: details.length ? details : `${totalItems} miejsc wymaga uwagi`,
      resetOnclick: hasActiveControls ? 'resetLocationTodoControls()' : '',
    },
  });
}

function locationTodoRouteQuery() {
  const parts = [];
  if (currentLocationTodoFilter && currentLocationTodoFilter !== 'all') {
    parts.push(`missing=${encodeURIComponent(currentLocationTodoFilter)}`);
  }
  if (currentLocationTodoSort && currentLocationTodoSort !== 'priority') {
    parts.push(`sort=${encodeURIComponent(currentLocationTodoSort)}`);
  }
  if (currentLocationTodoGroup && currentLocationTodoGroup !== 'none') {
    parts.push(`group=${encodeURIComponent(currentLocationTodoGroup)}`);
  }
  return parts.join('&');
}

function syncLocationTodoRoute() {
  if (!canUseHashRouter() || !window.history || !window.history.replaceState) return;
  const query = locationTodoRouteQuery();
  window.history.replaceState(null, '', '#/locations/todo' + (query ? '?' + query : ''));
}

function applyLocationTodoRouteParams(params = {}) {
  const filter = params.missing || params.filter;
  const sort = params.sort;
  const group = params.group;
  if (filter) currentLocationTodoFilter = filter;
  if (sort) currentLocationTodoSort = sort;
  if (group) currentLocationTodoGroup = group;
}

function locationTodoPriorityScore(item) {
  const keys = item.missing_keys || [];
  return (Number(item.missing_count || 0) * 10)
    + (keys.includes('missing_gps') ? 4 : 0)
    + (keys.includes('missing_address') ? 3 : 0)
    + (keys.includes('missing_notes') ? 2 : 0)
    + (keys.includes('not_visited') ? 1 : 0);
}

function compareLocationTodoText(a, b) {
  return compareLocationText(a, b);
}

function locationTodoSortRecord(item, index) {
  return {
    item,
    index,
    countryName: item.country_name || '',
    name: item.name || '',
    missingCount: Number(item.missing_count || 0),
    priorityScore: locationTodoPriorityScore(item),
    visitCount: Number(item.visit_count || 0),
  };
}

function compareLocationTodoName(a, b) {
  return compareLocationTodoText(a.name, b.name) || (a.index - b.index);
}

function compareLocationTodoCountryName(a, b) {
  return compareLocationTodoText(a.countryName, b.countryName)
    || compareLocationTodoText(a.name, b.name)
    || (a.index - b.index);
}

function sortLocationTodoItems(items) {
  const sorted = (items || []).map(locationTodoSortRecord);
  if (currentLocationTodoSort === 'missing_desc') {
    sorted.sort((a, b) => (b.missingCount - a.missingCount) || compareLocationTodoCountryName(a, b));
    return sorted.map(record => record.item);
  }
  if (currentLocationTodoSort === 'country_name') return sorted.sort(compareLocationTodoCountryName).map(record => record.item);
  if (currentLocationTodoSort === 'name_asc') return sorted.sort(compareLocationTodoName).map(record => record.item);
  if (currentLocationTodoSort === 'visit_count_asc') {
    sorted.sort((a, b) => (a.visitCount - b.visitCount) || compareLocationTodoCountryName(a, b));
    return sorted.map(record => record.item);
  }
  sorted.sort((a, b) => (b.priorityScore - a.priorityScore) || compareLocationTodoCountryName(a, b));
  return sorted.map(record => record.item);
}

function locationTodoBadgeItems(item, labels) {
  return (item.missing_keys || []).map(key => ({
    label: labels[key] || key,
    tone: LOCATION_TODO_BADGE_TONES[key] || 'orange',
  }));
}

function openLocationTodoAction(id, missingKey) {
  const action = LOCATION_TODO_ACTIONS[missingKey];
  if (!action) return openLocation(id);
  if (action.view === 'assign') return openLocationTodoTravelPicker(id);
  return openEditLocationModal(id, { focus: action.focus, returnToLocationTodo: true });
}

function buildLocationTodoTravelPickerList(travels, query = '') {
  const normalized = String(query || '').trim().toLocaleLowerCase('pl');
  const filtered = normalized
    ? (travels || []).filter(travel =>
      String(travel.name || '').toLocaleLowerCase('pl').includes(normalized)
      || String(travel.start_date || '').includes(normalized)
      || String(travel.purpose || '').toLocaleLowerCase('pl').includes(normalized))
    : (travels || []);
  if (!filtered.length) return '<div class="modal-list-empty">Brak pasujących podróży</div>';
  return filtered.map(travel => renderPickerRow({
    onclick: `selectLocationTodoTravel(${travel.id})`,
    iconHtml: purposeIcon(travel.purpose),
    iconClass: 'picker-row-icon',
    title: travel.name,
    subtitle: `${fmtDate(travel.start_date)} – ${fmtDate(travel.end_date)}`,
  })).join('');
}

function filterLocationTodoTravelPicker(query) {
  const overlay = document.getElementById('location-todo-travel-picker-overlay');
  const list = document.getElementById('location-todo-travel-picker-list');
  if (!overlay || !list) return;
  list.innerHTML = buildLocationTodoTravelPickerList(overlay._travels || [], query);
}

async function openLocationTodoTravelPicker(locationId) {
  if (!beginOverlayOpen('location-todo-travel-picker-overlay')) return;
  try {
    const [data, travels] = await Promise.all([getLocationTodoData(), getTravelList()]);
    const location = (data?.needs_attention || []).find(item => Number(item.id) === Number(locationId));
    if (!location) { toast('Nie znaleziono miejsca na liście braków', 'error'); return; }
    if (!Array.isArray(travels) || !travels.length) {
      toast('Najpierw dodaj podróż', 'info');
      return;
    }
    const overlay = mountSheetModal({
      id: 'location-todo-travel-picker-overlay',
      title: 'Przypisz do podróży',
      headerActionLabel: 'Anuluj',
      bodyHtml: `<div class="form-section">
        <div class="form-hint">${escapeHtml(location.name)} · wybierz podróż</div>
        <div class="search-box modal-search">
          <input type="search" placeholder="Szukaj podróży lub roku..." oninput="filterLocationTodoTravelPicker(this.value)">
        </div>
        <div id="location-todo-travel-picker-list" class="modal-scroll-list">
          ${buildLocationTodoTravelPickerList(travels)}
        </div>
      </div>`,
    });
    overlay._location = location;
    overlay._travels = travels;
  } finally {
    finishOverlayOpen('location-todo-travel-picker-overlay');
  }
}

function selectLocationTodoTravel(travelId) {
  const overlay = document.getElementById('location-todo-travel-picker-overlay');
  const location = overlay?._location;
  const travel = (overlay?._travels || []).find(item => Number(item.id) === Number(travelId));
  if (!location || !travel) return;
  closeModal(overlay);
  openConfirmAddLocation(
    travel.id,
    location.id,
    location.name,
    location.location_type,
    travel.start_date,
    travel.end_date,
    location.parent_location_id || null,
    location.parent_name || '',
  );
  const confirmOverlay = document.getElementById('loc-confirm-overlay');
  if (confirmOverlay) confirmOverlay._returnToLocationTodo = true;
}

function locationTodoActionsHtml(item) {
  const actions = (item.missing_keys || [])
    .map(key => ({ key, ...(LOCATION_TODO_ACTIONS[key] || {}) }))
    .filter(action => action.label);
  if (!actions.length) return '';
  return `<div class="worklist-card-actions">
    ${actions.map(action => `<button type="button" class="worklist-action-btn" onclick="event.stopPropagation(); openLocationTodoAction(${item.id}, '${jsStringArg(action.key)}')">${escapeHtml(action.label)}</button>`).join('')}
  </div>`;
}

function locationTodoTravelsHtml(item) {
  const travels = Array.isArray(item.travels) ? item.travels : [];
  if (!travels.length) {
    return `<div class="worklist-card-actions">
      <button type="button" class="worklist-action-btn" onclick="event.stopPropagation(); openLocation(${item.id})">Brak podróży · otwórz miejsce</button>
    </div>`;
  }
  return `<div class="worklist-card-actions">
    ${travels.map(travel => `<button type="button" class="worklist-action-btn" onclick="event.stopPropagation(); openTravel(${travel.id})">Podróż: ${escapeHtml(travel.name || '(bez nazwy)')}</button>`).join('')}
  </div>`;
}

function locationTodoCardHtml(item, labels) {
  const missingCount = Number(item.missing_count || (item.missing_keys || []).length || 0);
  const missingLabel = polishPlural(missingCount, 'brak', 'braki', 'braków');
  return renderWorklistCard({
    onclick: `openLocation(${item.id})`,
    iconHtml: locationIcon(item.location_type),
    title: item.name || '(bez nazwy)',
    editOnclick: `openEditLocationModal(${item.id}, { returnToLocationTodo: true })`,
    subtitle: `${item.location_type || ''} · ${item.country_name || ''} · ${item.visit_count || 0} wizyt · ${missingCount} ${missingLabel}`,
    badges: locationTodoBadgeItems(item, labels),
    actionsHtml: locationTodoTravelsHtml(item) + locationTodoActionsHtml(item),
  });
}

function locationTodoPrimaryMissingKey(item) {
  const keys = item.missing_keys || [];
  if (currentLocationTodoFilter !== 'all' && keys.includes(currentLocationTodoFilter)) {
    return currentLocationTodoFilter;
  }
  return LOCATION_TODO_MISSING_GROUP_ORDER.find(key => keys.includes(key)) || keys[0] || 'other';
}

function locationTodoGroupInfo(item, labels) {
  if (currentLocationTodoGroup === 'country') {
    const label = item.country_name || 'Bez kraju';
    return { key: `country:${label}`, label };
  }
  if (currentLocationTodoGroup === 'missing') {
    const key = locationTodoPrimaryMissingKey(item);
    return { key: `missing:${key}`, label: labels[key] || key };
  }
  return { key: 'all', label: '' };
}

function locationTodoGroupSortValue(group) {
  if (currentLocationTodoGroup !== 'missing') return group.label;
  const key = group.key.replace('missing:', '');
  const index = LOCATION_TODO_MISSING_GROUP_ORDER.indexOf(key);
  return index === -1 ? LOCATION_TODO_MISSING_GROUP_ORDER.length : index;
}

function groupLocationTodoItems(items, labels) {
  if (currentLocationTodoGroup === 'none') {
    return [{ key: 'all', label: '', items }];
  }
  const groups = new Map();
  items.forEach(item => {
    const info = locationTodoGroupInfo(item, labels);
    if (!groups.has(info.key)) groups.set(info.key, { ...info, items: [] });
    groups.get(info.key).items.push(item);
  });
  const grouped = [...groups.values()];
  if (currentLocationTodoGroup === 'missing') {
    grouped.sort((a, b) => {
      const av = locationTodoGroupSortValue(a);
      const bv = locationTodoGroupSortValue(b);
      return (av - bv) || compareLocationTodoText(a.label, b.label);
    });
    return grouped;
  }
  grouped.sort((a, b) => compareLocationTodoText(a.label, b.label));
  return grouped;
}

function renderLocationTodoGroupedList(items, labels) {
  const groups = groupLocationTodoItems(items, labels);
  if (currentLocationTodoGroup === 'none') {
    return renderCardList(items, item => locationTodoCardHtml(item, labels), { className: 'card-list worklist-list' });
  }
  return `<div class="card-list worklist-list location-todo-grouped-list">
    ${groups.map(group => `<section class="worklist-group">
      <div class="worklist-group-header">
        <div class="worklist-group-title">${escapeHtml(group.label)}</div>
        <div class="worklist-group-count">${group.items.length} ${worklistCountLabel(group.items.length)}</div>
      </div>
      <div class="worklist-group-items">
        ${group.items.map(item => locationTodoCardHtml(item, labels)).join('')}
      </div>
    </section>`).join('')}
  </div>`;
}

async function renderLocationTodo(params = {}) {
  const renderGeneration = ++locationTodoRenderGeneration;
  applyLocationTodoRouteParams(params);
  const view = document.getElementById('view');
  if (!locationTodoDataCache) {
    view.innerHTML = `<div class="page-header"><div class="page-title">Miejsca do uzupełnienia</div></div>` + skeletonCards(3);
  }
  const data = await getLocationTodoData();
  if (
    renderGeneration !== locationTodoRenderGeneration
    || document.getElementById('view') !== view
    || currentTab !== 'locationTodo'
  ) return;
  if (isApiError(data)) {
    view.innerHTML = emptyState({ icon: '📍', title: 'Nie udało się wczytać listy', message: apiErrorMessage(data, 'Spróbuj ponownie.') });
    return;
  }

  const labels = data.labels || {};
  const filters = Object.entries(labels)
    .map(([key, label]) => ({ key, label, count: data.counts?.[key] || 0 }))
    .filter(f => f.count > 0 || f.key === currentLocationTodoFilter);
  if (currentLocationTodoFilter !== 'all' && !filters.some(f => f.key === currentLocationTodoFilter)) {
    currentLocationTodoFilter = 'all';
  }
  if (!LOCATION_TODO_SORTS.some(s => s.key === currentLocationTodoSort)) {
    currentLocationTodoSort = 'priority';
  }
  if (!LOCATION_TODO_GROUPS.some(g => g.key === currentLocationTodoGroup)) {
    currentLocationTodoGroup = 'none';
  }
  const filteredItems = (data.needs_attention || []).filter(item =>
    currentLocationTodoFilter === 'all' || (item.missing_keys || []).includes(currentLocationTodoFilter)
  );
  const items = sortLocationTodoItems(filteredItems);
  const highPriorityCount = (data.needs_attention || []).filter(item => Number(item.missing_count || 0) >= 3).length;

  let html = `<div class="page-header">
    <div>
      <button class="back-btn" onclick="showTab('locations')">‹ Miejsca</button>
      <div class="page-title">Miejsca do uzupełnienia</div>
    </div>
  </div>`;
  html += renderLocationTodoControls({
    filters,
    totalItems: data.needs_attention?.length || 0,
    visibleItems: items.length,
  });
  html += `<div class="hero-card">
    <div class="hero-label">Jakość miejsc</div>
    ${renderHeroMetrics([
      { value: data.total || 0, label: 'miejsc w bazie' },
      { value: data.needs_attention?.length || 0, label: 'wymaga uwagi' },
      { value: items.length, label: 'na tej liście' },
      { value: highPriorityCount, label: 'wysoki priorytet' },
    ])}
  </div>`;

  if (!items.length) {
    html += emptyState({
      icon: '✅',
      title: 'Nie ma miejsc do uzupełnienia',
      message: currentLocationTodoFilter === 'all'
        ? 'Wszystkie miejsca wyglądają kompletnie.'
        : 'Ten typ braku nie występuje w miejscach.',
    });
    view.innerHTML = html;
    return;
  }

  html += renderLocationTodoGroupedList(items, labels);
  view.innerHTML = html;
}
