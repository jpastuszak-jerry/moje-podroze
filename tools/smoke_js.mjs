import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const appCssPath = path.join(repoRoot, 'static', 'css', 'app.css');
const utilsPath = path.join(repoRoot, 'static', 'js', 'utils.js');
const componentsPath = path.join(repoRoot, 'static', 'js', 'components.js');
const dictionariesPath = path.join(repoRoot, 'static', 'js', 'dictionaries.js');
const personsPath = path.join(repoRoot, 'static', 'js', 'persons.js');
const locationsPath = path.join(repoRoot, 'static', 'js', 'locations.js');
const locationTodoPath = path.join(repoRoot, 'static', 'js', 'location_todo.js');
const locationInspirationsPath = path.join(repoRoot, 'static', 'js', 'location_inspirations.js');
const trashPath = path.join(repoRoot, 'static', 'js', 'trash.js');
const mapPath = path.join(repoRoot, 'static', 'js', 'map.js');
const travelsPath = path.join(repoRoot, 'static', 'js', 'travels.js');
const todoPath = path.join(repoRoot, 'static', 'js', 'todo.js');
const statsPath = path.join(repoRoot, 'static', 'js', 'stats.js');
const statsYearbookPath = path.join(repoRoot, 'static', 'js', 'stats_yearbook.js');
const swPath = path.join(repoRoot, 'static', 'sw.js');
const wizardPath = path.join(repoRoot, 'static', 'js', 'wizard.js');

function classListStub(initial = []) {
  const classes = new Set(initial);
  return {
    add(...names) { names.forEach(name => classes.add(name)); },
    remove(...names) { names.forEach(name => classes.delete(name)); },
    contains(name) { return classes.has(name); },
    toggle(name, force) {
      const shouldAdd = force === undefined ? !classes.has(name) : Boolean(force);
      if (shouldAdd) classes.add(name);
      else classes.delete(name);
      return shouldAdd;
    },
    toString() { return [...classes].join(' '); },
  };
}

function elementStub() {
  let textContent = '';
  const el = {
    dataset: {},
    classList: classListStub(),
    style: {},
    innerHTML: '',
    get textContent() {
      return textContent;
    },
    set textContent(value) {
      textContent = String(value ?? '');
      this.innerHTML = textContent.replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[ch]));
    },
    removed: false,
    remove() { this.removed = true; },
    addEventListener() {},
    appendChild() {},
    attributes: {},
    contains(node) { return node === this; },
    getAttribute(name) { return this.attributes[name]; },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
  };
  return el;
}

function mountAwareElementStub(onInnerHTML) {
  const el = elementStub();
  let html = '';
  Object.defineProperty(el, 'innerHTML', {
    get() { return html; },
    set(value) {
      html = String(value ?? '');
      if (onInnerHTML) onInnerHTML(html);
    },
  });
  return el;
}

const context = {
  console,
  setTimeout,
  clearTimeout,
  navigator: { onLine: true },
  localStorage: {
    getItem() { return null; },
    setItem() {},
  },
  matchMedia() { return { matches: false }; },
  indexedDB: {
    open() { throw new Error('IndexedDB is not available in smoke tests'); },
  },
  window: {
    addEventListener() {},
  },
  document: {
    body: {
      appendChild() {},
      classList: classListStub(),
    },
    documentElement: {
      setAttribute() {},
    },
    createElement() {
      const el = elementStub();
      el.textContent = '';
      el.innerHTML = '';
      return el;
    },
    getElementById() { return null; },
    querySelectorAll() { return []; },
  },
};
context.globalThis = context;

vm.createContext(context);
vm.runInContext(fs.readFileSync(utilsPath, 'utf8'), context, { filename: utilsPath });
vm.runInContext(fs.readFileSync(componentsPath, 'utf8'), context, { filename: componentsPath });

function count(haystack, needle) {
  return (haystack.match(new RegExp(needle, 'g')) || []).length;
}

