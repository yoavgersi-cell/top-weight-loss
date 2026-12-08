/* Hybrid picker controller. No tracking or clinical data; only catalog-backed selections. */
(function () {
  'use strict';
  const D = window.DM_DATA, C = window.DM_SELECTOR, V = window.DM_SELECTOR_VIEWS, H = window.DM_PICKER;
  const root = document.querySelector('[data-ds-root]');
  if (!root || !H) return;
  const $ = q => document.querySelector(q), mobile = matchMedia('(max-width: 900px)');
  const storage = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch { /* In-memory flow remains usable. */ } } };
  let state, restorePickerFocus = true, pickerScroll = 0, lastDetailsFocus, drag, returnToCare = false, returnToSubtypes = false;
  const cachedVariants = new Map();
  const picker = document.createElement('dialog');
  picker.id = 'ds-treatment-sheet'; picker.className = 'dhp-sheet'; picker.setAttribute('aria-labelledby', 'dhp-sheet-title');
  root.append(picker);
  const detail = $('#ds-sheet');
  const product = () => H.selected(state);
  const variantFor = (p, index) => C.variants(p).includes(p?.variants[index]) ? p.variants[index] : C.lowestTotal(p);
  function saveVariant() { if (product() && C.variants(product()).includes(state.variant)) cachedVariants.set(product().id, product().variants.indexOf(state.variant)); }
  function focus(id) { document.getElementById(id)?.focus({ preventScroll: true }); }
  function render(focusId) {
    root.dataset.dsHybrid = state.gated ? 'false' : 'true';
    $('#ds-panel').innerHTML = state.gated ? V.gate(state.state, state.acknowledged) : H.panel(state);
    const p = H.available(state).includes(product()) ? product() : null;
    document.title = p ? C.productName(p) + ' pricing | DudeMeds' : 'Find your treatment. Know your price. | DudeMeds';
    if (focusId) focus(focusId);
  }
  function snapshot(sheetOpen = false) { return { category: state.category, productId: state.productId, type: state.type, patientPath: state.patientPath, trtCurrent: state.trtCurrent, wlCurrent: state.wlCurrent, wlRx: state.wlRx, wlMedication: state.wlMedication, wlPrevious: state.wlPrevious, variantIndex: product()?.variants.indexOf(state.variant) ?? -1, sheetOpen }; }
  function record(mode = 'replace', sheetOpen = false, preservePath = false) {
    if (!['https:', 'http:'].includes(location.protocol) || window.DM_OFFLINE) return;
    const url = new URL(location.href), p = product();
    if (!preservePath) {
      url.pathname = p ? '/pricing/' + p.category + '/' + p.id : state.category ? '/pricing/' + state.category : '/pricing';
      for (const key of ['prod', 'cat', 'state']) url.searchParams.delete(key);
      if (state.type) url.searchParams.set('type', state.type);
      else url.searchParams.delete('type');
    }
    history[mode === 'push' ? 'pushState' : 'replaceState']({ ...history.state, dmPicker: snapshot(sheetOpen) }, '', url);
  }
  function lockPage() {
    pickerScroll = window.scrollY;
    document.body.classList.add('dhp-modal-open');
    document.body.style.top = '-' + pickerScroll + 'px';
  }
  function unlockPage() {
    document.body.classList.remove('dhp-modal-open'); document.body.style.removeProperty('top');
    window.scrollTo({ top: pickerScroll, behavior: 'instant' });
  }
  function openPicker(addHistory = true) {
    if (!mobile.matches || !H.isConsented(state) || !H.hasCareArea(state) || !H.canShop(state)) return;
    if (picker.open) return;
    if (detail.open) detail.close();
    picker.innerHTML = H.sheet(state);
    if (typeof picker.showModal !== 'function') { root.classList.add('dhp-inline-fallback'); focus('dhp-options-title'); return; }
    if (addHistory) record('push', true);
    restorePickerFocus = true; lockPage(); picker.showModal(); focus('dhp-sheet-title');
    const checked = picker.querySelector('[aria-pressed="true"]');
    if (checked) checked.scrollIntoView({ block: 'nearest' });
  }
  function closePickerNative(restore = true) {
    if (!picker.open) return;
    restorePickerFocus = restore;
    unlockPage();
    picker.style.removeProperty('transform');
    picker.close();
  }
  function requestClosePicker(toCare = false, toSubtypes = false) {
    if (!picker.open) return;
    returnToCare = toCare;
    returnToSubtypes = toSubtypes;
    if (history.state?.dmPicker?.sheetOpen) history.back();
    else closePickerNative();
  }
  function focusCareArea() {
    focus(state.category ? 'ds-care-' + state.category : 'ds-title');
    $('#ds-care-areas')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  picker.addEventListener('close', () => {
    if (restorePickerFocus && !picker.open) {
      if (returnToSubtypes) { returnToSubtypes = false; focus('ds-subtype-' + (state.type || 'all')); $('#ds-subtypes')?.scrollIntoView({block:'nearest'}); }
      else if (returnToCare) { returnToCare = false; focusCareArea(); }
      else focus('ds-pick-open');
    }
  });
  // Wrap keyboard navigation inside each open modal, including browser chrome boundaries.
  for (const modal of [picker, detail]) modal.addEventListener('keydown', ev => {
    if (ev.key !== 'Tab' || !modal.open) return;
    const tabbable = [...modal.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length > 0);
    const first = tabbable[0], last = tabbable[tabbable.length - 1], active = document.activeElement;
    if (!first) { ev.preventDefault(); return; }
    if (ev.shiftKey && (active === first || !tabbable.includes(active))) {
      ev.preventDefault(); last.focus();
    } else if (!ev.shiftKey && (active === last || !tabbable.includes(active))) {
      ev.preventDefault(); first.focus();
    }
  });
  picker.addEventListener('cancel', ev => { ev.preventDefault(); requestClosePicker(); });
  picker.addEventListener('click', ev => { if (ev.target === picker) { const r = picker.getBoundingClientRect(); if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) requestClosePicker(); } });
  picker.addEventListener('pointerdown', ev => {
    if (!ev.target.closest('[data-picker-handle]')) return;
    drag = { y: ev.clientY, id: ev.pointerId }; ev.target.setPointerCapture(ev.pointerId);
  });
  picker.addEventListener('pointermove', ev => { if (drag?.id === ev.pointerId) picker.style.transform = `translateY(${Math.max(0, ev.clientY - drag.y)}px)`; });
  picker.addEventListener('pointerup', ev => { if (!drag || drag.id !== ev.pointerId) return; const distance = ev.clientY - drag.y; drag = null; picker.style.removeProperty('transform'); if (distance > 75) requestClosePicker(); });
  picker.addEventListener('pointercancel', () => { drag = null; picker.style.removeProperty('transform'); });
  function chooseCareArea(value) {
    if (!H.isConsented(state) || !D.categories.some(c => c.slug === value) || value === state.category) return;
    saveVariant();
    state.category = value; state.productId = ''; state.variant = null; state.type = ''; state.patientPath = 'new'; state.trtCurrent = ''; state.wlCurrent = ''; state.wlRx = ''; state.wlMedication = ''; state.wlPrevious = '';
    record('push'); render('ds-care-' + value);
    $('#ds-announcement').textContent = 'Care area changed. Choose a treatment to see its full total.';
    if (!H.supportsPatientPath(state)) openPicker();
  }
  function chooseSubtype(value) {
    if (!H.isConsented(state) || !H.canShop(state) || !H.validGroup(state.category, value) || state.type === value) return;
    if (value && !H.available({...state, type:value}).length) return;
    saveVariant(); state.type = value; state.productId = ''; state.variant = null;
    record('push'); render('ds-subtype-' + (value || 'all'));
    $('#ds-announcement').textContent = 'Treatment type changed. Choose an option to see its total.';
    openPicker();
  }
  function choose(id, fromSheet = false) {
    if (!H.isConsented(state) || !H.canShop(state)) return;
    const p = H.available(state).find(p => p.id === id); if (!p) return;
    const changed = p.id !== state.productId;
    saveVariant(); state.productId = p.id;
    state.variant = variantFor(p, cachedVariants.get(p.id));
    record(fromSheet ? 'replace' : changed ? 'push' : 'replace');
    closePickerNative(false);
    render(fromSheet ? 'dhp-summary-title' : 'dhp-choice-' + p.id);
    $('#ds-announcement').textContent = C.productName(p) + ' selected. Full listed total ' + C.money(state.variant.price) + '.';
    if (fromSheet) window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function openDetails(tab = 'details') {
    if (!H.isConsented(state) || !H.available(state).includes(product()) || !state.variant) return;
    lastDetailsFocus = $('#ds-open-details'); detail.innerHTML = V.details(state, tab);
    if (!detail.open) detail.showModal();
    detail.querySelector(tab === 'details' ? '[data-ds-close]' : `[data-ds-tab="${tab}"]`)?.focus();
  }
  detail.addEventListener('close', () => { if (lastDetailsFocus?.isConnected) lastDetailsFocus.focus({ preventScroll: true }); });
  detail.addEventListener('click', ev => { if (ev.target !== detail) return; const r = detail.getBoundingClientRect(); if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) detail.close(); });
  function gateReady() { if ($('#ds-gate-submit')) $('#ds-gate-submit').disabled = !(C.hasState(D, $('#ds-state').value) && $('#ds-agree').checked); }
  document.addEventListener('submit', ev => {
    if (ev.target.id !== 'ds-gate-form') return;
    ev.preventDefault();
    const value = $('#ds-state').value, yes = $('#ds-agree').checked;
    if (!C.hasState(D, value) || !yes) { $('#ds-gate-error').textContent = 'Select a state and review the acknowledgment to continue.'; $('#ds-gate-error').hidden = false; return; }
    state.state = value; state.acknowledged = true; state.gated = false;
    storage.set('dm_state', value); storage.set('dm_consent', '1');
    record(); render('ds-title');
    if (!state.productId && !H.supportsPatientPath(state)) openPicker();
  });
  document.addEventListener('input', ev => { if (['ds-state', 'ds-agree'].includes(ev.target.id)) gateReady(); });
  document.addEventListener('change', ev => {
    if (['ds-state', 'ds-agree'].includes(ev.target.id)) { gateReady(); return; }
    if (!H.isConsented(state)) return;
    if (ev.target.matches('input[data-flow-choice],select[data-flow-select]')) {
      const field = ev.target.dataset.flowChoice || ev.target.dataset.flowSelect;
      const value = ev.target.value;
      const allowed = {
        patientPath:['new','refill'],trtCurrent:['yes','no'],
        wlCurrent:['yes','no'],wlRx:['yes','no'],
        wlMedication:['semaglutide','tirzepatide'],
        wlPrevious:['','intro','kickstart','level-up','momentum','steady']
      };
      if (!allowed[field]?.includes(value)) return;
      if (field === 'patientPath' && !H.supportsPatientPath(state)) return;
      if (state[field] === value) return;
      closePickerNative(false);
      state[field] = value;
      // Keep an already selected deep-link offer hidden until answers make it eligible.
      // Clear only if the visitor changes to a different medication family.
      if (field === 'wlMedication' && product() && product().type !== value) { state.productId=''; state.variant=null; }
      state.type = '';
      if (field === 'patientPath') { state.trtCurrent='';state.wlCurrent='';state.wlRx='';state.wlMedication='';state.wlPrevious=''; }
      if (field === 'wlCurrent') { state.wlRx='';state.wlMedication='';state.wlPrevious=''; }
      if (field === 'wlRx') { state.wlMedication='';state.wlPrevious=''; }
      if (field === 'wlMedication') { state.wlPrevious=''; state.type=value; }
      if (field === 'wlPrevious') state.type=state.wlMedication || '';
      record('push');render(field === 'patientPath' ? 'ds-patient-' + value : ev.target.id);
      $('#ds-announcement').textContent = 'Your choices have been updated. Review your next step below.';
      return;
    }
    if (ev.target.matches('input[data-ds-care]')) { chooseCareArea(ev.target.value); return; }
    if (ev.target.matches('input[data-ds-subtype]')) { chooseSubtype(ev.target.value); return; }
    if (ev.target.matches('input[data-ds-pick]')) { choose(ev.target.value); return; }
    const id = ev.target.id, value = ev.target.value;
    if (['ds-schedule', 'ds-quantity'].includes(id)) {
      state.variant = C.choose(product(), state.variant, id.replace('ds-', ''), value); saveVariant(); record(); render(id);
      $('#ds-announcement').textContent = 'Configuration updated. Full listed total ' + C.money(state.variant.price) + '.';
    }
  });
  document.addEventListener('click', ev => {
    if (!(ev.target instanceof Element)) return;
    const el = ev.target.closest('button,a'); if (!el) return;
    if (el.id === 'ds-change-state') { state.gated = true; closePickerNative(false); render('ds-state'); }
    else if (el.id === 'ds-pick-open') openPicker();
    else if (el.hasAttribute('data-picker-close')) requestClosePicker();
    else if (el.hasAttribute('data-picker-care')) requestClosePicker(true);
    else if (el.hasAttribute('data-picker-subtypes')) requestClosePicker(false, true);
    else if (el.hasAttribute('data-ds-pick')) choose(el.dataset.dsPick, true);
    else if (el.id === 'ds-open-details') openDetails();
    else if (el.hasAttribute('data-ds-tab')) openDetails(el.dataset.dsTab);
    else if (el.hasAttribute('data-ds-close')) detail.close();
    else if (el.hasAttribute('data-ds-clear-type')) { state.type = ''; state.productId = ''; state.variant = null; record('replace', picker.open); render(); if (picker.open) { picker.innerHTML = H.sheet(state); focus('dhp-sheet-title'); } }
    else if (el.hasAttribute('data-ds-days')) {
      if (!H.isConsented(state) || !H.available(state).includes(product())) return;
      state.variant = C.choose(product(), state.variant, 'days', el.dataset.dsDays); saveVariant(); record(); render();
      document.querySelector(`[data-ds-days="${state.variant.days}"]`)?.focus({ preventScroll: true });
      $('#ds-announcement').textContent = 'Supply updated. Full listed total ' + C.money(state.variant.price) + '.';
    } else if (el.hasAttribute('data-ds-variant')) {
      if (!H.isConsented(state) || !H.available(state).includes(product())) return;
      const v = product()?.variants[Number(el.dataset.dsVariant)]; if (!C.validVariant(v) || !C.variants(product()).includes(v)) return;
      state.variant = v; saveVariant(); record(); detail.close(); render('ds-open-details');
      $('#ds-announcement').textContent = 'Plan updated. Your total is ' + C.money(v.price) + '.';
    } else if (el.id === 'ds-intake') {
      if (!H.available(state).includes(product()) || !H.canShop(state)) { ev.preventDefault(); return; }
      if (!H.isConsented(state) || !C.canProceed(D, state.state, state.acknowledged, product(), state.variant)) { ev.preventDefault(); state.gated = true; render('ds-state'); return; }
      if (C.isWeightLoss(product())) {
        ev.preventDefault(); const p = product(), v = state.variant, st = state.state;
        if (window.DM_WL_HANDOFF) window.DM_WL_HANDOFF(el, p, v, st, state.acknowledged, () => product() === p && H.available(state).includes(p) && state.variant === v && state.state === st && H.isConsented(state) && C.canProceed(D, st, state.acknowledged, p, v), {pathway:state.patientPath, currentDudeMeds:state.wlCurrent, recentRx:state.wlRx, medication:state.wlMedication, previousProgram:state.wlPrevious});
        return;
      }
      el.setAttribute('href', C.safeIntake(state.variant.intakeUrl));
    }
  });
  function restoreFromHistory() {
    if (!V.isPricing(location.pathname)) return;
    closePickerNative(false); if (detail.open) detail.close();
    const route = H.resolve(location.pathname, location.search), saved = history.state?.dmPicker;
    state = { ...state, ...route, patientPath: saved?.patientPath === 'refill' ? 'refill' : 'new', trtCurrent:saved?.trtCurrent || '', wlCurrent:saved?.wlCurrent || '', wlRx:saved?.wlRx || '', wlMedication:saved?.wlMedication || '', wlPrevious:saved?.wlPrevious || '', gated: !(C.hasState(D, state.state) && state.acknowledged) };
    state.variant = variantFor(product(), saved?.productId === state.productId ? saved.variantIndex : cachedVariants.get(state.productId));
    if (state.productId && !H.hasGroup(product(),state.type)) state.type = '';
    const backToCare = returnToCare, backToSubtypes = returnToSubtypes; returnToCare = false; returnToSubtypes = false;
    render(state.gated ? 'ds-state' : backToCare ? 'ds-care-' + state.category : backToSubtypes ? 'ds-subtype-' + (state.type || 'all') : mobile.matches && H.hasCareArea(state) ? state.productId ? 'dhp-summary-title' : 'ds-pick-open' : 'ds-title');
    if (backToCare) focusCareArea();
    if (backToSubtypes) $('#ds-subtypes')?.scrollIntoView({block:'nearest'});
    if (saved?.sheetOpen && !state.gated && H.canShop(state)) openPicker(false);
  }
  window.addEventListener('popstate', restoreFromHistory);
  mobile.addEventListener('change', () => { if (!mobile.matches && picker.open) { closePickerNative(false); record(); focus('dhp-options-title'); } });
  const initial = H.resolve(window.DM_OFFLINE ? root.dataset.dsPath : location.pathname, location.search);
  const requested = (new URLSearchParams(location.search).get('state') || storage.get('dm_state') || '').toUpperCase();
  const resident = C.hasState(D, requested) ? requested : '', acknowledged = storage.get('dm_consent') === '1';
  state = { ...initial, state: resident, acknowledged, gated: !(resident && acknowledged), patientPath: 'new', trtCurrent:'', wlCurrent:'', wlRx:'', wlMedication:'', wlPrevious:'', variant: null };
  const saved = history.state?.dmPicker;
  state.variant = variantFor(product(), saved?.productId === state.productId ? saved.variantIndex : undefined);
  if (state.productId && !H.hasGroup(product(),state.type)) state.type = '';
  record('replace', false, true); render();
  if (!state.gated && !state.productId && !H.supportsPatientPath(state)) openPicker();
})();
