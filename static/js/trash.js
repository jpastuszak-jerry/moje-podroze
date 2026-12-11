/* ── Kosz (soft delete) ───────────────────────────────────── */
async function openTrashModal() {
  if (!beginOverlayOpen('trash-overlay')) return;
  try {
  const data = await api('/api/trash');
  if (isApiError(data)) {
    toastApiError(data, 'Nie udało się wczytać kosza');
    return;
  }
  mountSheetModal({
    id: 'trash-overlay',
    title: '🗑 Kosz',
    headerActionLabel: 'Gotowe',
    bodyHtml: '<div class="form-section" id="trash-body"></div>',
  });
  renderTrashBody(data);
  } finally {
    finishOverlayOpen('trash-overlay');
  }
}

function renderTrashBody(data) {
  const body = document.getElementById('trash-body');
  if (!body) return;
  const travels = data.travels || [];
  const locations = data.locations || [];
  if (!travels.length && !locations.length) {
    body.innerHTML = '<div class="trash-empty">Kosz jest pusty</div>';
    return;
  }
  const travelHtml = travels.length ? `
    <div class="form-label trash-section-title">Podróże (${travels.length})</div>
    ${travels.map(t => `
      <div class="trash-row" id="trash-t-${t.id}">
        <div class="loc-icon">✈️</div>
        <div class="trash-row-main">
          <div class="loc-name">${escapeHtml(t.name || '(bez nazwy)')}</div>
          <div class="loc-sub">${fmtDate(t.start_date)} – ${fmtDate(t.end_date)}</div>
          <div class="loc-sub">usunięto ${fmtDate(t.deleted_at)}</div>
        </div>
        <div class="trash-actions">
          <button class="trash-action restore" onclick="restoreFromTrash('travel', ${t.id})">Przywróć</button>
          <button class="trash-action danger" onclick="hardDeleteFromTrash('travel', ${t.id})">Usuń trwale</button>
        </div>
      </div>`).join('')}
  ` : '';
  const locHtml = locations.length ? `
    <div class="form-label trash-section-title">Miejsca (${locations.length})</div>
    ${locations.map(l => `
      <div class="trash-row" id="trash-l-${l.id}">
        <div class="loc-icon">${locationIcon(l.location_type)}</div>
        <div class="trash-row-main">
          <div class="loc-name">${escapeHtml(l.name)}</div>
          <div class="loc-sub">${escapeHtml(l.location_type)} · ${escapeHtml(l.country_name)}</div>
          <div class="loc-sub">usunięto ${fmtDate(l.deleted_at)}</div>
        </div>
        <div class="trash-actions">
          <button class="trash-action restore" onclick="restoreFromTrash('location', ${l.id})">Przywróć</button>
          <button class="trash-action danger" onclick="hardDeleteFromTrash('location', ${l.id})">Usuń trwale</button>
        </div>
      </div>`).join('')}
  ` : '';
  body.innerHTML = travelHtml + locHtml;
}

async function restoreFromTrash(kind, id) {
  return withActionLock(`trash-restore-${kind}-${id}`, async () => {
    const path = kind === 'travel' ? `/api/travels/${id}/restore` : `/api/locations/${id}/restore`;
    const res = await apiPost(path, {});
    if (res.error) { toastApiError(res, 'Nie udało się przywrócić elementu'); return; }
    const row = document.getElementById(`trash-${kind === 'travel' ? 't' : 'l'}-${id}`);
    removeWithSlide(row, async () => {
      toast('Przywrócono', 'success');
      const data = await api('/api/trash');
      if (isApiError(data)) {
        toastApiError(data, 'Nie udało się odświeżyć kosza');
        return;
      }
      renderTrashBody(data);
    });
  });
}

async function hardDeleteFromTrash(kind, id) {
  return withActionLock(`trash-hard-delete-${kind}-${id}`, async () => {
    const ok = await askConfirm({
      title: 'Usunąć trwale?',
      message: 'Tej operacji NIE można cofnąć.',
      confirmText: 'Usuń trwale', danger: true,
    });
    if (!ok) return;
    const path = (kind === 'travel' ? `/api/travels/${id}` : `/api/locations/${id}`) + '?hard=1';
    const res = await apiDelete(path);
    if (res.error) { toastApiError(res, 'Nie udało się trwale usunąć elementu'); return; }
    const row = document.getElementById(`trash-${kind === 'travel' ? 't' : 'l'}-${id}`);
    removeWithSlide(row, async () => {
      toast('Usunięto trwale', 'success');
      const data = await api('/api/trash');
      if (isApiError(data)) {
        toastApiError(data, 'Nie udało się odświeżyć kosza');
        return;
      }
      renderTrashBody(data);
    });
  });
}