function decodeHtmlAttribute(value) {
  return String(value || '')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

const appCssSource = fs.readFileSync(appCssPath, 'utf8');
const utilsSource = fs.readFileSync(utilsPath, 'utf8');
const locationsSource = fs.readFileSync(locationsPath, 'utf8');
const locationTodoSource = fs.readFileSync(locationTodoPath, 'utf8');
const locationInspirationsSource = fs.readFileSync(locationInspirationsPath, 'utf8');
const trashSource = fs.readFileSync(trashPath, 'utf8');
const mapSource = fs.readFileSync(mapPath, 'utf8');
const travelsSource = fs.readFileSync(travelsPath, 'utf8');
const wizardSource = fs.readFileSync(wizardPath, 'utf8');
const inlineHandlerSource = fs.readdirSync(path.join(repoRoot, 'static', 'js'))
  .filter(file => file.endsWith('.js'))
  .map(file => fs.readFileSync(path.join(repoRoot, 'static', 'js', file), 'utf8'))
  .join('\n');
assert.match(appCssSource, /#view\.map-view-mode\s*\{\s*overflow:\s*hidden;/, 'mobile map view disables page scroll');
assert.match(appCssSource, /\.map-screen-shell[\s\S]*display:\s*flex[\s\S]*flex-direction:\s*column/, 'map screen uses a dedicated flex shell');
assert.match(appCssSource, /\.app-menu\s*\{[\s\S]*position:\s*fixed[\s\S]*top:\s*calc\(env\(safe-area-inset-top/, 'mobile app menu respects the iPhone safe area');
assert.match(appCssSource, /@media\s*\(min-width:\s*900px\)[\s\S]*\.app-menu[\s\S]*bottom:\s*calc\(env\(safe-area-inset-bottom/, 'desktop app menu moves into the sidebar');
assert.match(appCssSource, /@media\s*\(max-width:\s*600px\)[\s\S]*body\.auth-page[\s\S]*place-items:\s*start center/, 'mobile login starts above the iOS keyboard accessory area');
assert.match(appCssSource, /\.modal\s*\{[\s\S]*scroll-padding-bottom:\s*calc\(170px \+ var\(--safe-bottom\)\)/, 'modal forms keep focused fields above the iOS keyboard accessory area');
assert.match(appCssSource, /grid-template-columns:\s*minmax\(0,\s*1fr\)\s*minmax\(0,\s*1fr\)\s*34px\s*34px/, 'mobile map toolbar keeps filters and buttons in a fixed grid');
assert.match(appCssSource, /\.yearbook-trip-name\s*\{[\s\S]*min-width:\s*0[\s\S]*overflow-wrap:\s*anywhere/, 'yearbook trip names can wrap instead of overflowing');
assert.match(appCssSource, /\.yearbook-story\s*\{[\s\S]*grid-template-columns:\s*minmax\(0,\s*1\.35fr\)/, 'yearbook has a structured annual story layout');
assert.match(appCssSource, /\.yearbook-month-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(12/, 'yearbook month rhythm uses a stable 12-column grid');
assert.match(appCssSource, /@media\s*\(max-width:\s*620px\)[\s\S]*\.yearbook-trip\s*\{[\s\S]*flex-direction:\s*column/, 'mobile yearbook trips stack long names and metadata');
assert.match(appCssSource, /\.location-passport\s*\{[\s\S]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s*auto/, 'location detail has a structured passport layout');
assert.match(appCssSource, /\.location-text-preview[\s\S]*-webkit-line-clamp:\s*3/, 'long location descriptions are clamped on mobile');
assert.match(appCssSource, /\.location-card-description[\s\S]*-webkit-line-clamp:\s*2/, 'location cards keep descriptions to two lines');
assert.match(appCssSource, /\.popup-description-text[\s\S]*-webkit-line-clamp:\s*3/, 'map popup descriptions stay compact');
assert.match(appCssSource, /\.travel-route-map-pin[\s\S]*background:\s*#2563eb/, 'travel route markers use numbered blue pins');
assert.match(appCssSource, /\.map-route-banner-top[\s\S]*justify-content:\s*space-between/, 'travel routes expose a compact map banner');
assert.match(appCssSource, /\.map-route-days[\s\S]*overflow-x:\s*auto/, 'travel route day filters scroll horizontally on narrow screens');
assert.match(appCssSource, /\.map-route-missing-list[\s\S]*max-height:[\s\S]*overflow-y:\s*auto/, 'missing GPS route stops stay in a compact scrollable list');
assert.match(appCssSource, /\.map-route-missing-row[\s\S]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s*auto/, 'missing GPS route stops keep actions beside flexible names');
assert.match(appCssSource, /\.card-list > \.card[\s\S]*content-visibility:\s*auto/, 'large card lists skip offscreen layout work');
assert.match(appCssSource, /nth-child\(n\+13\)[\s\S]*animation:\s*none/, 'large card lists stop animating offscreen cards');
assert.doesNotMatch(mapSource, /L\.polyline/, 'travel route does not imply real paths with straight lines');
assert.match(mapSource, /function getMapLocationsData\(\)[\s\S]*mapLocationsLoaded[\s\S]*api\('\/api\/map-locations'\)/, 'map data is reused between map entries');
assert.doesNotMatch(mapSource, /showToast\(/, 'map error paths use the existing toast helper');
assert.doesNotMatch(
  inlineHandlerSource,
  /(?:onclick|onchange)[^\n]*'\$\{escapeAttr\(/,
  'dynamic JavaScript string arguments never use HTML-only attribute escaping',
);
assert.doesNotMatch(
  inlineHandlerSource,
  /(?:onclick|onchange)[^\n]*'\$\{(?!jsStringArg\()/,
  'every dynamic string interpolated into an inline handler uses JavaScript escaping',
);
assert.match(travelsSource, /onclick="openTravelRouteMap\(\$\{t\.id\}\)"/, 'travel map action passes only the travel id through HTML');
assert.doesNotMatch(travelsSource, /travelMapRoutePayload|showTravelRouteOnMap\('\$\{/, 'travel route data is not serialized into inline handlers');
assert.match(utilsSource, /function getAllLocations\([\s\S]*allLocationsCacheLoaded[\s\S]*api\('\/api\/locations'\)/, 'location data has an in-memory session cache');
assert.match(utilsSource, /function refreshCurrentView\(\)\s*\{\s*invalidateFrontendDataCaches\(\)/, 'pull to refresh clears in-memory data caches');
assert.match(utilsSource, /frontendDataCacheVersion \+= 1/, 'successful writes can invalidate in-flight frontend reads');
assert.match(utilsSource, /requestVersion !== getFrontendDataCacheVersion\(\)[\s\S]*return getAllLocations\(\)/, 'stale location responses are replaced with a fresh request');
assert.match(locationsSource, /const LOCATION_COLLATOR[\s\S]*new Intl\.Collator\('pl', \{ sensitivity: 'base' \}\)/, 'location sorting reuses one Polish collator');
assert.match(locationsSource, /function compareLocName\(a, b\)\s*\{\s*return compareLocationText\(a\.name, b\.name\);\s*\}/, 'location name sorting uses the shared text comparator');
assert.match(locationsSource, /\.sort\(compareLocationText\)/, 'location filter options use the shared text comparator');
assert.match(locationTodoSource, /function compareLocationTodoText\(a, b\)\s*\{\s*return compareLocationText\(a, b\);\s*\}/, 'location worklist reuses the main text comparator');
assert.match(locationsSource, /function filterLocPicker\(q\)[\s\S]*const query = String\(q \|\| ''\)\.trim\(\)\.toLowerCase\(\)/, 'location picker normalizes search text once');
const trickyInlineValue = "Xi'an \"Old Town\"\\route\n<script>";
const trickyInlineArg = context.jsStringArg(trickyInlineValue);
vm.runInContext(`globalThis.__trickyInlineValue = '${decodeHtmlAttribute(trickyInlineArg)}'`, context);
assert.equal(context.__trickyInlineValue, trickyInlineValue, 'JavaScript string arguments preserve quotes, slashes, newlines and markup safely');
assert.match(locationsSource, /const search = String\(currentLocationSearch[\s\S]*toLocaleLowerCase\('pl'\)/, 'location search filters the cached list locally');
assert.match(locationTodoSource, /function getLocationTodoData\(\)[\s\S]*locationTodoDataCache/, 'location worklist reuses its loaded payload');
assert.match(locationsSource, /function renderLocationBatches\(list, batches\)[\s\S]*requestIdleCallback[\s\S]*setTimeout/, 'large location lists render in responsive batches');
assert.match(locationsSource, /function locationCardBatches\(locs, batchSize = 60\)/, 'location cards have a bounded render batch size');
assert.match(locationsSource, /renderGeneration !== locationScreenRenderGeneration[\s\S]*document\.getElementById\('loc-list'\) !== list/, 'late location responses cannot render into a replaced view');
assert.match(mapSource, /function buildMapMarkerCache\(locations\)[\s\S]*allMapMarkers = \(locations \|\| \[\]\)\.map\(createMapMarker\)/, 'map markers are cached after loading data');
assert.match(mapSource, /if \(markerClusterGroup\.addLayers\) markerClusterGroup\.addLayers\(markers\)/, 'map marker rendering can add cached markers in batch');
assert.match(mapSource, /loadGeneration !== mapLoadGeneration[\s\S]*currentTab !== 'map'[\s\S]*map-container/, 'late map responses are ignored after navigation');
assert.match(travelsSource, /function getTravelList\(q = ''\)[\s\S]*travelListCache\.has\(key\)/, 'travel sorting and year filters reuse loaded data');
assert.match(travelsSource, /renderGeneration !== travelListRenderGeneration[\s\S]*travel-list/, 'late travel searches cannot replace newer results');
assert.match(wizardSource, /function wizardFilterPicker\(q\)[\s\S]*const query = String\(q \|\| ''\)\.trim\(\)\.toLowerCase\(\)/, 'wizard picker normalizes search text once');

const originalGetElementById = context.document.getElementById;
const originalLocalStorageGetItem = context.localStorage.getItem;
const appMenu = elementStub();
const appMenuButton = elementStub();
const themeIcon = elementStub();
const themeLabel = elementStub();
context.document.getElementById = id => ({
  'app-menu': appMenu,
  'app-menu-button': appMenuButton,
  'theme-icon': themeIcon,
  'theme-menu-label': themeLabel,
}[id] || null);
context.localStorage.getItem = () => 'dark';
context.setThemeIcon();
assert.equal(themeLabel.textContent, 'Ciemny', 'theme menu label follows the active theme');
assert.match(themeIcon.innerHTML, /M12 7a5/, 'theme menu icon renders the alternate theme action');
context.setAppMenuOpen(true);
assert.equal(appMenu.classList.contains('open'), true, 'app menu can be opened programmatically');
assert.equal(appMenuButton.getAttribute('aria-expanded'), 'true', 'app menu exposes expanded state');
context.toggleAppMenu({ stopPropagation() {} });
assert.equal(appMenu.classList.contains('open'), false, 'app menu button toggles the menu closed');
context.document.getElementById = originalGetElementById;
context.localStorage.getItem = originalLocalStorageGetItem;

assert.equal(context.daysCount('2025-07-11', '2025-07-12'), 2, 'travel days are inclusive');
assert.equal(context.daysCount('2025-07-11', '2025-07-11'), 1, 'same-day trip is one day');
assert.equal(context.daysCount('2025-07-12', '2025-07-11'), 0, 'negative ranges are clamped to zero');

const fourAndHalfStars = context.stars(4.5);
assert.equal(count(fourAndHalfStars, 'star-full'), 4, '4.5 rating has four full stars');
assert.equal(count(fourAndHalfStars, 'star-half'), 1, '4.5 rating has one half star');
assert.equal(count(context.stars(5), 'star-empty'), 0, '5.0 rating has no empty stars');

assert.equal(context.decorateApiError({}, 409).status, 409, 'API errors keep HTTP status');

const originalApi = context.api;
let allLocationsApiCalls = 0;
context.api = async path => {
  assert.equal(path, '/api/locations', 'location cache fetches the full list endpoint');
  allLocationsApiCalls += 1;
  return [{ id: 1, name: 'Helsinki' }];
};
context.invalidateFrontendDataCaches();
const [cachedLocationsA, cachedLocationsB] = await Promise.all([
  context.getAllLocations(),
  context.getAllLocations(),
]);
await context.getAllLocations();
assert.equal(allLocationsApiCalls, 1, 'location cache deduplicates concurrent and repeated loads');
assert.equal(cachedLocationsA, cachedLocationsB, 'location cache shares the loaded array');
context.invalidateFrontendDataCaches();
await context.getAllLocations();
assert.equal(allLocationsApiCalls, 2, 'location cache reloads after invalidation');

let resolveStaleLocations;
let staleLocationApiCalls = 0;
context.invalidateFrontendDataCaches();
context.api = async path => {
  assert.equal(path, '/api/locations', 'stale location cache test uses the list endpoint');
  staleLocationApiCalls += 1;
  if (staleLocationApiCalls === 1) {
    return new Promise(resolve => { resolveStaleLocations = resolve; });
  }
  return [{ id: 2, name: 'Fresh location' }];
};
const staleLocationLoad = context.getAllLocations();
context.invalidateFrontendDataCaches();
resolveStaleLocations([{ id: 1, name: 'Stale location' }]);
const refreshedLocations = await staleLocationLoad;
assert.equal(staleLocationApiCalls, 2, 'in-flight location data is reloaded after invalidation');
assert.equal(refreshedLocations[0].name, 'Fresh location', 'stale location data never repopulates the cache');

const originalFetch = context.fetch;
let mutationInvalidations = 0;
context.registerDataCacheInvalidator(() => { mutationInvalidations += 1; });
context.fetch = async () => ({
  status: 200,
  ok: true,
  async json() { return { ok: true }; },
});
await context.apiPost('/api/locations', { name: 'Test' });
assert.equal(mutationInvalidations, 1, 'successful mutations invalidate frontend caches');
await context.apiPut('/api/locations/1', { name: 'Updated' });
assert.equal(mutationInvalidations, 2, 'successful edits invalidate frontend caches');
await context.apiDelete('/api/locations/1');
assert.equal(mutationInvalidations, 3, 'successful deletes invalidate frontend caches');
context.fetch = async () => ({
  status: 409,
  ok: false,
  async json() { return { error: 'conflict' }; },
});
await context.apiPut('/api/locations/1', { name: 'Test' });
assert.equal(mutationInvalidations, 3, 'failed mutations keep valid frontend caches');
context.fetch = originalFetch;
context.api = originalApi;
context.invalidateFrontendDataCaches();
assert.equal(context.apiErrorMessage({ error: 'Not found', status: 404 }).includes('Not found'), false);
assert.equal(context.apiErrorMessage({ error: 'offline' }).startsWith('Brak'), true);

let actionCalls = 0;
const lockedAction = () => context.withActionLock('same-record', async () => {
  actionCalls += 1;
  await new Promise(resolve => setTimeout(resolve, 10));
  return 'done';
});
const actionResults = await Promise.all([lockedAction(), lockedAction(), lockedAction()]);
assert.equal(actionCalls, 1, 'concurrent duplicate actions run only once');
assert.equal(actionResults.filter(Boolean).length, 1, 'only one duplicate action returns a result');
assert.equal(context.beginOverlayOpen('same-modal'), true, 'modal opening can acquire a lock');
assert.equal(context.beginOverlayOpen('same-modal'), false, 'modal opening lock blocks duplicate sheets');
context.finishOverlayOpen('same-modal');
assert.equal(context.beginOverlayOpen('same-modal'), true, 'modal opening lock releases after render');
context.finishOverlayOpen('same-modal');

context.matchMedia = () => ({ matches: true });
const row = elementStub();
let afterCalls = 0;
assert.equal(context.removeWithSlide(row, () => { afterCalls += 1; }), true);
assert.equal(context.removeWithSlide(row, () => { afterCalls += 1; }), false);
assert.equal(afterCalls, 1, 'removeWithSlide callback is idempotent');
assert.equal(row.removed, true);

const clippedVisit = context.clipVisitDatesToTravelRange('2025-07-10', '2025-07-15', '2025-07-11', '2025-07-12');
assert.equal(clippedVisit.arrival, '2025-07-11');
assert.equal(clippedVisit.departure, '2025-07-12');

const tabsHtml = context.renderTabs(
  [{ id: 'first', label: 'Pierwsza' }, { id: 'second', label: 'Druga' }],
  'second',
  { containerClass: 'test-tabs', buttonClass: 'test-tab', ariaLabel: 'Test', onClick: item => `choose('${item.id}')` },
);
assert.match(tabsHtml, /test-tabs/, 'renderTabs keeps custom container class');
assert.match(tabsHtml, /aria-selected="true"[\s\S]*Druga/, 'renderTabs marks active tab');

const emptyCardHtml = context.renderEmptyCard('Brak danych', 'Nie ma nic do pokazania', {
  className: 'chart-card test-empty',
  messageClass: 'test-empty-text',
});
assert.match(emptyCardHtml, /test-empty-text/, 'renderEmptyCard keeps custom message class');
assert.match(emptyCardHtml, /Nie ma nic do pokazania/, 'renderEmptyCard renders message');

const sectionCardHtml = context.renderSectionCard({
  title: 'Sekcja',
  className: 'chart-card test-section',
  actionsHtml: '<button>Akcja</button>',
  headerClass: 'section-header test-header',
  body: '<p>Treść</p>',
});
assert.match(sectionCardHtml, /test-section/, 'renderSectionCard keeps custom card class');
assert.match(sectionCardHtml, /test-header/, 'renderSectionCard renders action header');
assert.match(sectionCardHtml, /<p>Treść<\/p>/, 'renderSectionCard keeps trusted body HTML');

const rankingHtml = context.renderRankingBars(
  [{ name: 'Ala', score: 10 }, { name: 'Ola', score: 5 }],
  { nameKey: 'name', valueKey: 'score', color: 'red' },
);
assert.match(rankingHtml, /gbar-row/, 'renderRankingBars renders rows');
assert.match(rankingHtml, /width:100%/, 'renderRankingBars scales top value to full width');

const selectOptionsHtml = context.renderSelectOptions(
  [{ key: 'all', label: 'All' }, { key: 'gps', label: 'GPS', count: 2 }],
  'gps',
  { valueKey: 'key' },
);
assert.match(selectOptionsHtml, /value="gps" selected/, 'renderSelectOptions marks selected object option');
assert.match(selectOptionsHtml, /GPS \(2\)/, 'renderSelectOptions renders option counts');
const unsafeSelectHtml = context.renderSelectOptions(
  [{ id: '1" autofocus', name: '<img src=x onerror=alert(1)>' }],
  '',
  { valueKey: 'id', labelKey: 'name' },
);
assert.match(unsafeSelectHtml, /value="1&quot; autofocus"/, 'renderSelectOptions escapes option values');
assert.match(unsafeSelectHtml, /&lt;img src=x onerror=alert\(1\)&gt;/, 'renderSelectOptions escapes option labels');

const locationFormUnsafeHtml = context.locationFormHtml({
  prefix: 'xss',
  countries: [{ id: '7" selected', name: '<b>Country</b>' }],
  locTypes: [{ id: 2, name: '<script>Type</script>' }],
  parentChangeHandler: 'noop()',
  saveBtnId: 'save-xss',
  saveBtnOnclick: 'saveXss()',
  saveBtnLabel: 'Zapisz',
});
assert.doesNotMatch(locationFormUnsafeHtml, /<b>Country<\/b>/, 'location form escapes country option HTML');
assert.doesNotMatch(locationFormUnsafeHtml, /<script>Type<\/script>/, 'location form escapes type option HTML');
assert.match(locationFormUnsafeHtml, /value="7&quot; selected"/, 'location form escapes option attributes');

const filterPanelHtml = context.renderFilterPanel({
  controls: [{
    label: 'Kind',
    id: 'kind-select',
    onchange: 'setKind(this.value)',
    options: ['A', 'B'],
    selectedValue: 'B',
  }],
  summary: {
    count: 0,
    countLabel: 'items',
    detail: 'No active filters',
    resetOnclick: 'resetFilters()',
  },
});
assert.match(filterPanelHtml, /aux-filter-panel/, 'renderFilterPanel renders shared filter shell');
assert.match(filterPanelHtml, /0 items/, 'renderFilterSummary keeps zero counts visible');
assert.match(filterPanelHtml, /resetFilters\(\)/, 'renderFilterSummary keeps reset action');

const badgesHtml = context.renderBadges([
  { label: 'Trip', tone: 'green' },
  { html: '<strong>5</strong>', tone: 'orange' },
]);
assert.match(badgesHtml, /badge-green/, 'renderBadges supports per-item tones');
assert.match(badgesHtml, /<strong>5<\/strong>/, 'renderBadges can render trusted HTML content');

const heroMetricsHtml = context.renderHeroMetrics([
  { value: 0, label: 'zero value' },
  { valueHtml: '<span>42</span>', label: 'raw value', extraHtml: '<em>delta</em>' },
]);
assert.match(heroMetricsHtml, /<div class="hero-val">0<\/div>/, 'renderHeroMetrics renders zero values');
assert.match(heroMetricsHtml, /<em>delta<\/em>/, 'renderHeroMetrics keeps trusted extra HTML');

const metricGridHtml = context.renderMetricGrid([
  { label: 'Days', value: 4 },
  { label: 'Rating', valueHtml: '<strong>5</strong>', className: 'rating' },
], {
  className: 'test-metrics',
  itemClass: 'test-metric',
  valueClass: 'test-value',
  labelClass: 'test-label',
  labelFirst: true,
});
assert.match(metricGridHtml, /test-metrics/, 'renderMetricGrid keeps custom grid class');
assert.match(metricGridHtml, /test-metric rating/, 'renderMetricItem keeps per-metric classes');
assert.match(metricGridHtml, /<strong>5<\/strong>/, 'renderMetricItem keeps trusted value HTML');

const statCardHtml = context.renderStatSummaryCard({
  tone: 'green',
  icon: 'i',
  value: 12,
  label: 'Wynik',
  extraHtml: '<em>+2</em>',
});
assert.match(statCardHtml, /stat-card sc-green/, 'renderStatSummaryCard keeps tone classes');
assert.match(statCardHtml, /<em>\+2<\/em>/, 'renderStatSummaryCard keeps trusted extra HTML');

const contextCardHtml = context.renderContextCard({
  icon: 'i',
  label: 'Aktualnie',
  value: 'Podróż',
  sub: 'dzień 2',
  onclick: 'openTravel(1)',
});
assert.match(contextCardHtml, /<button type="button"/, 'renderContextCard uses buttons for clickable cards');
assert.match(contextCardHtml, /context-clickable/, 'renderContextCard marks clickable cards');
assert.match(contextCardHtml, /openTravel\(1\)/, 'renderContextCard keeps click action');

const entityCardHtml = context.renderEntityCard({
  className: 'card completed',
  onclick: 'openItem(1)',
  icon: 'i',
  iconStyle: 'background:red',
  titleHtml: 'Item <strong>done</strong>',
  subtitles: ['subtitle > detail', { html: '<em>trusted</em>' }],
  metaHtml: '<div class="card-meta">meta</div>',
  trailingHtml: '<div class="card-chevron">›</div>',
});
assert.match(entityCardHtml, /card completed/, 'renderEntityCard keeps card classes');
assert.match(entityCardHtml, /openItem\(1\)/, 'renderEntityCard keeps click action');
assert.match(entityCardHtml, /Item <strong>done<\/strong>/, 'renderEntityCard supports trusted title HTML');
assert.match(entityCardHtml, /&gt;/, 'renderEntityCard escapes plain subtitles');
assert.match(entityCardHtml, /<em>trusted<\/em>/, 'renderEntityCard supports trusted subtitle HTML');
assert.match(entityCardHtml, /card-chevron/, 'renderEntityCard keeps trailing content');

const worklistCardHtml = context.renderWorklistCard({
  onclick: 'openTravel(2)',
  icon: '!',
  iconClass: 'card-icon worklist-icon warn',
  title: 'Do poprawy',
  editOnclick: 'openTodoEdit(2)',
  subtitle: '2 braki',
  badges: ['Bez oceny'],
  actionsHtml: '<div class="worklist-card-actions"><button type="button">GPS</button></div>',
});
assert.match(worklistCardHtml, /worklist-card-title-row/, 'renderWorklistCard renders title action row');
assert.match(worklistCardHtml, /openTodoEdit\(2\)/, 'renderWorklistCard keeps edit action');
assert.match(worklistCardHtml, /badge-orange/, 'renderWorklistCard renders missing-data badges');
assert.match(worklistCardHtml, /worklist-card-actions/, 'renderWorklistCard can render quick actions');

const pickerRowHtml = context.renderPickerRow({
  onclick: 'pick(1)',
  iconHtml: '<span>A</span>',
  title: 'Anna <Nowak>',
  subtitle: 'Rodzina',
});
assert.match(pickerRowHtml, /person-row/, 'renderPickerRow uses shared picker row class');
assert.match(pickerRowHtml, /pick\(1\)/, 'renderPickerRow keeps click action');
assert.match(pickerRowHtml, /Anna &lt;Nowak&gt;/, 'renderPickerRow escapes plain titles');
assert.match(pickerRowHtml, /modal-row-sub/, 'renderPickerRow renders subtitles');
assert.match(context.renderPickerRow({
  id: 'row-1',
  title: 'Row',
  plusHtml: '',
  actionsHtml: '<button>Go</button>',
}), /<button>Go<\/button>/, 'renderPickerRow can render action buttons');
assert.match(context.renderPickerRow({
  title: 'Styled',
  plusClass: 'custom-plus',
}), /custom-plus/, 'renderPickerRow keeps custom plus class');

const cardListHtml = context.renderCardList([{ id: 1 }, { id: 2 }], item => `<article>${item.id}</article>`, {
  className: 'card-list test-list',
});
assert.match(cardListHtml, /test-list/, 'renderCardList keeps custom list class');
assert.equal(count(cardListHtml, '<article>'), 2, 'renderCardList renders each item');

assert.deepEqual(
  JSON.parse(JSON.stringify(context.routeFromHash('#/travels/42'))),
  { name: 'travelDetail', params: { id: 42 } },
  'router parses travel detail hashes',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(context.routeFromHash('#/locations/todo'))),
  { name: 'locationTodo', params: {} },
  'router parses auxiliary location todo hashes',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(context.routeFromHash('#/locations/todo?missing=missing_gps&sort=visit_count_asc&group=country'))),
  { name: 'locationTodo', params: { missing: 'missing_gps', sort: 'visit_count_asc', group: 'country' } },
  'router keeps location todo filter params from hashes',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(context.routeFromHash('#/stats?section=costs&year=2025'))),
  { name: 'stats', params: { section: 'costs', year: '2025' } },
  'router keeps stats section and year params from hashes',
);
assert.equal(context.routePath('travelDetail', { id: 42 }), '/travels/42', 'router builds travel detail paths');
assert.equal(context.routePath('locationDetail', { id: 17 }), '/locations/17', 'router builds location detail paths');
assert.equal(context.routePath('todo'), '/stats/todo', 'router builds stats todo path');
assert.equal(
  context.routePath('stats', { section: 'yearbook', year: 2024 }),
  '/stats?section=yearbook&year=2024',
  'router builds shareable stats paths',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(context.routeFromHash('#/locations/wishlist?tab=collections&status=want'))),
  { name: 'locationWishlist', params: { tab: 'collections', status: 'want' } },
  'router parses the location inspirations route',
);
assert.equal(
  context.routePath('locationWishlist', { tab: 'collections', status: 'planning', sort: 'name_asc' }),
  '/locations/wishlist?tab=collections&status=planning&sort=name_asc',
  'router builds shareable location inspiration paths',
);

const originalWindowLocation = context.window.location;
const originalWindowHistory = context.window.history;
const originalWindowAddEventListener = context.window.addEventListener;
const originalRouterGetElementById = context.document.getElementById;
const originalRouterQuerySelectorAll = context.document.querySelectorAll;
const routerHashListeners = [];
const routerTabTravels = elementStub();
const routerTabStats = elementStub();
context.window.location = { hash: '' };
context.window.history = {
  replaceState(_state, _title, url) {
    context.window.location.hash = String(url);
  },
};
context.window.addEventListener = (event, handler) => {
  if (event === 'hashchange') routerHashListeners.push(handler);
};
context.document.querySelectorAll = selector => (selector === '.tab' ? [routerTabTravels, routerTabStats] : []);
context.document.getElementById = id => {
  if (id === 'view') return elementStub();
  if (id === 'tab-travels') return routerTabTravels;
  if (id === 'tab-stats') return routerTabStats;
  return null;
};
context.renderTravels = () => { context.__routerRendered = 'travels'; };
context.renderStats = () => { context.__routerRendered = 'stats'; };
context.renderLocations = () => { context.__routerRendered = 'locations'; };
context.renderMap = () => { context.__routerRendered = 'map'; };
context.renderTodo = () => { context.__routerRendered = 'todo'; };
context.renderLocationTodo = () => { context.__routerRendered = 'locationTodo'; };
context.renderLocationInspirations = () => { context.__routerRendered = 'locationWishlist'; };
context.openTravel = (id, options) => { context.__routerDetail = { type: 'travel', id, options }; };
context.openLocation = (id, options) => { context.__routerDetail = { type: 'location', id, options }; };
context.startRouter();
assert.equal(context.window.location.hash, '#/travels', 'router installs the default route');
assert.equal(context.__routerRendered, 'travels', 'router renders default route after replace');
assert.equal(routerTabTravels.classList.contains('active'), true, 'router marks the primary tab active');
context.navigateTo('travelDetail', { id: 42 });
assert.equal(context.window.location.hash, '#/travels/42', 'router navigation updates the hash');
routerHashListeners.at(-1)();
assert.deepEqual(
  JSON.parse(JSON.stringify(context.__routerDetail)),
  { type: 'travel', id: 42, options: { fromRouter: true } },
  'router renders travel details from hash changes',
);
context.showTab('stats');
assert.equal(context.window.location.hash, '#/stats', 'showTab delegates to the router when it is active');
routerHashListeners.at(-1)();
assert.equal(vm.runInContext('currentTab', context), 'stats', 'router keeps currentTab in sync with the route');
delete context.window.__spaRouterStarted;
context.window.location = originalWindowLocation;
context.window.history = originalWindowHistory;
context.window.addEventListener = originalWindowAddEventListener;
context.document.getElementById = originalRouterGetElementById;
context.document.querySelectorAll = originalRouterQuerySelectorAll;

const criticalScreens = new Set();

vm.runInContext(fs.readFileSync(mapPath, 'utf8'), context, { filename: mapPath });
const mapView = elementStub();
mapView.scrollTop = 260;
mapView.scrollLeft = 40;
mapView.scrollTo = ({ top, left }) => {
  mapView.scrollTop = top;
  mapView.scrollLeft = left;
};
context.document.getElementById = id => (id === 'view' ? mapView : null);
context.L = {
  divIcon(options) { return options; },
  map(id, options) {
    context.__mapOptions = { id, options };
    return {
      remove() {},
      addLayer() {},
      setView() {},
      fitBounds() {},
      invalidateSize() { context.__mapInvalidated = true; },
    };
  },
  tileLayer() { return { addTo() { context.__tileLayerAdded = true; return this; } }; },
  layerGroup() {
    return {
      addTo() { context.__routeLayerCreated = true; return this; },
      clearLayers() {},
    };
  },
  markerClusterGroup() {
    return {
      clearLayers() {},
      addLayer() {},
      getBounds() { return { isValid() { return false; } }; },
    };
  },
};
context.__mapLoadCalled = false;
vm.runInContext('loadMapLocations = () => { globalThis.__mapLoadCalled = true; }', context);
context.renderMap();
await new Promise(resolve => setTimeout(resolve, 0));
assert.equal(mapView.classList.contains('map-view-mode'), true, 'map render enables non-scrolling map mode');
assert.equal(mapView.scrollTop, 0, 'map render resets previous view scroll');
assert.match(mapView.innerHTML, /map-screen-shell/, 'map render uses full-height shell');
assert.match(mapView.innerHTML, /id="map-toolbar"/, 'map render exposes toolbar controls before the map');
assert.equal(context.__mapOptions.options.zoomControl, true, 'map render keeps Leaflet zoom controls enabled');
assert.equal(context.__mapInvalidated, true, 'map render invalidates Leaflet size after layout changes');
assert.equal(context.__mapLoadCalled, true, 'map render still loads map locations');
assert.equal(context.__routeLayerCreated, true, 'map render prepares a dedicated travel route layer');
criticalScreens.add('map');

let mapMarkerCreates = 0;
let mapBatchAdds = 0;
let routeMarkerAdds = 0;
const routeMarkerOrders = [];
let routeFitBounds = null;
let routeSetView = null;
const mapCounter = elementStub();
const mapRouteBanner = elementStub();
mapRouteBanner.hidden = true;
const mapCluster = {
  clearLayers() {},
  addLayers(markers) { mapBatchAdds += markers.length; },
  getBounds() { return { isValid() { return false; } }; },
};
const routeLayer = {
  clearLayers() {},
};
const routeMap = {
  fitBounds(bounds) { routeFitBounds = bounds; },
  setView(coordinates, zoom) { routeSetView = { coordinates, zoom }; },
};
context.document.getElementById = id => {
  if (id === 'map-counter') return mapCounter;
  if (id === 'map-route-banner') return mapRouteBanner;
  return null;
};
context.L.marker = (_coordinates, options = {}) => {
  mapMarkerCreates += 1;
  if (options.icon?.html) routeMarkerOrders.push(options.icon.html);
  return {
    bindPopup() { return this; },
    addTo() { routeMarkerAdds += 1; return this; },
  };
};
context.L.latLngBounds = coordinates => ({ coordinates });
context.__mapCluster = mapCluster;
context.__routeLayer = routeLayer;
context.__routeMap = routeMap;
context.__mapLocations = [
  { id: 1, name: 'Helsinki', latitude: 60.17, longitude: 24.94, location_type: 'miasto', country_name: 'Finlandia' },
  { id: 2, name: 'Catania', latitude: 37.5, longitude: 15.08, location_type: 'miasto', country_name: 'Wlochy' },
];
vm.runInContext(`
  markerClusterGroup = __mapCluster;
  allMapLocations = __mapLocations;
  buildMapMarkerCache(allMapLocations);
  renderMapMarkers(allMapLocations);
  renderMapMarkers(allMapLocations.slice(0, 1));
`, context);
assert.equal(mapMarkerCreates, 2, 'map creates Leaflet markers once per loaded location');
assert.equal(mapBatchAdds, 3, 'map filtering reuses cached markers in batches');
assert.equal(mapCounter.textContent, '1 miejsc', 'map counter follows the filtered marker count');

const mapPopupHtml = context.createMapPopup({
  id: 3,
  name: 'Long place',
  country_name: 'Polska',
  location_type: 'muzeum',
  address: 'Bardzo długi opis miejsca, który na małym ekranie powinien pozostać w zwartej formie.',
  travel_names: 'Podróż pierwsza, Podróż druga, Podróż trzecia',
});
assert.match(mapPopupHtml, /popup-description-text/, 'map popup marks descriptions for compact rendering');
assert.match(mapPopupHtml, /popup-meta">🏛️ Polska · muzeum</, 'map popup displays location type icon');

const routePopupHtml = context.createTravelRoutePopup(
  { id: 816, name: 'Stacja metra Shaoyaoju', country_name: 'Chiny', location_type: 'stacja metra' },
  { arrival_date: '2011-04-20' },
  4,
);
assert.match(routePopupHtml, /popup-meta">🚇 Chiny · stacja metra</, 'travel route popup displays location type icon');

// Location type icons: newly added types, revised icons, case-insensitivity, and fallback
assert.equal(context.locationIcon('atrakcja turystyczna'), '⭐', 'atrakcja turystyczna uses star icon');
assert.equal(context.locationIcon('jezioro'), '🏞️', 'jezioro uses lake landscape icon');
assert.equal(context.locationIcon('plac'), '⛲', 'plac uses fountain icon');
assert.equal(context.locationIcon('targ'), '🧺', 'targ uses market basket icon');
assert.equal(context.locationIcon('sklep spożywczy'), '🛒', 'sklep spożywczy uses shopping cart icon');
assert.equal(context.locationIcon('kawiarnia'), '☕', 'kawiarnia uses coffee icon');
assert.equal(context.locationIcon('wieś'), '🏡', 'wieś uses village house icon');
assert.equal(context.locationIcon('bistro'), '🥘', 'bistro uses bistro dish icon');
assert.equal(context.locationIcon('lotnisko'), '✈️', 'lotnisko uses airplane icon');
assert.equal(context.locationIcon('dworzec kolejowy'), '🚉', 'dworzec kolejowy uses train station icon');
assert.equal(context.locationIcon('stacja metra'), '🚇', 'stacja metra uses metro icon');
assert.equal(context.locationIcon('mauzoleum'), '⚱️', 'mauzoleum uses urn icon');
assert.equal(context.locationIcon('zamek'), '🏰', 'zamek uses castle icon');
assert.equal(context.locationIcon('park narodowy'), '🌲', 'park narodowy is distinct from rezerwat przyrody');
assert.equal(context.locationIcon('rezerwat przyrody'), '🌿', 'rezerwat przyrody keeps leaf icon');
assert.equal(context.locationIcon('cmentarz'), '🪦', 'cmentarz uses headstone icon');
assert.equal(context.locationIcon('granica'), '🛂', 'granica uses passport control icon');
assert.equal(context.locationIcon('  Kawiarnia '), '☕', 'locationIcon normalizes whitespace and letter case');
assert.equal(context.locationIcon('nieznany-typ'), '📍', 'unknown location type falls back to pin');
assert.equal(context.locationIcon(null), '📍', 'null location type falls back to pin');
context.__mapRoute = {
  id: 7,
  name: 'Finlandia',
  start_date: '2025-07-18',
  end_date: '2025-07-21',
  stops: [
    { location_id: 1, arrival_date: '2025-07-18', departure_date: '2025-07-19' },
    { location_id: 2, arrival_date: '2025-07-20', departure_date: '2025-07-21' },
    { location_id: 999, name: "Xi'an bez GPS", arrival_date: '2025-07-21', departure_date: '2025-07-21' },
  ],
};
vm.runInContext(`
  mapRouteLayer = __routeLayer;
  map = __routeMap;
  markerClusterGroup = __mapCluster;
  allMapLocations = __mapLocations;
  renderTravelMapRoute(__mapRoute);
`, context);
assert.equal(routeMarkerAdds, 2, 'travel route renders one numbered marker per place with GPS');
assert.equal(routeFitBounds.coordinates.length, 2, 'travel route fits the map to its coordinates');
assert.match(mapRouteBanner.innerHTML, /Finlandia/, 'travel route banner shows the trip name');
assert.match(mapRouteBanner.innerHTML, /1 bez GPS/, 'travel route banner reports missing coordinates');
assert.match(mapRouteBanner.innerHTML, /Pominięte miejsca bez GPS/, 'travel route banner explains why route stops are missing');
assert.match(mapRouteBanner.innerHTML, /Xi'an bez GPS/, 'travel route banner names the location missing coordinates');
assert.match(mapRouteBanner.innerHTML, /openTravelRouteLocationDetails\(999\)/, 'missing GPS place opens its details');
assert.match(mapRouteBanner.innerHTML, /editTravelRouteLocationGps\(999\)/, 'missing GPS place exposes a focused edit action');
assert.match(mapRouteBanner.innerHTML, /map-route-days/, 'multi-day travel route exposes day filters');
assert.match(mapRouteBanner.innerHTML, /Dzień 1/, 'travel route day filters use inclusive trip day numbers');
assert.match(mapRouteBanner.innerHTML, /Dzień 3/, 'travel route day filters preserve gaps between visited days');
assert.equal(mapCounter.textContent, '2/3 etapy', 'travel route counter shows mapped and total stops');
context.filterTravelMapRouteDay('2025-07-20');
assert.equal(routeMarkerAdds, 3, 'day filter renders only the marker assigned to the selected day');
assert.equal(routeMarkerOrders.at(-1), '<span>2</span>', 'day filter preserves the marker global route number');
assert.deepEqual(
  JSON.parse(JSON.stringify(routeSetView)),
  { coordinates: [37.5, 15.08], zoom: 12 },
  'single-day filter centers its only mapped stop',
);
assert.equal(mapCounter.textContent, '1/1 etap', 'day filter counter describes only the selected day');
assert.match(mapRouteBanner.innerHTML, /map-route-day active/, 'selected day is marked active in the route banner');
assert.match(mapRouteBanner.innerHTML, /Dzień 3/, 'selected day summary stays tied to the trip day number');
context.filterTravelMapRouteDay('all');
assert.equal(routeMarkerAdds, 5, 'all-days filter restores every mapped route stop');
assert.equal(mapCounter.textContent, '2/3 etapy', 'all-days filter restores the full route counter');
assert.match(mapPopupHtml, /Szczegóły/, 'map popup keeps the full location detail action');
context.filterTravelMapRouteDay('2025-07-21');
assert.equal(mapCounter.textContent, 'brak GPS', 'a day containing only missing GPS stops explains the empty map');
assert.match(mapRouteBanner.innerHTML, /Xi'an bez GPS/, 'day filter keeps its missing GPS worklist');
let routeLocationOpened = null;
context.openLocation = id => { routeLocationOpened = id; };
context.openTravelRouteLocationDetails(999);
assert.equal(routeLocationOpened, 999, 'missing GPS place action opens the selected location');
assert.equal(context.hasTravelMapReturnContext(), true, 'opening a missing place remembers the travel map context');
let routeTabShown = null;
const originalRouteShowTab = context.showTab;
context.showTab = tab => { routeTabShown = tab; };
context.returnToTravelMap();
context.showTab = originalRouteShowTab;
assert.equal(routeTabShown, 'map', 'location return action navigates back to the map');
assert.equal(vm.runInContext('pendingMapRouteDay', context), '2025-07-21', 'map return preserves the selected travel day');
let routeGpsEdit = null;
context.openEditLocationModal = (id, options) => { routeGpsEdit = { id, options }; };
context.editTravelRouteLocationGps(999);
assert.deepEqual(
  JSON.parse(JSON.stringify(routeGpsEdit)),
  { id: 999, options: { focus: 'gps', returnToTravelMap: true } },
  'missing GPS quick action opens the location editor focused on coordinates',
);
context.discardTravelMapReturnContext();
assert.equal(vm.runInContext('pendingMapRoute', context), null, 'cancelling travel-map work can discard the queued route return');
vm.runInContext('activeTravelMapDay = "all"', context);
let malformedRouteToast = null;
context.toast = (message, type) => { malformedRouteToast = { message, type }; };
const originalConsoleError = context.console.error;
context.console.error = () => {};
context.showTravelRouteOnMap('not-a-route-object');
context.console.error = originalConsoleError;
assert.deepEqual(
  malformedRouteToast,
  { message: 'Nie udało się otworzyć trasy na mapie', type: 'error' },
  'malformed route state reports a user-facing error without throwing',
);

const tabMap = elementStub();
const tabTravels = elementStub();
const switchView = elementStub();
switchView.scrollTop = 400;
switchView.scrollTo = ({ top, left }) => {
  switchView.scrollTop = top;
  switchView.scrollLeft = left;
};
const previousQuerySelectorAll = context.document.querySelectorAll;
context.document.querySelectorAll = selector => (selector === '.tab' ? [tabMap, tabTravels] : []);
context.document.getElementById = id => {
  if (id === 'view') return switchView;
  if (id === 'tab-map') return tabMap;
  if (id === 'tab-travels') return tabTravels;
  return null;
};
context.renderMap = () => { context.__shownTab = 'map'; };
context.renderTravels = () => { context.__shownTab = 'travels'; };
context.showTab('map');
assert.equal(vm.runInContext('currentTab', context), 'map', 'showTab switches to map');
assert.equal(context.__shownTab, 'map', 'showTab invokes map renderer');
assert.equal(switchView.classList.contains('map-view-mode'), true, 'showTab enables map mode for map tab');
assert.equal(switchView.scrollTop, 0, 'showTab resets stale scroll before map interactions');
context.showTab('travels');
assert.equal(vm.runInContext('currentTab', context), 'travels', 'showTab switches back to travels');
assert.equal(switchView.classList.contains('map-view-mode'), false, 'showTab disables map mode outside map tab');
context.document.querySelectorAll = previousQuerySelectorAll;

vm.runInContext(fs.readFileSync(dictionariesPath, 'utf8'), context, { filename: dictionariesPath });
assert.equal(
  context.exportFilenameFromContentDisposition('attachment; filename=moje-podroze-backup-2026-05-23.json'),
  'moje-podroze-backup-2026-05-23.json',
  'export download uses filename from response header',
);
assert.equal(
  context.exportRecordCountLabel({ metadata: { total_records: 22 } }),
  '22 rekordy',
  'export record count label is human-readable',
);

vm.runInContext(fs.readFileSync(personsPath, 'utf8'), context, { filename: personsPath });
const personsListHtml = context.buildPersonsList([{
  id: 3,
  name: 'Anna Nowak',
  relation_type: 'Rodzina',
  relation_type_id: 1,
}], [{ id: 1, name: 'Rodzina' }]);
assert.match(personsListHtml, /person-view-3/, 'persons modal keeps row view ids');
assert.match(personsListHtml, /modal-row-button neutral/, 'persons modal keeps edit actions');
assert.match(personsListHtml, /person-row-info/, 'persons modal uses shared picker row content');

vm.runInContext(fs.readFileSync(locationsPath, 'utf8'), context, { filename: locationsPath });
vm.runInContext(fs.readFileSync(locationTodoPath, 'utf8'), context, { filename: locationTodoPath });
vm.runInContext(fs.readFileSync(locationInspirationsPath, 'utf8'), context, { filename: locationInspirationsPath });
vm.runInContext(fs.readFileSync(trashPath, 'utf8'), context, { filename: trashPath });
assert.doesNotMatch(locationsSource, /function renderLocationInspirations\(/, 'location inspirations stay outside the core locations module');
assert.doesNotMatch(locationsSource, /function renderLocationTodo\(/, 'location todo worklist stays outside the core locations module');
assert.doesNotMatch(locationsSource, /function openTrashModal\(/, 'trash modal stays outside the core locations module');
assert.match(locationTodoSource, /function renderLocationTodo\(/, 'location todo module exposes its main worklist view');
assert.match(trashSource, /function openTrashModal\(/, 'trash module exposes the trash modal');
assert.match(locationInspirationsSource, /function renderLocationInspirations\(/, 'location inspirations module exposes its main view');
assert.match(locationInspirationsSource, /function openLocationCollectionModal\(/, 'location inspirations module owns collection details');
assert.match(locationsSource, /overlay\._returnToTravelMap[\s\S]*hasTravelMapReturnContext\(\)/, 'location editor remembers when it was opened from a travel map');
assert.match(locationsSource, /if \(returnToMap\) returnToTravelMap\(\)/, 'successful location edits return to the remembered travel map');
assert.match(locationsSource, /function closeEditLocationModal\(\)[\s\S]*discardTravelMapReturnContext\(\)/, 'cancelling a GPS edit directly on the map discards stale return state');
let locationToolsOverlay = null;
const previousAppendChild = context.document.body.appendChild;
context.document.body.appendChild = el => { locationToolsOverlay = el; };
context.document.getElementById = id => (id === 'location-tools-overlay' ? null : null);
context.openLocationToolsModal();
context.document.body.appendChild = previousAppendChild;
assert.match(locationToolsOverlay.innerHTML, /Narzędzia miejsc/, 'locations view exposes admin actions via tools modal');
assert.match(locationToolsOverlay.innerHTML, /Inspiracje/, 'locations tools expose wishlist and collections');
assert.match(locationToolsOverlay.innerHTML, /Backup JSON/, 'tools modal keeps backup available');
assert.match(locationToolsOverlay.innerHTML, /Kosz/, 'tools modal keeps trash available');
assert.equal(
  context.locVisitSummary({ visit_count: 1, last_visit: '2025-07-21' }),
  '1 wizyta · ostatnio 21 lip 2025',
  'location visit summary shows the latest visit date',
);
assert.equal(
  context.locVisitSummary({ visit_count: 1 }),
  '1 wizyta · brak daty ostatniej wizyty',
  'location visit summary does not claim that a visited place has no visits',
);
assert.equal(context.locationResultLabel(1), 'wynik', 'location filter summary handles singular result label');
assert.equal(context.locationResultLabel(3), 'wyniki', 'location filter summary handles plural result label');
assert.equal(context.worklistCountLabel(1), 'pozycja', 'worklist count label handles singular rows');
assert.equal(context.worklistCountLabel(3), 'pozycje', 'worklist count label handles plural rows');
assert.equal(context.polishPlural(12, 'wizyta', 'wizyty', 'wizyt'), 'wizyt', 'polishPlural handles teen endings');
assert.equal(context.polishPlural(22, 'wizyta', 'wizyty', 'wizyt'), 'wizyty', 'polishPlural handles later few endings');
const gpsEditElements = {
  'el-save-btn': elementStub(),
  'edit-loc-overlay': elementStub(),
  'el-name': { value: 'Xi’an bez GPS' },
  'el-country': { value: '1' },
  'el-type': { value: '2' },
  'el-parent': { value: '' },
  'el-address': { value: 'Stare miasto' },
  'el-notes': { value: 'Etap trasy' },
  'el-lat': { value: '34.34157' },
  'el-lng': { value: '108.93977' },
};
gpsEditElements['edit-loc-overlay']._returnToTravelMap = true;
context.document.getElementById = id => gpsEditElements[id] || null;
const originalBodyContains = context.document.body.contains;
context.document.body.contains = () => false;
const gpsEditCalls = [];
const originalGpsApiPut = context.apiPut;
context.apiPut = async (path, body) => {
  gpsEditCalls.push({ path, body });
  return { ok: true };
};
context.closeModal = () => {};
context.toast = () => {};
let returnedToTravelMap = 0;
let openedSavedLocation = 0;
const originalReturnToTravelMap = context.returnToTravelMap;
const originalOpenSavedLocation = context.openLocation;
context.returnToTravelMap = () => { returnedToTravelMap += 1; };
context.openLocation = () => { openedSavedLocation += 1; };
await context.saveEditLocation(999);
context.returnToTravelMap = originalReturnToTravelMap;
context.openLocation = originalOpenSavedLocation;
context.apiPut = originalGpsApiPut;
context.document.body.contains = originalBodyContains;
assert.deepEqual(
  JSON.parse(JSON.stringify(gpsEditCalls)),
  [{
    path: '/api/locations/999',
    body: {
      name: 'Xi’an bez GPS',
      country_id: 1,
      location_type_id: 2,
      parent_location_id: null,
      address: 'Stare miasto',
      notes: 'Etap trasy',
      latitude: 34.34157,
      longitude: 108.93977,
    },
  }],
  'GPS quick edit saves coordinates through the normal location endpoint',
);
assert.equal(returnedToTravelMap, 1, 'successful GPS quick edit returns to the travel map');
assert.equal(openedSavedLocation, 0, 'travel-map GPS edit does not divert to the location detail after saving');

const routeLocationView = elementStub();
context.document.getElementById = id => (id === 'view' ? routeLocationView : null);
const originalRouteLocationApi = context.api;
context.api = async path => {
  assert.equal(path, '/api/locations/999', 'travel-map location detail fetches the selected missing place');
  return {
    id: 999,
    name: 'Xi’an bez GPS',
    location_type: 'miasto',
    country_name: 'Chiny',
    visits: [],
    child_visits: [],
    children: [],
    quality: { complete: false, score: 60, missing_count: 1, missing_keys: ['missing_gps'], missing: ['Bez GPS'] },
  };
};
vm.runInContext('travelMapReturnContext = { route: { id: 7, name: "Cesarskie Chiny", stops: [] }, day: "all" }; currentTab = "locationDetail"', context);
await context.openLocation(999, { fromRouter: true });
assert.match(routeLocationView.innerHTML, /returnToTravelMap\(\)/, 'location detail entered from a route offers a direct return to that route');
assert.match(routeLocationView.innerHTML, /Trasa na mapie/, 'location detail labels the route-aware back action clearly');
context.api = originalRouteLocationApi;
context.clearTravelMapReturnContext();
const progressiveLocationList = elementStub();
let progressiveLocationAppends = 0;
progressiveLocationList.insertAdjacentHTML = (_position, html) => {
  progressiveLocationAppends += 1;
  progressiveLocationList.innerHTML += html;
};
context.document.getElementById = id => (id === 'loc-list' ? progressiveLocationList : null);
context.__progressiveLocations = Array.from({ length: 130 }, (_, index) => ({
  id: index + 1,
  name: `Miejsce ${index + 1}`,
  country_name: 'Polska',
  location_type: 'miasto',
  visit_count: 0,
}));
vm.runInContext('currentLocationSort = "name_asc"; renderLocList(__progressiveLocations);', context);
await new Promise(resolve => setTimeout(resolve, 20));
assert.equal(progressiveLocationAppends, 3, 'large location lists append three bounded batches');
assert.match(progressiveLocationList.innerHTML, /Miejsce 130/, 'progressive rendering eventually includes the final location');

const staleLocationView = elementStub();
const staleLocationList = elementStub();
let activeLocationList = staleLocationList;
let resolveLateLocationRender;
context.document.getElementById = id => {
  if (id === 'view') return staleLocationView;
  if (id === 'loc-list') return activeLocationList;
  return null;
};
context.api = async path => {
  assert.equal(path, '/api/locations', 'late location render test uses the list endpoint');
  return new Promise(resolve => { resolveLateLocationRender = resolve; });
};
context.invalidateFrontendDataCaches();
const lateLocationRender = context.renderLocations('');
activeLocationList = null;
resolveLateLocationRender([{
  id: 999,
  name: 'Late location',
  country_name: 'Polska',
  location_type: 'miasto',
  visit_count: 0,
}]);
await lateLocationRender;
assert.doesNotMatch(staleLocationList.innerHTML, /Late location/, 'late location responses do not update a replaced view');

const locationCardHtml = context.locCardHtml({
  id: 10,
  name: 'Helsinki',
  location_type: 'miasto',
  country_name: 'Finlandia',
  visit_count: 1,
  last_visit: '2025-07-21',
  address: 'Market Square and harbour.',
}, true);
assert.match(locationCardHtml, /openLocation\(10\)/, 'location cards keep click navigation');
assert.match(locationCardHtml, /card-chevron/, 'location cards use shared trailing affordance');
assert.match(locationCardHtml, /location-card-description/, 'location cards mark descriptions for compact rendering');
assert.doesNotMatch(locationCardHtml, /style="color:var\(--text3\)/, 'location cards avoid inline chevron styles');
const locationProfileHtml = context.renderLocationDetailProfile({
  id: 10,
  name: 'Helsinki',
  location_type: 'miasto',
  country_name: 'Finlandia',
  parent_name: 'Uusimaa',
  parent_location_id: 11,
  latitude: 60.1699,
  longitude: 24.9384,
  visit_count: 3,
  direct_visit_count: 2,
  child_visit_count: 1,
  child_location_count: 1,
  first_visit: '2024-06-01',
  last_visit: '2025-07-21',
  address: 'Market Square',
  notes: 'Port i centrum.',
  inspiration: {
    status: 'planning',
    priority: 1,
    season: 'wiosna',
    notes: 'Port, sauna i spokojny spacer.',
  },
  collections: [{
    id: 22,
    name: 'Wyspy',
    description: 'Miejsca na wodzie i przy wodzie.',
    note: 'Na kolejny city break',
    sort_order: 1,
  }],
  quality: {
    complete: true,
    score: 100,
    missing_count: 0,
    missing_keys: [],
    missing: [],
  },
  children: [{
    id: 11,
    name: 'Suomenlinna',
    location_type: 'wyspa',
    visit_count: 1,
    last_visit: '2025-07-21',
  }],
}, [{ id: 1 }], [{ id: 2 }]);
assert.match(locationProfileHtml, /GPS zapisany/, 'location detail profile shows GPS status');
assert.match(locationProfileHtml, /Pierwsza wizyta/, 'location detail profile shows visit metrics');
assert.match(locationProfileHtml, /Google Maps/, 'location detail profile keeps external map link');
assert.match(locationProfileHtml, /Paszport miejsca/, 'location detail profile shows a place passport');
assert.match(locationProfileHtml, /Kompletne/, 'location detail profile shows data completeness status');
assert.match(locationProfileHtml, /Inspiracje/, 'location detail profile shows inspiration status');
assert.match(locationProfileHtml, /openEditLocationInspirationModal\(10\)/, 'location detail profile can edit inspiration metadata');
assert.match(locationProfileHtml, /updateLocationInspiration\(10, 'want'\)/, 'location detail profile can change inspiration status');
assert.match(locationProfileHtml, /openAddInspirationToCollectionModal\(10\)/, 'location detail profile can add a place to collections');
assert.match(locationProfileHtml, /openLocationCollectionModal\(22\)/, 'location detail profile links current collections');
const longLocationText = 'Długi opis miejsca. '.repeat(20);
const expandableLocationText = context.renderLocationExpandableText(longLocationText);
assert.match(expandableLocationText, /<details class="location-expandable-text">/, 'long location descriptions are collapsible');
assert.match(expandableLocationText, /location-text-preview/, 'collapsible location descriptions keep a short preview');
assert.doesNotMatch(
  context.renderLocationExpandableText('Krótki opis.'),
  /location-expandable-text/,
  'short location descriptions stay fully visible',
);
const incompleteLocationProfileHtml = context.renderLocationDetailProfile({
  id: 12,
  name: 'Unknown pier',
  location_type: 'przystań',
  country_name: 'Finlandia',
  visit_count: 0,
  quality: {
    complete: false,
    score: 25,
    missing_count: 4,
    missing_keys: ['missing_gps', 'missing_address', 'missing_notes', 'not_visited'],
    missing: [],
  },
}, [], []);
assert.match(incompleteLocationProfileHtml, /Uzupe.* GPS/, 'location detail profile exposes a GPS quick action');
assert.match(incompleteLocationProfileHtml, /Brak wizyt/, 'location detail profile explains missing visits');
assert.match(incompleteLocationProfileHtml, /addExistingLocationInspiration\(12\)/, 'location detail profile can add a non-inspired place to inspirations');
const locationVisitsHtml = context.renderLocationVisitSection('Wizyty', [{
  id: 1,
  travel_name: 'Finlandia',
  arrival_date: '2025-07-18',
  departure_date: '2025-07-21',
  notes: 'Spacer',
}], 'x');
assert.match(locationVisitsHtml, /location-visit-row/, 'location detail renders visit rows as buttons');
const locationChildrenHtml = context.renderLocationChildren({
  children: [{ id: 11, name: 'Suomenlinna', location_type: 'wyspa', visit_count: 1, last_visit: '2025-07-21' }],
});
assert.match(locationChildrenHtml, /Miejsca podrz/, 'location detail renders child places');
const locationPickerHtml = context.buildLocPickerList([{
  id: 10,
  name: 'Helsinki',
  location_type: 'miasto',
  country_name: 'Finlandia',
  parent_location_id: null,
}], 7, '2025-07-18', '2025-07-21');
assert.match(locationPickerHtml, /picker-group-label/, 'location picker uses shared group labels');
assert.match(locationPickerHtml, /picker-row-icon/, 'location picker uses shared icon class');
assert.doesNotMatch(locationPickerHtml, /style="/, 'location picker rows avoid inline styles');

const newLocationOverlays = [];
const previousNewLocationAppend = context.document.body.appendChild;
context.document.body.appendChild = el => { newLocationOverlays.push(el); };
context.document.getElementById = () => null;
context.api = async path => {
  await new Promise(resolve => setTimeout(resolve, 10));
  if (path === '/api/countries') return [{ id: 1, name: 'Finlandia' }];
  if (path === '/api/location_types') return [{ id: 1, name: 'miasto' }];
  if (path === '/api/locations') return [{ id: 10, name: 'Helsinki', country_name: 'Finlandia', location_type: 'miasto' }];
  return [];
};
await Promise.all([
  context.openNewLocationModal(),
  context.openNewLocationModal(),
  context.openNewLocationModal(),
]);
context.document.body.appendChild = previousNewLocationAppend;
assert.equal(newLocationOverlays.length, 1, 'rapid repeated add-location taps open one modal');
assert.equal(newLocationOverlays[0].id, 'new-loc-overlay', 'add-location smoke opens the expected sheet');
assert.match(newLocationOverlays[0].innerHTML, /Nowe miejsce/, 'add-location modal renders the form title');

const locationTodoView = elementStub();
context.document.getElementById = id => (id === 'view' ? locationTodoView : null);
let locationTodoApiCalls = 0;
context.api = async path => {
  assert.equal(path, '/api/locations/todo', 'location todo fetches the expected endpoint');
  locationTodoApiCalls += 1;
  return {
    total: 3,
    labels: { missing_gps: 'Bez GPS', missing_address: 'Bez adresu', missing_notes: 'Bez notatek', not_visited: 'Bez wizyt' },
    counts: { missing_gps: 2, missing_address: 1, missing_notes: 1, not_visited: 1 },
    needs_attention: [{
      id: 10,
      name: 'Helsinki',
      location_type: 'miasto',
      country_name: 'Finlandia',
      visit_count: 3,
      travels: [{ id: 71, name: 'Finlandia 2025' }, { id: 72, name: 'Helsinki 2026' }],
      missing_count: 3,
      missing_keys: ['missing_gps', 'missing_address', 'missing_notes'],
      missing: ['Bez GPS', 'Bez adresu', 'Bez notatek'],
    }, {
      id: 11,
      name: 'Catania',
      location_type: 'miasto',
      country_name: 'Włochy',
      visit_count: 0,
      travels: [],
      missing_count: 2,
      missing_keys: ['missing_gps', 'not_visited'],
      missing: ['Bez GPS', 'Bez wizyt'],
    }],
  };
};
vm.runInContext(
  'currentTab = "locationTodo"; currentLocationTodoFilter = "all"; currentLocationTodoSort = "priority"; currentLocationTodoGroup = "none"',
  context,
);
await context.renderLocationTodo({ missing: 'missing_gps', sort: 'visit_count_asc' });
assert.match(locationTodoView.innerHTML, /aux-filter-panel/, 'location todo uses compact filter panel');
assert.match(locationTodoView.innerHTML, /location-todo-filter-select/, 'location todo filter is a select control');
assert.match(locationTodoView.innerHTML, /location-todo-sort-select/, 'location todo exposes sort control');
assert.match(locationTodoView.innerHTML, /location-todo-group-select/, 'location todo exposes grouping control');
assert.match(locationTodoView.innerHTML, /badge-orange/, 'location todo renders colored GPS badges');
assert.match(locationTodoView.innerHTML, /badge-purple/, 'location todo renders colored address badges');
assert.match(locationTodoView.innerHTML, /worklist-action-btn/, 'location todo cards expose quick action buttons');
assert.match(locationTodoView.innerHTML, /openLocationTodoAction\(10, 'missing_gps'\)/, 'location todo GPS action targets the edit modal');
assert.match(locationTodoView.innerHTML, /openLocationTodoAction\(11, 'not_visited'\)/, 'location todo assignment action targets the unvisited place');
assert.match(locationTodoView.innerHTML, /openEditLocationModal\(10, \{ returnToLocationTodo: true \}\)/, 'location todo edit keeps the worklist return context');
assert.match(locationTodoView.innerHTML, /openTravel\(71\)/, 'location todo links directly to a related travel');
assert.match(locationTodoView.innerHTML, /Podróż: Finlandia 2025/, 'location todo labels related travel links');
assert.match(locationTodoView.innerHTML, /Brak podróży · otwórz miejsce/, 'unvisited locations keep a direct location fallback');
assert.ok(
  locationTodoView.innerHTML.indexOf('Catania') < locationTodoView.innerHTML.indexOf('Helsinki'),
  'location todo applies visit-count sorting from route params',
);
assert.doesNotMatch(locationTodoView.innerHTML, /sort-btn/, 'location todo avoids horizontal chip filters');
assert.match(locationTodoView.innerHTML, /worklist-list/, 'location todo uses worklist card list');
vm.runInContext(
  'currentLocationTodoFilter = "all"; currentLocationTodoSort = "priority"; currentLocationTodoGroup = "none"',
  context,
);
await context.renderLocationTodo({ group: 'country' });
assert.match(locationTodoView.innerHTML, /worklist-group/, 'location todo can group cards');
assert.match(locationTodoView.innerHTML, /worklist-group-title">Finlandia/, 'location todo renders country group titles');
assert.match(
  vm.runInContext('locationTodoRouteQuery()', context),
  /group=country/,
  'location todo keeps grouping in the route query',
);
vm.runInContext(
  'currentLocationTodoFilter = "all"; currentLocationTodoSort = "priority"; currentLocationTodoGroup = "none"',
  context,
);
await context.renderLocationTodo({ group: 'missing' });
assert.match(locationTodoView.innerHTML, /worklist-group-title">Bez GPS/, 'location todo can group by missing type');
assert.equal(locationTodoApiCalls, 1, 'location todo controls reuse the loaded worklist');
assert.match(locationTodoSource, /function openLocationTodoTravelPicker\(locationId\)[\s\S]*getTravelList\(\)/, 'location todo reuses the cached travel list for assignment');
assert.match(locationTodoSource, /confirmOverlay\._returnToLocationTodo = true/, 'location assignment preserves the worklist return context');
assert.match(locationsSource, /if \(returnToLocationTodo\) renderLocationTodo\(\)/, 'successful worklist edits and assignments return to the worklist');

const inspirationView = elementStub();
context.document.getElementById = id => (id === 'view' ? inspirationView : null);
const inspirationApiCalls = [];
context.api = async path => {
  inspirationApiCalls.push(path);
  if (path === '/api/location-inspirations') {
    return {
      labels: { want: 'Chcę odwiedzić', planning: 'W planie', paused: 'Odłożone' },
      priority_labels: { 1: 'Wysoki', 2: 'Średni', 3: 'Niski' },
      counts: { want: 1, planning: 1, paused: 0 },
      items: [{
        id: 10,
        location_id: 10,
        name: 'Helsinki',
        country_name: 'Finlandia',
        location_type: 'miasto',
        parent_name: 'Uusimaa',
        status: 'planning',
        priority: 1,
        season: 'wiosna',
        inspiration_notes: 'Port, sauna i spokojny spacer.',
        collection_count: 1,
        collection_names: 'Wyspy',
        visit_count: 0,
        latitude: null,
        longitude: null,
        updated_at: '2025-01-02T12:00:00',
      }, {
        id: 11,
        location_id: 11,
        name: 'Porto',
        country_name: 'Portugalia',
        location_type: 'miasto',
        status: 'want',
        priority: 2,
        season: null,
        inspiration_notes: '',
        collection_count: 0,
        visit_count: 1,
        latitude: 41.15,
        longitude: -8.61,
        updated_at: '2025-01-01T12:00:00',
      }],
    };
  }
  if (path === '/api/location-collections') {
    return {
      collections: [{
        id: 22,
        name: 'Wyspy',
        description: 'Miejsca na wodzie i przy wodzie.',
        item_count: 1,
        visited_count: 0,
        inspiration_count: 1,
      }],
    };
  }
  throw new Error(`Unexpected inspiration API path: ${path}`);
};
vm.runInContext(`
  currentTab = "locationWishlist";
  currentLocationInspirationTab = "wishlist";
  currentLocationInspirationStatus = "all";
  currentLocationInspirationSort = "priority";
  locationInspirationDataCache = null;
  locationCollectionsDataCache = null;
`, context);
await context.renderLocationInspirations({ status: 'planning' });
assert.match(inspirationView.innerHTML, /Inspiracje/, 'inspiration screen renders its title');
assert.match(inspirationView.innerHTML, /location-inspiration-status-select/, 'inspiration screen has a status filter');
assert.match(inspirationView.innerHTML, /Helsinki/, 'inspiration screen renders filtered wishlist cards');
assert.doesNotMatch(inspirationView.innerHTML, /Porto/, 'inspiration status filter limits visible cards');
assert.match(inspirationView.innerHTML, /updateLocationInspiration\(10, 'want'\)/, 'inspiration cards expose quick status actions');
assert.match(inspirationView.innerHTML, /openEditLocationInspirationModal\(10\)/, 'inspiration cards expose metadata editing');
assert.match(inspirationView.innerHTML, /openAddInspirationToCollectionModal\(10\)/, 'inspiration cards can add places to collections');
await context.renderLocationInspirations({ tab: 'collections' });
assert.match(inspirationView.innerHTML, /collection-card/, 'collections tab renders collection cards');
assert.match(inspirationView.innerHTML, /openLocationCollectionModal\(22\)/, 'collection cards open collection details');
assert.deepEqual(
  inspirationApiCalls,
  ['/api/location-inspirations', '/api/location-collections'],
  'inspiration tabs reuse loaded API payloads',
);

const trashBody = elementStub();
context.document.getElementById = id => (id === 'trash-body' ? trashBody : null);
context.renderTrashBody({
  travels: [{ id: 1, name: 'Tallinn', start_date: '2025-07-01', end_date: '2025-07-03', deleted_at: '2025-08-01' }],
  locations: [{ id: 2, name: 'Helsinki', location_type: 'miasto', country_name: 'Finlandia', deleted_at: '2025-08-02' }],
});
assert.match(trashBody.innerHTML, /trash-row/, 'trash renders dedicated rows');
assert.match(trashBody.innerHTML, /trash-action restore/, 'trash restore action uses shared button class');
assert.match(trashBody.innerHTML, /trash-action danger/, 'trash hard delete action uses shared button class');
assert.doesNotMatch(trashBody.innerHTML, /style="/, 'trash rows avoid inline styles');

vm.runInContext(fs.readFileSync(travelsPath, 'utf8'), context, { filename: travelsPath });
const travelCard = context.travelCardHtml({
  id: 7,
  name: 'Helsinki',
  start_date: '2025-07-18',
  end_date: '2025-07-21',
  purpose: 'Wakacje',
  rating: 4.5,
  amount: 1200,
  currency: 'EUR',
  has_photo_album: 1,
  is_description_complete: 1,
});
assert.match(travelCard, /card completed/, 'travel cards keep completed state');
assert.match(travelCard, /openTravel\(7\)/, 'travel cards keep click navigation');
assert.match(travelCard, /card-meta/, 'travel cards keep badges in card metadata');
const travelControlsHtml = vm.runInContext(`
  currentSearch = 'Helsinki';
  currentTravelYear = 2025;
  currentSort = 'rating_desc';
  const travelHost = document.createElement('div');
  document.getElementById = id => (id === 'travel-controls' ? travelHost : null);
  renderTravelControls(['2025', '2024'], 2);
  travelHost.innerHTML;
`, context);
assert.match(travelControlsHtml, /travel-filter-grid/, 'travel filters render as compact select controls');
assert.match(travelControlsHtml, /Wyczyść/, 'travel filters expose reset action when active');
assert.doesNotMatch(travelControlsHtml, /sort-btn/, 'travel filters avoid long horizontal chip bars');
assert.equal(context.travelResultLabel(2), 'podróże', 'travel filter summary has human-readable count labels');
assert.equal(context.travelResultLabel(22), 'podróże', 'travel filter summary reuses shared Polish plurals');
const parsedTravelNotes = context.parseTravelDailyNotes(
  'Test trip --> 2025-05-08 --- 2025-05-10\n\n2025-05-08 - Start w porcie.\n2025-05-09 - Spacer po mieście.',
);
assert.equal(parsedTravelNotes.days.length, 2, 'travel detail parses imported daily notes');
const sampleTravelDetail = {
  id: 7,
  name: 'Workation test',
  start_date: '2025-05-08',
  end_date: '2025-05-10',
  purpose: 'Wakacje',
  amount: 1200,
  currency: 'EUR',
  number_of_flights: 2,
  rating: 4.5,
  has_photo_album: 1,
  is_description_complete: 1,
  notes: 'Workation test --> 2025-05-08 --- 2025-05-10\n\n2025-05-08 - Start w porcie.\n2025-05-09 - Spacer po mieście.',
  reflections: '',
  participants: [{ id: 3, name: 'Anna Nowak', relation_type: 'Rodzina' }],
  locations: [{
    id: 11,
    location_id: 101,
    location_name: 'Trapani',
    location_type: 'miasto',
    country_name: 'Włochy',
    arrival_date: '2025-05-08',
    departure_date: '2025-05-08',
    notes: 'Baza wyjazdu.',
    visit_order: 2,
  }, {
    id: 12,
    location_id: 102,
    location_name: 'Erice',
    location_type: 'miasto',
    country_name: 'Włochy',
    arrival_date: '2025-05-08',
    departure_date: '2025-05-08',
    notes: 'Spacer po mieście.',
    visit_order: 1,
  }],
};
const routeHtml = context.renderTravelRouteSection(sampleTravelDetail);
assert.match(routeHtml, /travel-route-day/, 'travel detail groups route by day');
assert.match(routeHtml, /data-route-day="2025-05-08"/, 'travel route keeps date group keys');
assert.match(routeHtml, /travel-route-note/, 'travel route renders visit notes in compact details');
assert.match(routeHtml, /openTravelRouteMap\(7\)/, 'travel detail opens the current ordered route by travel id');
assert.doesNotMatch(routeHtml, /showTravelRouteOnMap\(/, 'travel detail does not serialize route data into HTML');
assert.match(routeHtml, /Trasa na mapie/, 'travel detail labels the enhanced map action');
assert.match(routeHtml, /toggleTravelRouteOrderMode/, 'same-day route exposes the ordering mode');
assert.match(routeHtml, /moveTravelLocation\(7, 12, 1\)/, 'first same-day stop can move later');
assert.match(routeHtml, /moveTravelLocation\(7, 11, -1\)/, 'last same-day stop can move earlier');
assert.doesNotMatch(routeHtml, /style="/, 'travel route rows avoid inline styles');
const routeState = context.buildTravelMapRoute(
  sampleTravelDetail,
  context.sortedTravelLocations(sampleTravelDetail.locations),
);
assert.equal(routeState.name, 'Workation test', 'travel map state keeps the trip name');
assert.deepEqual(
  JSON.parse(JSON.stringify(routeState.stops.map(stop => stop.location_id))),
  [102, 101],
  'travel map state preserves the saved same-day stop order',
);
const apostropheTravelDetail = structuredClone(sampleTravelDetail);
apostropheTravelDetail.name = 'Cesarskie Chiny';
apostropheTravelDetail.locations[0].location_name = "Xi'an";
const apostropheRouteHtml = context.renderTravelRouteSection(apostropheTravelDetail);
const apostropheHandlerMatch = apostropheRouteHtml.match(/onclick="(openTravelRouteMap\([^"]+\))"/);
assert.ok(apostropheHandlerMatch, 'travel route with an apostrophe keeps an id-only map action');
const apostropheHandler = decodeHtmlAttribute(apostropheHandlerMatch[1]);
assert.equal(apostropheHandler, 'openTravelRouteMap(7)', 'travel map handler contains no trip or location text');
let capturedApostropheRoute = null;
const originalShowTravelRouteOnMap = context.showTravelRouteOnMap;
context.window._currentTravel = apostropheTravelDetail;
context.showTravelRouteOnMap = route => { capturedApostropheRoute = route; };
vm.runInContext(apostropheHandler, context);
context.showTravelRouteOnMap = originalShowTravelRouteOnMap;
assert.equal(
  capturedApostropheRoute.stops[1].name,
  "Xi'an",
  'id-only travel map action reads the complete route from current application state',
);
const routeSectionStub = elementStub();
context.document.getElementById = id => (id === 'section-locations' ? routeSectionStub : null);
context.window._currentTravel = structuredClone(sampleTravelDetail);
const routeOrderCalls = [];
context.apiPut = async (path, body) => {
  routeOrderCalls.push({ path, body });
  return { ok: true };
};
await context.moveTravelLocation(7, 12, 1);
assert.deepEqual(
  JSON.parse(JSON.stringify(routeOrderCalls)),
  [{ path: '/api/travels/7/locations/order', body: { visit_ids: [11, 12] } }],
  'route arrows save the complete reordered day',
);
assert.deepEqual(
  JSON.parse(JSON.stringify(
    context.sortedTravelLocations(context.window._currentTravel.locations).map(location => location.id),
  )),
  [11, 12],
  'successful route reorder updates the in-memory trip used by the map state',
);
const detailHtml = context.renderTravelDetail(sampleTravelDetail);
assert.match(detailHtml, /travel-hero-stats/, 'travel detail renders the compact hero metrics');
assert.match(detailHtml, /Notatki dzienne/, 'travel detail turns imported notes into daily blocks');
assert.match(detailHtml, /travel-day-card/, 'travel detail renders daily notes as collapsible cards');

let travelScreenMounted = false;
const travelScreenView = mountAwareElementStub(html => {
  if (html.includes('id="travel-list"')) travelScreenMounted = true;
});
const travelScreenList = elementStub();
const travelScreenControls = elementStub();
const travelScreenSearch = elementStub();
travelScreenSearch.value = '';
context.document.getElementById = id => {
  if (id === 'view') return travelScreenView;
  if (!travelScreenMounted) return null;
  if (id === 'travel-list') return travelScreenList;
  if (id === 'travel-controls') return travelScreenControls;
  if (id === 'travel-search') return travelScreenSearch;
  return null;
};
const travelScreenApiCalls = [];
context.api = async path => {
  travelScreenApiCalls.push(path);
  assert.equal(path, '/api/travels', 'travel list fetches the expected endpoint');
  return [{
    id: 7,
    name: 'Workation test',
    start_date: '2025-05-08',
    end_date: '2025-05-10',
    purpose: 'Wakacje',
    rating: 4.5,
    amount: 1200,
    currency: 'EUR',
    has_photo_album: 1,
    is_description_complete: 1,
  }, {
    id: 8,
    name: 'Tallinn',
    start_date: '2024-07-01',
    end_date: '2024-07-03',
    purpose: 'Miasto',
    rating: null,
    amount: 0,
    currency: 'EUR',
    has_photo_album: 0,
    is_description_complete: 0,
  }];
};
vm.runInContext('currentSearch = ""; currentTravelYear = null; currentSort = "date_desc"', context);
await context.renderTravels();
assert.deepEqual(travelScreenApiCalls, ['/api/travels'], 'travel list screen performs one list request');
assert.match(travelScreenView.innerHTML, /page-title/, 'travel list screen renders a page header');
assert.match(travelScreenControls.innerHTML, /travel-filter-grid/, 'travel list screen renders filters');
assert.match(travelScreenList.innerHTML, /Workation test/, 'travel list screen renders trip cards');
assert.match(travelScreenList.innerHTML, /openTravel\(7\)/, 'travel list cards link to trip detail');
await context.renderTravels();
assert.deepEqual(travelScreenApiCalls, ['/api/travels'], 'travel list reuses loaded data for repeated rendering');
criticalScreens.add('travels-list');

const travelDetailView = elementStub();
context.document.getElementById = id => (id === 'view' ? travelDetailView : null);
context.api = async path => {
  assert.equal(path, '/api/travels/7', 'travel detail fetches the selected trip');
  return sampleTravelDetail;
};
vm.runInContext('currentTab = "travelDetail"', context);
await context.openTravel(7);
assert.match(travelDetailView.innerHTML, /travel-detail-hero/, 'travel detail screen renders the hero');
assert.match(travelDetailView.innerHTML, /Trasa i miejsca/, 'travel detail screen renders route section');
assert.match(travelDetailView.innerHTML, /Uczestnicy/, 'travel detail screen renders participants section');
assert.match(travelDetailView.innerHTML, /Notatki dzienne/, 'travel detail screen renders daily notes');
criticalScreens.add('travel-detail');

const editTravelLocationElements = {
  'etl-save-btn': elementStub(),
  'etl-arrival': { value: '2025-05-09' },
  'etl-departure': { value: '2025-05-09' },
  'etl-notes': { value: 'Zmieniony dzień trasy' },
  'edit-tl-overlay': elementStub(),
  'section-locations': elementStub(),
};
const editTravelLocationCalls = [];
context.window._currentTravel = JSON.parse(JSON.stringify(sampleTravelDetail));
context.document.getElementById = id => editTravelLocationElements[id] || null;
context.apiPut = async (path, body) => {
  editTravelLocationCalls.push({ path, body });
  return { ok: true, visit_order: 1 };
};
context.closeModal = () => {};
context.toast = () => {};
await context.saveEditTravelLocation(7, 12);
assert.deepEqual(
  JSON.parse(JSON.stringify(editTravelLocationCalls)),
  [{
    path: '/api/travels/7/locations/12',
    body: {
      arrival_date: '2025-05-09',
      departure_date: '2025-05-09',
      notes: 'Zmieniony dzień trasy',
    },
  }],
  'editing a route stop sends the new visit dates',
);
const editedTravelLocation = context.window._currentTravel.locations.find(location => location.id === 12);
assert.equal(editedTravelLocation.arrival_date, '2025-05-09', 'edited stop updates the in-memory map state date');
assert.equal(editedTravelLocation.visit_order, 1, 'edited stop adopts the order returned by the backend');
assert.match(
  editTravelLocationElements['section-locations'].outerHTML,
  /data-route-day="2025-05-09"/,
  'editing a stop immediately rerenders its new day group',
);

const removedTravelLocationRow = elementStub();
const removeTravelRouteSection = elementStub();
context.window._currentTravel = JSON.parse(JSON.stringify(sampleTravelDetail));
context.document.getElementById = id => {
  if (id === 'tl-12') return removedTravelLocationRow;
  if (id === 'section-locations') return removeTravelRouteSection;
  return null;
};
context.askConfirm = async () => true;
context.apiDelete = async path => {
  assert.equal(path, '/api/travels/7/locations/12', 'route stop removal targets the selected visit');
  return {};
};
await context.removeLocationFromTravel(7, 12);
await new Promise(resolve => setTimeout(resolve, 260));
assert.deepEqual(
  JSON.parse(JSON.stringify(context.window._currentTravel.locations.map(location => location.id))),
  [11],
  'removing a route stop also removes it from the in-memory map state',
);
assert.doesNotMatch(
  removeTravelRouteSection.outerHTML,
  /Erice/,
  'removing a stop immediately rerenders the route without the deleted place',
);

vm.runInContext(fs.readFileSync(todoPath, 'utf8'), context, { filename: todoPath });
const todoView = elementStub();
context.document.getElementById = id => (id === 'view' ? todoView : null);
context.api = async path => {
  assert.equal(path, '/api/stats/todo', 'travel todo fetches the expected endpoint');
  return {
    total: 2,
    labels: { missing_rating: 'Bez oceny', missing_album: 'Bez albumu' },
    counts: { missing_rating: 1, missing_album: 1 },
    needs_attention: [{
      id: 1,
      name: 'Helsinki',
      start_date: '2025-07-18',
      missing_count: 2,
      missing_keys: ['missing_rating', 'missing_album'],
      missing: ['Bez oceny', 'Bez albumu'],
    }],
  };
};
vm.runInContext('currentTab = "todo"; currentTodoYear = null; currentTodoFilter = "all"', context);
await context.renderTodo();
assert.match(todoView.innerHTML, /aux-filter-panel/, 'travel todo uses compact filter panel');
assert.match(todoView.innerHTML, /todo-year-select/, 'travel todo year filter is a select control');
assert.match(todoView.innerHTML, /todo-filter-select/, 'travel todo missing filter is a select control');
assert.doesNotMatch(todoView.innerHTML, /sort-btn/, 'travel todo avoids horizontal chip filters');
assert.match(todoView.innerHTML, /worklist-list/, 'travel todo uses worklist card list');

const swSource = fs.readFileSync(swPath, 'utf8');
assert.match(swSource, /NO_STORE_API_PREFIXES/, 'service worker declares no-store API prefixes');
assert.match(swSource, /__NO_STORE_API_EXACT_PATHS__/, 'service worker receives exact no-store paths from backend');
assert.match(swSource, /__NO_STORE_API_PREFIXES__/, 'service worker receives no-store prefixes from backend');
assert.doesNotMatch(swSource, /\/api\/travels/, 'service worker no-store policy is not duplicated as hardcoded paths');
assert.doesNotMatch(swSource, /\/api\/stats/, 'service worker no-store prefixes are injected from backend');
assert.match(swSource, /Cache-Control/, 'service worker respects no-store cache headers');

vm.runInContext(fs.readFileSync(wizardPath, 'utf8'), context, { filename: wizardPath });
const wizardParticipantPickerHtml = context.wizardAvailableParticipantsHtml([{
  id: 3,
  name: 'Anna Nowak',
  relation_type: 'Rodzina',
}]);
assert.match(wizardParticipantPickerHtml, /person-row/, 'wizard participant picker uses shared picker rows');
assert.match(wizardParticipantPickerHtml, /wizardPickParticipant/, 'wizard participant picker keeps click action');
const wizardLocationPickerHtml = context.wizardGroupedLocationsHtml([{
  id: 10,
  name: 'Helsinki',
  location_type: 'miasto',
  country_name: 'Finlandia',
  parent_name: 'Uusimaa',
}]);
assert.match(wizardLocationPickerHtml, /wiz-picker-item/, 'wizard location picker keeps wizard row class');
assert.match(wizardLocationPickerHtml, /wizardPickLocation\(10\)/, 'wizard location picker keeps click action');

const wizardSaveButton = elementStub();
let wizardClosed = false;
let wizardOpenedTravel = null;
let wizardToast = null;
const wizardApiCalls = [];
context.document.getElementById = id => (id === 'wizard-next-btn' ? wizardSaveButton : null);
context.apiPost = async (path, body) => {
  wizardApiCalls.push({ path, body });
  return { id: 77 };
};
context.closeWizard = () => { wizardClosed = true; };
context.openTravel = id => { wizardOpenedTravel = id; };
context.toast = (message, type) => { wizardToast = { message, type }; };

vm.runInContext(`
  wizardState = {
    info: {
      name: 'Wizard trip',
      purpose: 'Test',
      start_date: '2025-07-10',
      end_date: '2025-07-12',
      amount: 100,
      currency: 'pln',
      number_of_flights: 2,
      rating: 4.5,
      has_photo_album: 1,
      is_description_complete: 0,
      notes: 'Note',
      reflections: '',
    },
    locations: [{
      id: 10,
      arrival: '2025-07-10',
      departure: '2025-07-12',
      notes: 'Stay',
    }],
    participants: [{ id: 3 }],
  };
`, context);
await context.wizardSave();
assert.equal(wizardApiCalls.length, 1, 'wizard final save uses one request');
assert.equal(wizardApiCalls[0].path, '/api/travels/wizard', 'wizard uses transactional save endpoint');
assert.equal(wizardApiCalls[0].body.travel.name, 'Wizard trip');
assert.equal(wizardApiCalls[0].body.locations[0].location_id, 10);
assert.equal(wizardApiCalls[0].body.locations[0].force_outside_range, true);
assert.equal(wizardApiCalls[0].body.participants[0].person_id, 3);
assert.equal(wizardClosed, true, 'wizard closes after successful transactional save');
assert.equal(wizardOpenedTravel, 77, 'wizard opens created travel');
assert.deepEqual(wizardToast, { message: 'Podróż utworzona', type: 'success' });

function statsPayload(overrides = {}) {
  return {
    total_trips: 8,
    total_days: 24,
    countries: 5,
    visited_locations: 14,
    flights: 6,
    albums: 3,
    avg_rating: 4.5,
    avg_trip_days: 3,
    amount_by_currency: { EUR: 1200, PLN: 900 },
    cost_summary: [{
      currency: 'EUR',
      trip_count: 2,
      days: 8,
      total: 1200,
      avg_trip: 600,
      median_trip: 600,
      avg_per_day: 150,
    }],
    cost_timeline: {
      mode: 'year',
      basis: 'start_date',
      year: null,
      series: [{
        currency: 'EUR',
        points: [
          { period: 2024, total: 800, trip_count: 1 },
          { period: 2025, total: 1200, trip_count: 2 },
        ],
        peak: { period: 2025, total: 1200, trip_count: 2 },
        year_over_year: {
          year: 2025,
          previous_year: 2024,
          current_total: 1200,
          previous_total: 800,
          delta: 400,
          percent: 50,
        },
      }],
    },
    purposes: [{ name: 'Miasto', count: 4 }, { name: 'Natura', count: 2 }],
    participants: [{ id: 1, name: 'Anna', relation_type: 'Rodzina', trips: 5, days: 16 }],
    top_expensive: [{ name: 'Helsinki', amount: 1200, currency: 'EUR' }],
    top_countries: [{ country: 'Finlandia', visits: 3, days_spent: 9 }],
    top_places: [{
      id: 10,
      location_name: 'Helsinki',
      country: 'Finlandia',
      location_type: 'miasto',
      lat: null,
      lon: null,
      visit_count: 3,
      days_spent: 9,
    }],
    by_month: [{ month: 7, days: 8, count: 2 }],
    cost_per_day: [{ name: 'Helsinki', amount: 1200, currency: 'EUR', days: 4, cost_per_day: 300 }],
    progress: { total: 8, described: 6, with_album: 3 },
    locations: 20,
    by_year: [{ year: 2025, count: 2, days: 8 }, { year: 2024, count: 1, days: 4 }],
    hall_of_fame: {
      longest: { id: 1, name: 'Longest', value: 8 },
      priciest: { id: 1, name: 'Priciest', value: 1200, currency: 'EUR' },
      best_rated: { id: 1, name: 'Best', value: 4.5 },
      most_places: { id: 2, name: 'Most places', value: 7 },
      most_flights: { id: 3, name: 'Most flights', value: 4 },
      most_countries: { id: 4, name: 'Most countries', value: 3 },
      top_country: { name: 'Finlandia', visits: 3, days: 9 },
      longest_gap: { id: 5, name: 'After break', value: 120 },
      longest_streak: { start_date: '2025-07-18', end_date: '2025-07-28', value: 11 },
      best_month: { year: 2025, month: 7, value: 11 },
    },
    current_trip: null,
    streak_months: 2,
    heatmap: [{ year: 2025, month: 7, days: 8 }],
    data_quality: {
      total: 8,
      counts: {
        missing_cost: 1,
        missing_rating: 2,
        missing_locations: 0,
        missing_reflections: 1,
        missing_album: 3,
        incomplete_description: 1,
      },
      needs_attention: [{ id: 2, name: 'Tallinn', missing: ['brak oceny', 'brak albumu'] }],
    },
    country_milestones: {
      new: [{ id: 3, name: 'Finlandia', first_visit: '2025-07-18', trips: 1 }],
      returning: [{ id: 4, name: 'Estonia', trips: 2 }],
    },
    country_history: {
      summary: {
        countries: 5,
        active_countries: 2,
        returning_countries: 2,
        single_visit_countries: 3,
        avg_days_per_country: 4.8,
      },
      top_returns: [{ name: 'Finlandia', trips: 3, days_spent: 9, years_visited: 2, last_visit: '2025-07-28' }],
      most_regular: [{ name: 'Estonia', trips: 2, days_spent: 5, years_visited: 2 }],
      longest_absences: [{ name: 'Litwa', trips: 1, days_since_last_visit: 400, last_visit: '2024-06-01' }],
      longest_gaps: [{ name: 'Czechy', longest_gap_days: 500, longest_gap_from: '2023-05-01', longest_gap_to: '2024-09-12' }],
      only_once: [{ name: 'Norwegia', days_spent: 6, first_visit: '2024-08-01', last_visit: '2024-08-06' }],
    },
    yearbook: [{
      year: 2025,
      trips: 2,
      days: 8,
      countries: 2,
      top_month: { month: 7, days: 8 },
      new_countries: [{ id: 3, name: 'Finlandia', first_visit: '2025-07-18', trips: 1 }],
      new_countries_count: 1,
      returning_countries: [{ id: 4, name: 'Estonia', first_visit: '2024-04-10', trips: 2 }],
      returning_countries_count: 1,
      months: [{ month: 7, days: 8 }, { month: 9, days: 2 }],
      highlights: {
        longest: {
          id: 1,
          name: 'Helsinki',
          start_date: '2025-07-18',
          end_date: '2025-07-21',
          purpose: 'Miasto',
          rating: 4.5,
          amount: 1200,
          currency: 'EUR',
          days: 4,
        },
        best_rated: {
          id: 1,
          name: 'Helsinki',
          start_date: '2025-07-18',
          end_date: '2025-07-21',
          purpose: 'Miasto',
          rating: 4.5,
          amount: 1200,
          currency: 'EUR',
          days: 4,
        },
        priciest: {
          id: 1,
          name: 'Helsinki',
          start_date: '2025-07-18',
          end_date: '2025-07-21',
          purpose: 'Miasto',
          rating: 4.5,
          amount: 1200,
          currency: 'EUR',
          days: 4,
        },
      },
      featured_trip: {
        id: 1,
        name: 'Helsinki',
        start_date: '2025-07-18',
        end_date: '2025-07-21',
        purpose: 'Miasto',
        rating: 4.5,
        amount: 1200,
        currency: 'EUR',
        days: 4,
      },
      story: {
        title: 'Rok spokojnych rozdziałów',
        summary: '2 podróże, 8 dni w drodze i 2 kraje.',
      },
      trips_list: [{
        id: 1,
        name: 'Helsinki',
        start_date: '2025-07-18',
        end_date: '2025-07-21',
        purpose: 'Miasto',
        rating: 4.5,
        amount: 1200,
        currency: 'EUR',
        days: 4,
      }],
    }],
    prev_period: null,
    year: null,
    ...overrides,
  };
}

const statsView = elementStub();
context.document.getElementById = id => (id === 'view' ? statsView : null);
context.openTravel = () => {};
context.openTodoView = () => {};
context.showTravelOnMap = () => {};
context.createColorIcon = () => null;
context.L = undefined;
vm.runInContext(fs.readFileSync(statsYearbookPath, 'utf8'), context, { filename: statsYearbookPath });
vm.runInContext(fs.readFileSync(statsPath, 'utf8'), context, { filename: statsPath });

const roundedRatingDelta = context.yoyDelta(4.4, 4.1);
assert.match(roundedRatingDelta, /\+0,3/, 'stats YoY delta rounds decimal averages');
assert.doesNotMatch(roundedRatingDelta, /000000000/, 'stats YoY delta hides floating-point noise');
assert.match(context.yoyDelta(12, 10), /\+2/, 'stats YoY delta keeps integer changes compact');

const hofRecords = context.hallOfFameRecords(statsPayload().hall_of_fame, ['', 'Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip']);
assert.equal(hofRecords.length, 10, 'hall of fame includes all available record categories');
assert.equal(hofRecords.filter(r => r.id).length, 7, 'hall of fame marks only trip records as clickable');
assert.equal(hofRecords.find(r => r.key === 'top_country').id, undefined, 'country aggregate does not pretend to open a trip');
const hofHtml = context.renderHallOfFame(statsPayload().hall_of_fame, ['', 'Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip']);
assert.match(hofHtml, /hof-grid/, 'hall of fame renders as a visible grid');
assert.doesNotMatch(hofHtml, /hof-scroll/, 'hall of fame no longer uses a horizontal scroll list');
assert.equal(count(hofHtml, 'hof-clickable'), 7, 'hall of fame click targets match trip-backed records');

let statsResponse = statsPayload();
const apiCalls = [];
context.__statsApi = async path => {
  apiCalls.push(path);
  const response = JSON.parse(JSON.stringify(statsResponse));
  const year = path.includes('year=2025') ? 2025 : null;
  response.year = year;
  return response;
};
vm.runInContext('api = __statsApi', context);

async function renderStatsSection(section, { year = null, payload = statsPayload() } = {}) {
  statsResponse = payload;
  vm.runInContext(
    `currentTab = "stats"; currentStatsSection = ${JSON.stringify(section)}; currentStatsYear = ${year == null ? 'null' : Number(year)};`,
    context,
  );
  await context.renderStats();
  return statsView.innerHTML;
}

const overviewStats = await renderStatsSection('overview');
assert.equal(apiCalls.at(-1), '/api/stats/overview', 'overview section uses the lightweight stats endpoint');
assert.match(overviewStats, /Podsumowanie/, 'stats render section tabs');
assert.match(overviewStats, /Hall of Fame/, 'overview keeps hall of fame records');
assert.match(overviewStats, /hof-grid/, 'overview shows hall of fame as a grid');
assert.doesNotMatch(overviewStats, /hof-scroll/, 'overview avoids horizontal hall of fame scroller');
assert.match(overviewStats, /Cel podr/, 'overview keeps purpose chart');
assert.doesNotMatch(overviewStats, /Koszty wed/, 'overview does not show cost section details');
criticalScreens.add('stats-overview');

const costsStats = await renderStatsSection('costs');
assert.equal(apiCalls.at(-1), '/api/stats/section/costs', 'costs section uses the scoped stats endpoint');
assert.match(costsStats, /Koszty w czasie/, 'costs section shows the cost timeline');
assert.match(costsStats, /2025.*1.*200/s, 'cost timeline renders annual cost points');
assert.match(costsStats, /2025 vs 2024/, 'cost timeline renders year-over-year comparison');
assert.match(costsStats, /Koszty wed/, 'costs section shows cost summary');
assert.match(costsStats, /Top 10/, 'costs section shows expensive trips');
assert.match(costsStats, /per dzie/, 'costs section shows cost per day');
assert.doesNotMatch(costsStats, /Historia kraj/, 'costs section does not show country history');

statsResponse = statsPayload({
  cost_timeline: {
    mode: 'month',
    basis: 'start_date',
    year: 2025,
    series: [{
      currency: 'EUR',
      points: Array.from({ length: 12 }, (_, index) => ({
        period: index + 1,
        total: index === 6 ? 1200 : 0,
        trip_count: index === 6 ? 2 : 0,
      })),
      peak: { period: 7, total: 1200, trip_count: 2 },
      year_over_year: {
        year: 2025,
        previous_year: 2024,
        current_total: 1200,
        previous_total: 800,
        delta: 400,
        percent: 50,
      },
    }],
  },
});
await context.renderStats({ section: 'costs', year: '2025' });
assert.equal(apiCalls.at(-1), '/api/stats/section/costs?year=2025', 'stats route params select scoped year data');
assert.match(statsView.innerHTML, /Najdroższy miesiąc/, 'year-filtered costs switch the timeline to months');
assert.match(statsView.innerHTML, /Lip/, 'monthly cost timeline renders month labels');

const participantsStats = await renderStatsSection('participants');
assert.equal(apiCalls.at(-1), '/api/stats/section/participants', 'participants section uses the scoped stats endpoint');
assert.match(participantsStats, /Uczestnicy/, 'participants section shows participant ranking');
assert.match(participantsStats, /Anna/, 'participants section renders participant names');

const countriesStats = await renderStatsSection('countries', { year: 2025 });
assert.equal(apiCalls.at(-1), '/api/stats/section/countries?year=2025', 'stats year filter is passed to scoped API');
assert.match(countriesStats, /Kraje w 2025/, 'country section keeps yearly country milestones');
assert.match(countriesStats, /Historia kraj/, 'country section shows country history');
assert.match(countriesStats, /Top kraj/, 'country section shows country ranking');
assert.doesNotMatch(countriesStats, /Podr.*y w roku/, 'non-overview sections stay focused after year changes');

const yearbookStats = await renderStatsSection('yearbook');
assert.match(yearbookStats, /Rocznik/, 'yearbook section renders the travel yearbook');
assert.match(yearbookStats, /Helsinki/, 'yearbook section renders highlighted trips');
assert.match(yearbookStats, /Podr.* roku/, 'yearbook section renders the featured trip');
assert.match(yearbookStats, /Rytm roku/, 'yearbook section renders month rhythm');
assert.match(yearbookStats, /Rok spokojnych/, 'yearbook section renders the annual story');
assert.match(yearbookStats, /Nowe kraje/, 'yearbook section renders country chapter details');
assert.doesNotMatch(yearbookStats, /Koszty wed/, 'yearbook section stays focused on the yearbook');
criticalScreens.add('stats-yearbook');

const filteredYearbookStats = await renderStatsSection('yearbook', { year: 2025 });
assert.equal(apiCalls.at(-1), '/api/stats/section/yearbook?year=2025', 'yearbook section keeps year filter requests');
assert.match(filteredYearbookStats, /2025/, 'yearbook year filter keeps the selected chapter visible');

const qualityStats = await renderStatsSection('quality');
assert.equal(apiCalls.at(-1), '/api/stats/section/quality', 'quality section uses the scoped stats endpoint');
assert.match(qualityStats, /Jako/, 'quality section shows data quality card');
assert.match(qualityStats, /Lista/, 'quality section keeps todo shortcut');
assert.match(qualityStats, /Bez oceny/, 'quality section renders missing-data counters');

const emptyParticipantsStats = await renderStatsSection('participants', {
  payload: statsPayload({ participants: [] }),
});
assert.match(emptyParticipantsStats, /Brak uczestnik/, 'empty stats section shows an explicit empty state');

assert.deepEqual(
  [...criticalScreens].sort(),
  ['map', 'stats-overview', 'stats-yearbook', 'travel-detail', 'travels-list'].sort(),
  'critical UI smoke covers the main app screens',
);

// Regression tests for API error handling (503, network error, 401 session expiry)
function createIsolatedContext(scriptPaths) {
  const ctx = {
    console,
    setTimeout,
    clearTimeout,
    navigator: { onLine: true },
    localStorage: { getItem() { return null; }, setItem() {} },
    matchMedia() { return { matches: false }; },
    indexedDB: { open() { throw new Error('IndexedDB unavailable'); } },
    window: { addEventListener() {}, location: { hash: '#/travels', reload() {} } },
    document: {
      body: { appendChild() {}, classList: classListStub(), contains() { return false; } },
      documentElement: { setAttribute() {} },
      createElement() { return elementStub(); },
      getElementById() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      addEventListener() {},
    },
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const scriptPath of scriptPaths) {
    vm.runInContext(fs.readFileSync(scriptPath, 'utf8'), ctx, { filename: scriptPath });
  }
  return ctx;
}

{
  const errCtx = createIsolatedContext([utilsPath]);
  const toasts = [];
  let reloads = 0;
  errCtx.toast = (msg, type) => toasts.push({ msg, type });
  errCtx.window.location = {
    hash: '#/travels',
    reload: () => { reloads += 1; },
  };
  errCtx.setTimeout = (fn) => { fn(); return 1; };

  // 1. 503 offline returns error object instead of []
  errCtx.fetch = async () => ({
    ok: false,
    status: 503,
    json: async () => ({ error: 'offline' }),
  });
  const offlineRes = await errCtx.api('/api/locations/todo');
  assert.equal(Array.isArray(offlineRes), false, 'api() must not return [] on 503');
  assert.equal(errCtx.isApiError(offlineRes), true, '503 response is recognized as API error');
  assert.equal(offlineRes.status, 503);

  // 2. Network error returns error object instead of []
  errCtx.navigator.onLine = true;
  errCtx.fetch = async () => { throw new Error('ECONNRESET'); };
  const netRes = await errCtx.api('/api/stats/overview');
  assert.equal(Array.isArray(netRes), false, 'api() must not return [] on network error');
  assert.equal(errCtx.isApiError(netRes), true, 'network failure is recognized as API error');
  assert.equal(netRes.status, 0);

  // 3. 401 triggers debounced session expiry toast + reload
  errCtx.fetch = async () => ({
    ok: false,
    status: 401,
    json: async () => ({ error: 'unauthorized' }),
  });
  const unauthRead = await errCtx.api('/api/travels');
  const unauthWrite = await errCtx.apiPost('/api/travels', {});
  assert.equal(unauthRead.status, 401);
  assert.equal(unauthWrite.status, 401);
  assert.equal(reloads, 1, 'simultaneous 401 responses trigger a single reload');
  assert.match(errCtx.apiErrorMessage(unauthRead), /Sesja wygasła/, '401 maps to clear Polish session message');
}

// Error screens must not show misleading "all complete" copy on 503/offline
{
  const failCtx = createIsolatedContext([utilsPath, componentsPath, locationsPath, locationTodoPath, todoPath]);
  const failView = elementStub();
  const origGetById = failCtx.document.getElementById;
  failCtx.document.getElementById = (id) => (id === 'view' ? failView : origGetById(id));
  failCtx.toast = () => {};
  failCtx.fetch = async () => ({
    ok: false,
    status: 503,
    json: async () => ({ error: 'offline' }),
  });

  vm.runInContext("currentTab = 'locationTodo'", failCtx);
  await failCtx.renderLocationTodo();
  assert.match(failView.innerHTML, /Nie udało się wczytać listy/, 'locationTodo shows error state on 503');
  assert.doesNotMatch(failView.innerHTML, /Wszystkie miejsca wyglądają kompletnie/, 'locationTodo does not claim all complete on 503');

  vm.runInContext("currentTab = 'todo'", failCtx);
  await failCtx.renderTodo();
  assert.match(failView.innerHTML, /Nie udało się wczytać listy/, 'todo shows error state on 503');
  assert.doesNotMatch(failView.innerHTML, /Nie ma nic do uzupełnienia/, 'todo does not claim all complete on 503');

  const editToasts = [];
  failCtx.toast = (msg, type) => editToasts.push({ msg, type });
  await failCtx.openEditLocationModal(999);
  assert.equal(failCtx.document.getElementById('edit-loc-overlay'), null, 'edit modal does not open on API error');
  assert.equal(editToasts.some(t => t.type === 'error'), true, 'edit modal reports API error via toast');
}

// Regression tests for multi-currency travel sorting and clickable cost ranking groups
{
  const costCtx = createIsolatedContext([utilsPath, componentsPath, travelsPath, statsYearbookPath, statsPath]);
  const mixedTravels = [
    { id: 1, name: 'Praga', start_date: '2025-03-01', amount: 5000, currency: 'CZK' },
    { id: 2, name: 'Sycylia', start_date: '2025-06-01', amount: 4000, currency: 'PLN' },
    { id: 3, name: 'Tatry', start_date: '2025-08-01', amount: 1500, currency: 'PLN' },
    { id: 4, name: 'Spacer', start_date: '2025-09-01', amount: 0, currency: 'PLN' },
  ];
  const sortedDesc = costCtx.sortTravels(mixedTravels, 'cost_desc');
  assert.deepEqual(
    Array.from(sortedDesc, t => t.id),
    [2, 3, 1, 4],
    'cost_desc groups dominant currency first so 5000 CZK does not beat 4000 PLN, keeping unpaid trips last',
  );
  const sortedAsc = costCtx.sortTravels(mixedTravels, 'cost_asc');
  assert.deepEqual(
    Array.from(sortedAsc, t => t.id),
    [3, 2, 1, 4],
    'cost_asc sorts paid trips ascending within each currency and keeps unpaid trips last',
  );

  const groupedHtml = costCtx.renderCurrencyRankingGroups(
    [
      { currency: 'PLN', items: [{ id: 2, name: 'Sycylia', amount: 4000, currency: 'PLN' }] },
      { currency: 'CZK', items: [{ id: 1, name: 'Praga', amount: 5000, currency: 'CZK' }] },
    ],
    [],
    (t, i) => costCtx.renderCostRankingRow(t, i, { showIndex: true, valueHtml: `${t.amount} ${t.currency}` }),
  );
  assert.match(groupedHtml, /cost-ranking-currency">PLN/, 'multi-currency cost ranking shows currency subheadings');
  assert.match(groupedHtml, /cost-ranking-currency">CZK/, 'multi-currency cost ranking separates each currency');
  assert.match(groupedHtml, /openTravel\(2\)/, 'cost ranking rows with trip id are clickable');
}

// Regression tests for Polish diacritics, contextual back navigation, Escape modal close, and travel picker search
{
  const uiCtx = createIsolatedContext([utilsPath, componentsPath, locationsPath, locationTodoPath, locationInspirationsPath, trashPath]);
  assert.equal(uiCtx.locationInspirationStatusLabel('want'), 'Chcę odwiedzić', 'inspiration status uses Polish diacritics');
  assert.equal(uiCtx.locationInspirationStatusLabel('paused'), 'Odłożone', 'paused status uses Polish diacritics');
  assert.equal(uiCtx.locationInspirationPriorityLabel(2), 'Średni', 'priority label uses Polish diacritics');

  // Contextual back navigation remembers exact source route (e.g., Yearbook -> Travel Detail -> Yearbook)
  uiCtx.window.__spaRouterStarted = true;
  uiCtx.window.location.hash = '#/stats?section=yearbook&year=2025';
  uiCtx.navigateTo('travelDetail', { id: 7 });
  assert.equal(uiCtx.window.location.hash, '#/travels/7');
  assert.equal(uiCtx.previousRouteBackLabel('travels'), 'Rocznik', 'back label reflects Yearbook origin');
  uiCtx.navigateBackOr('travels');
  assert.equal(uiCtx.window.location.hash, '#/stats?section=yearbook&year=2025', 'navigateBackOr returns to exact origin route');
  assert.equal(uiCtx.previousRouteBackLabel('travels'), 'Podróże', 'after stack drains, back label falls back to default tab');

  // Escape closes topmost modal / confirm overlay
  const modalEl = elementStub();
  modalEl.id = 'test-modal-overlay';
  modalEl.classList.add('modal-overlay');
  uiCtx.document.querySelectorAll = (sel) => (sel.includes('modal-overlay') ? [modalEl] : []);
  assert.equal(uiCtx.closeTopOverlayOnEscape(), true, 'Escape closes topmost open modal');
  assert.equal(modalEl.classList.contains('leaving'), true, 'Escape triggers closeModal leaving transition');

  // Location todo travel picker search filters by name, year, or purpose
  const pickerTravels = [
    { id: 1, name: 'Sycylia', start_date: '2025-07-10', end_date: '2025-07-18', purpose: 'Wakacje' },
    { id: 2, name: 'Berlin', start_date: '2024-11-02', end_date: '2024-11-04', purpose: 'Służbowo' },
  ];
  const filteredByYear = uiCtx.buildLocationTodoTravelPickerList(pickerTravels, '2024');
  assert.match(filteredByYear, /Berlin/, 'travel picker search matches year');
  assert.doesNotMatch(filteredByYear, /Sycylia/, 'travel picker search excludes non-matching trips');
  const emptySearch = uiCtx.buildLocationTodoTravelPickerList(pickerTravels, 'Antarktyda');
  assert.match(emptySearch, /Brak pasujących podróży/, 'travel picker shows explicit empty search result');

  // Shared createLocationWithDuplicateCheck helper handles local cancel & server 409 force retry
  const dupPosts = [];
  uiCtx.confirmDuplicateLocation = async () => false;
  const cancelled = await uiCtx.createLocationWithDuplicateCheck({
    body: { name: 'Helsinki', country_id: 1, location_type_id: 1, parent_location_id: null },
    allLocs: [{ id: 10, name: 'Helsinki', country_name: 'Finlandia', parent_location_id: null }],
    countryName: 'Finlandia',
  });
  assert.equal(cancelled.cancelled, true, 'duplicate helper cancels cleanly when user rejects duplicate');

  uiCtx.confirmDuplicateLocation = async () => true;
  let postAttempt = 0;
  uiCtx.apiPost = async (url, payload) => {
    dupPosts.push({ url, payload });
    postAttempt += 1;
    if (postAttempt === 1) return { error: 'Takie miejsce już istnieje', duplicate: true, existing: { id: 10, name: 'Porto' } };
    return { id: 99, name: payload.name };
  };
  const createdAfterConfirm = await uiCtx.createLocationWithDuplicateCheck({
    body: { name: 'Porto', country_id: 2, location_type_id: 1, parent_location_id: null },
    allLocs: [],
    countryName: 'Portugalia',
  });
  assert.equal(createdAfterConfirm.id, 99, 'duplicate helper retries with force_duplicate after server 409 confirmation');
  assert.equal(dupPosts.length, 2);
  assert.equal(dupPosts[1].payload.force_duplicate, true);

  // Shared mountSheetModal helper creates modal with backdrop close
  let appendedModal = null;
  uiCtx.document.body.appendChild = (el) => { appendedModal = el; };
  const mounted = uiCtx.mountSheetModal({
    id: 'shared-sheet-test',
    title: 'Testowy arkusz',
    bodyHtml: '<div class="form-section">OK</div>',
  });
  assert.equal(mounted, appendedModal, 'mountSheetModal appends overlay to body');
  assert.match(mounted.innerHTML, /Testowy arkusz/, 'mountSheetModal renders escaped title');
}

// Etap A: Locations Atlas, category styling, hierarchy grouping, parent search, and redesigned detail profile
{
  const locCtx = createIsolatedContext([utilsPath, componentsPath, mapPath, locationsPath, locationInspirationsPath]);
  assert.equal(locCtx.locationCategory('plaża'), 'nature', 'beach maps to nature category');
  assert.equal(locCtx.locationCategory('restauracja'), 'food', 'restaurant maps to food category');
  assert.equal(locCtx.locationCategory('świątynia'), 'culture', 'temple maps to culture category');
  assert.equal(locCtx.locationCategory('lotnisko'), 'transit', 'airport maps to transit category');
  assert.equal(locCtx.locationCategory('miasto'), 'place', 'city maps to default place category');
  assert.match(locCtx.locationTypeGradient('restauracja'), /linear-gradient/, 'category gradient returns valid CSS gradient');

  const sampleLocs = [
    { id: 1, name: 'Pekin', country_name: 'Chiny', location_type: 'miasto', parent_location_id: null, parent_name: null, visit_count: 1, last_visit: '2011-04-22', latitude: 39.9, longitude: 116.4 },
    { id: 2, name: 'Letni Pałac', country_name: 'Chiny', location_type: 'atrakcja turystyczna', parent_location_id: 1, parent_name: 'Pekin', visit_count: 1, last_visit: '2011-04-22', latitude: 39.99, longitude: 116.27 },
    { id: 3, name: 'Długa Galeria', country_name: 'Chiny', location_type: 'atrakcja turystyczna', parent_location_id: 2, parent_name: 'Letni Pałac', visit_count: 1, last_visit: '2011-04-22', latitude: 39.99, longitude: 116.27 },
    { id: 4, name: 'Ao Nang', country_name: 'Tajlandia', location_type: 'miasto', parent_location_id: null, parent_name: null, visit_count: 0, last_visit: null, latitude: null, longitude: null },
  ];

  const atlasHtml = locCtx.buildLocationAtlasHtml(sampleLocs);
  assert.match(atlasHtml, /atlas-country-grid/, 'Atlas renders country grid');
  assert.match(atlasHtml, /Chiny/, 'Atlas lists country names');
  assert.match(atlasHtml, /openLocationAtlasCountry\('Chiny'\)/, 'Atlas cards open selected country');
  assert.ok(atlasHtml.indexOf('Chiny') < atlasHtml.indexOf('Tajlandia'), 'default Atlas order sorts by location count desc');

  const grouped = locCtx.buildCountryHierarchyGroups(sampleLocs.filter(l => l.country_name === 'Chiny'));
  assert.equal(grouped.hasHierarchy, true, 'country hierarchy detects nested parent-child places');
  assert.equal(grouped.groups.length, 1, 'grandchild rolls up under its root city group');
  assert.equal(grouped.groups[0].title, 'Pekin');
  assert.equal(grouped.groups[0].items.length, 3);

  const foodCard = locCtx.locCardHtml({
    id: 5,
    name: 'Deyuelou Restaurant',
    country_name: 'Chiny',
    location_type: 'restauracja',
    parent_name: 'Suzhou',
    visit_count: 2,
    last_visit: '2011-04-29',
    latitude: 31.3,
    longitude: 120.6,
  });
  assert.match(foodCard, /loc-cat-food/, 'location card applies category color tone class');
  assert.match(foodCard, /loc-visit-pill visited">2×/, 'location card displays visit count pill');

  const leafProfileHtml = locCtx.renderLocationDetailProfile({
    id: 5,
    name: 'Deyuelou Restaurant',
    country_name: 'Chiny',
    location_type: 'restauracja',
    visit_count: 1,
    direct_visit_count: 1,
    child_visit_count: 0,
    child_location_count: 0,
    first_visit: '2011-04-29',
    last_visit: '2011-04-29',
    latitude: 31.3,
    longitude: 120.6,
    address: 'Tradycyjna restauracja w Suzhou.',
    quality: { complete: true, score: 100, missing: [], missing_keys: [] },
  }, [{ id: 32 }], []);
  assert.doesNotMatch(leafProfileHtml, /Przez podrzędne/, 'leaf location hides zero child-visit metrics');
  assert.match(leafProfileHtml, /location-metrics-grid compact/, 'leaf location uses compact metric grid');

  const detailView = elementStub();
  locCtx.document.getElementById = id => (id === 'view' ? detailView : null);
  locCtx.api = async () => ({
    id: 5,
    name: 'Deyuelou Restaurant',
    country_name: 'Chiny',
    location_type: 'restauracja',
    parent_location_id: 1,
    parent_name: 'Suzhou',
    latitude: 31.3,
    longitude: 120.6,
    visit_count: 1,
    visits: [],
    child_visits: [],
    children: [],
    quality: { complete: true, score: 100, missing: [], missing_keys: [] },
  });
  vm.runInContext('currentTab = "locationDetail"', locCtx);
  await locCtx.openLocation(5, { fromRouter: true });
  assert.match(detailView.innerHTML, /location-detail-hero/, 'location detail uses category gradient hero');
  assert.match(detailView.innerHTML, /showTravelOnMap\(\[5\]\)/, 'location detail with GPS exposes map shortcut');
  assert.equal(count(detailView.innerHTML, 'Deyuelou Restaurant'), 1, 'location detail renders the place title once without duplication');
}

// Etap B: Overview trend chart, rating distribution, seasonality, scoped HoF, and Yearbook covers/details
{
  const bCtx = createIsolatedContext([utilsPath, componentsPath, statsYearbookPath, statsPath]);
  const trendHtml = bCtx.renderYearsTrendCard([
    { year: 2023, count: 4, days: 18 },
    { year: 2024, count: 6, days: 32 },
    { year: 2025, count: 5, days: 25 },
  ], 2024);
  assert.match(trendHtml, /Podróże w latach/, 'overview trend card renders heading');
  assert.match(trendHtml, /year-trend-col peak active/, 'selected peak year gets both peak and active classes');
  assert.match(trendHtml, /toggleStatsYearFilter\(2024\)/, 'trend bars toggle year filter on click');

  const ratingsHtml = bCtx.renderRatingDistribution([
    { rating: 5.0, count: 6 },
    { rating: 4.5, count: 4 },
  ], 12);
  assert.match(ratingsHtml, /Rozkład ocen/, 'rating distribution renders heading');
  assert.match(ratingsHtml, /Oceniono 10 z 12 podróży/, 'rating distribution shows rated coverage');

  const heatmapHtml = bCtx.svgHeatmap([
    { year: 2024, month: 7, days: 14 },
    { year: 2025, month: 1, days: 5 },
  ]);
  assert.match(heatmapHtml, /selectHeatmapCell\(2024, 7, 14\)/, 'active heatmap cells support tap selection');
  assert.match(heatmapHtml, /seasonality-block/, 'heatmap includes seasonality summary');
  assert.match(heatmapHtml, /Lato/, 'seasonality renders season pills');

  const scopedHofHtml = bCtx.renderHallOfFame({
    longest: { id: 1, name: 'Sycylia', value: 12 },
    longest_gap: { id: 2, name: 'Przerwa', value: 90 },
  }, ['', 'Sty'], 2025);
  assert.match(scopedHofHtml, /Rekordy 2025/, 'year-filtered Hall of Fame reflects selected year in heading');
  assert.match(scopedHofHtml, /hof-more/, 'secondary continuity records fold into expandable section');

  const yearbookHtml = bCtx.renderYearbook([
    {
      year: 2025,
      trips: 7,
      days: 30,
      countries: 3,
      locations_count: 24,
      flights: 6,
      amount_by_currency: { PLN: 8000 },
      top_participants: [{ id: 2, name: 'Hania', trips: 5 }],
      new_countries: [{ id: 1, name: 'Tajlandia', trips: 1 }],
      new_countries_count: 1,
      returning_countries: [],
      returning_countries_count: 0,
      months: [{ month: 7, days: 14 }],
      story: { title: 'Rok odkryć', summary: '7 podróży.' },
      trips_list: Array.from({ length: 7 }, (_, i) => ({
        id: i + 1, name: `Podróż ${i + 1}`, start_date: '2025-07-01', end_date: '2025-07-04', days: 4,
      })),
    },
    {
      year: 2011,
      trips: 1,
      days: 15,
      countries: 1,
      new_countries: [{ id: 2, name: 'Chiny', trips: 1 }],
      new_countries_count: 1,
      returning_countries: [],
      returning_countries_count: 0,
      months: [{ month: 4, days: 15 }],
      story: { title: 'Rok w drodze', summary: 'Chiny.' },
      trips_list: [{ id: 32, name: 'Cesarskie Chiny', start_date: '2011-04-18', end_date: '2011-05-02', days: 15 }],
    },
  ], null);
  assert.match(yearbookHtml, /yearbook-chapter-details" open/, 'latest yearbook chapter opens by default');
  assert.match(yearbookHtml, /yearbook-chapter-details">/, 'older yearbook chapters start collapsed as covers');
  assert.match(yearbookHtml, /openCountryInLocations\('Tajlandia'\)/, 'yearbook country chips link to Locations');
  assert.match(yearbookHtml, /Towarzysze roku/, 'yearbook shows annual companions');
  assert.match(yearbookHtml, /Pokaż pozostałe podróże \(\+1\)/, 'yearbook exposes overflow trips beyond initial 6');
}

// Etap C: Countries metric switch + collapsible trivia, Participants styles/relations, Quality dual health, Costs by purpose & compact labels
{
  const cCtx = createIsolatedContext([utilsPath, componentsPath, statsYearbookPath, statsPath]);

  assert.equal(cCtx.formatCompactCost(12500), '12,5k', 'large costs format compactly for timeline axis');
  assert.match(cCtx.formatCompactCost(950), /950/, 'small costs stay exact');

  const costPurposeHtml = cCtx.renderCostByPurpose([{
    currency: 'PLN',
    items: [{ purpose: 'Wakacje', trip_count: 5, days: 40, total: 20000, avg_trip: 4000, avg_per_day: 500 }],
  }]);
  assert.match(costPurposeHtml, /Koszty według celu/, 'costs section renders cost-by-purpose card');
  assert.match(costPurposeHtml, /Wakacje/, 'cost-by-purpose lists trip purposes');

  const topCountriesHtml = cCtx.renderTopCountriesCard({
    country_history: {
      countries: [
        { name: 'Włochy', days_spent: 40, trips: 6, location_count: 90 },
        { name: 'Chiny', days_spent: 15, trips: 1, location_count: 76 },
      ],
    },
  }, null);
  assert.match(topCountriesHtml, /setTopCountriesMetric\('locations'\)/, 'top countries exposes metric switcher');
  assert.match(topCountriesHtml, /openCountryInLocations\('Włochy'\)/, 'top countries rows link to Locations');

  const locTypesHtml = cCtx.renderLocationTypesCard([
    { location_type: 'restauracja', locations: 50 },
    { location_type: 'plaża', locations: 20 },
  ]);
  assert.match(locTypesHtml, /Kategorie miejsc/, 'countries tab renders visual location type breakdown');
  assert.match(locTypesHtml, /restauracja/, 'location types card lists types');

  const partStyleHtml = cCtx.renderParticipantStyleCards({
    avg_group_size: 2.3,
    largest_group: { id: 9, name: 'Hiszpania', count: 6 },
    trip_styles: [{ name: 'We dwoje', count: 10 }, { name: 'Grupowe (3+)', count: 4 }],
    by_relation: [{ name: 'Rodzina', trips: 12, people: 3 }],
  });
  assert.match(partStyleHtml, /Styl podróżowania/, 'participants section renders travel style donut');
  assert.match(partStyleHtml, /Według relacji/, 'participants section renders relation breakdown');
  assert.match(partStyleHtml, /openTravel\(9\)/, 'largest group card opens the matching trip');

  const partRankHtml = cCtx.renderParticipantsRankingCard([
    { id: 2, name: 'Hania Pastuszak', relation_type: 'Rodzina', trips: 20, days: 110, avg_rating: 4.7, last_trip: '2025-07-28' },
  ]);
  assert.match(partRankHtml, /participant-rank-avatar">HP</, 'participant ranking renders initials avatar');
  assert.match(partRankHtml, /★ 4,7/, 'participant ranking shows shared average rating');

  const locQualityHtml = cCtx.renderLocationDataQuality({
    total: 880,
    complete: 579,
    counts: { missing_gps: 72, missing_address: 208, missing_notes: 143, not_visited: 40 },
  });
  assert.match(locQualityHtml, /Jakość danych · Miejsca/, 'quality section includes locations health card');
  assert.match(locQualityHtml, /66%/, 'locations health card computes completion percentage');
  assert.match(locQualityHtml, /openLocationTodoView\(\)/, 'locations health card links to locations todo worklist');
  assert.match(locQualityHtml, /navigateTo\('locationTodo', \{ missing: 'missing_gps' \}\)/, 'missing bar deep-links to filtered locations worklist');
}

console.log('JS smoke tests passed');
