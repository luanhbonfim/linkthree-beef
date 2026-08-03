/* =====================================================================
   main.js — Portal TI · Better Group
   Persistência: API /api/data (data.json no servidor)
   ===================================================================== */

/* ─── SVG Icons ───────────────────────────────────────────────── */
const SVG = {
  clock:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  bars:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  monitor:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  camera:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  search:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  link:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
  grip:     `<svg viewBox="0 0 16 24" fill="currentColor" width="10" height="16"><circle cx="5" cy="5"  r="1.6"/><circle cx="11" cy="5"  r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="11" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="11" cy="19" r="1.6"/></svg>`,
  trash:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>`,
  pencil:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  chevron:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="9 18 15 12 9 6"/></svg>`,
  plus:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="13" height="13"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  pencilSm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  check:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>`,
};

const ICON_MAP = {
  'horas-extras':    SVG.clock,
  'dashboard-abate': SVG.bars,
  'itsm':            SVG.monitor,
  'cameras-ifm':     SVG.camera,
  'peso-container':  SVG.database,
  'sintegra':        SVG.search,
};

/* ─── Dados padrão ───────────────────────────────────────────── */
const DEFAULT_DATA = {
  sections: [
    {
      id: 'rh-operacoes', label: 'RH & Operações',
      links: [
        { id: 'horas-extras',    title: 'Sistema de Horas Extras', desc: 'Lançamento e aprovação de HE · RH',   url: '#', status: 'online' },
        { id: 'dashboard-abate', title: 'Dashboard de Abate',      desc: 'Painel em tempo real · Produção',      url: '#', status: 'online' },
      ]
    },
    {
      id: 'infra-ti', label: 'Infraestrutura & TI',
      links: [
        { id: 'itsm',           title: 'ITSM',            desc: 'Contratos, faturas e ativos de TI',      url: '#', status: 'online' },
        { id: 'cameras-ifm',    title: 'Câmeras ifm O2I', desc: 'Taxa de leitura em tempo real · Sorter', url: '#', status: 'online' },
        { id: 'peso-container', title: 'PESO Container',  desc: 'Controle de trigger Oracle · BETTER',    url: '#', status: 'online' },
      ]
    },
    {
      id: 'fiscal', label: 'Fiscal & Compliance',
      links: [
        { id: 'sintegra', title: 'Consulta SINTEGRA', desc: 'Verificação de IE por CNPJ', url: '#', status: 'amber' },
      ]
    },
  ]
};

/* ─── API ────────────────────────────────────────────────────── */
async function loadData() {
  try {
    const res = await fetch('/api/data');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const d = await res.json();
    if (d && Array.isArray(d.sections)) return d;
    const defaults = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData(defaults);
    return defaults;
  } catch (err) {
    console.warn('[Portal TI] API indisponível, usando defaults:', err);
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData(d) {
  fetch('/api/data', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(d),
  }).catch(err => console.error('[Portal TI] Erro ao salvar:', err));
}

function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ─── HTML builders ──────────────────────────────────────────── */
function dotClass(st) { return st === 'amber' ? 'dot amber' : st === 'offline' ? 'dot off' : 'dot'; }

function cardHTML(link) {
  /* data-* guardam todos os valores para preencher o modal de edição */
  return `
    <a class="card" href="${esc(link.url || '#')}"
       data-id="${esc(link.id)}"
       data-title="${esc(link.title)}"
       data-desc="${esc(link.desc)}"
       data-url="${esc(link.url || '#')}"
       data-status="${esc(link.status)}"
       draggable="false"
       target="_blank" rel="noopener">
      <div class="drag-handle" draggable="true" title="Arrastar para mover">${SVG.grip}</div>
      <div class="card-icon">${ICON_MAP[link.id] || SVG.link}</div>
      <div class="card-body">
        <div class="card-title">${esc(link.title)}</div>
        <div class="card-desc">${esc(link.desc)}</div>
      </div>
      <div class="card-right">
        <span class="${dotClass(link.status)}"></span>
        <span class="view-arrow">${SVG.chevron}</span>
        <button class="btn-edit-card"   data-id="${esc(link.id)}" title="Editar"   type="button">${SVG.pencilSm}</button>
        <button class="btn-delete-card" data-id="${esc(link.id)}" title="Excluir"  type="button">${SVG.trash}</button>
      </div>
    </a>`;
}

function sectionHTML(section) {
  return `
    <section class="section" data-section-id="${esc(section.id)}">
      <div class="section-header">
        <div class="section-drag-handle" draggable="true" title="Arrastar seção">${SVG.grip}</div>
        <div class="section-label">${esc(section.label)}</div>
        <div class="section-actions">
          <button class="btn-edit-section"   data-section-id="${esc(section.id)}" title="Renomear seção" type="button">${SVG.pencilSm}</button>
          <button class="btn-delete-section" data-section-id="${esc(section.id)}" title="Excluir seção"  type="button">${SVG.trash}</button>
        </div>
      </div>
      <div class="cards" data-section-id="${esc(section.id)}">${section.links.map(cardHTML).join('')}</div>
      <button class="btn-add-link" type="button">${SVG.plus} Adicionar link</button>
    </section>`;
}

/* ─── Render ─────────────────────────────────────────────────── */
const main = document.getElementById('main-content');

async function render(data = null) {
  if (!data) data = await loadData();
  main.innerHTML =
    data.sections.map(sectionHTML).join('') +
    `<button class="btn-add-section" id="btn-add-section" type="button">${SVG.plus} Nova seção</button>`;
  bindEvents();
}

/* ─── Modo edição ────────────────────────────────────────────── */
const editBtn = document.getElementById('btn-edit-toggle');

function toggleEditMode() {
  const active = document.body.classList.toggle('edit-mode');
  editBtn.classList.toggle('active', active);
  editBtn.innerHTML = active
    ? `${SVG.check}<span>Concluir</span>`
    : `${SVG.pencil}<span>Editar</span>`;
}

/* ─── Modal: Adicionar / Editar ──────────────────────────────── */
const addOverlay = document.getElementById('modal-overlay');

/*
  _addMode:
    'link'         → criar novo link
    'section'      → criar nova seção
    'edit-link'    → editar link existente (usa _editId)
    'edit-section' → renomear seção existente (usa _editId)
*/
let _addMode = null, _addSectionId = null, _editId = null;

function openAddModal(mode, sectionId = null, editId = null) {
  _addMode = mode;
  _addSectionId = sectionId;
  _editId = editId;

  const isLink    = mode === 'link' || mode === 'edit-link';
  const isEdit    = mode === 'edit-link' || mode === 'edit-section';

  document.getElementById('modal-title').textContent =
    mode === 'link'         ? 'Novo link'      :
    mode === 'section'      ? 'Nova seção'     :
    mode === 'edit-link'    ? 'Editar link'    : 'Renomear seção';

  document.getElementById('modal-save').textContent = isEdit ? 'Salvar' : 'Adicionar';

  document.getElementById('modal-fields-link').style.display    = isLink ? '' : 'none';
  document.getElementById('modal-fields-section').style.display = isLink ? 'none' : '';

  /* Limpa ou pré-preenche */
  if (mode === 'edit-link') {
    const card = main.querySelector(`.card[data-id="${editId}"]`);
    document.getElementById('input-title').value  = card?.dataset.title  ?? '';
    document.getElementById('input-desc').value   = card?.dataset.desc   ?? '';
    document.getElementById('input-url').value    = card?.dataset.url    ?? '';
    document.getElementById('input-status').value = card?.dataset.status ?? 'online';
  } else if (mode === 'edit-section') {
    const lbl = main.querySelector(`.section[data-section-id="${editId}"] .section-label`);
    document.getElementById('input-section-label').value = lbl?.textContent ?? '';
  } else {
    document.getElementById('input-title').value         = '';
    document.getElementById('input-desc').value          = '';
    document.getElementById('input-url').value           = '';
    document.getElementById('input-status').value        = 'online';
    document.getElementById('input-section-label').value = '';
  }

  addOverlay.classList.add('open');
  setTimeout(() => {
    const focus = isLink
      ? document.getElementById('input-title')
      : document.getElementById('input-section-label');
    focus?.focus();
    focus?.select();
  }, 60);
}

function closeAddModal() { addOverlay.classList.remove('open'); }

async function handleAddSave() {
  const data = await loadData();

  if (_addMode === 'link') {
    const title = document.getElementById('input-title').value.trim();
    if (!title) { document.getElementById('input-title').focus(); return; }
    const sec = data.sections.find(s => s.id === _addSectionId);
    if (!sec) return;
    sec.links.push({
      id:     uid(),
      title,
      desc:   document.getElementById('input-desc').value.trim(),
      url:    document.getElementById('input-url').value.trim() || '#',
      status: document.getElementById('input-status').value,
    });

  } else if (_addMode === 'edit-link') {
    const title = document.getElementById('input-title').value.trim();
    if (!title) { document.getElementById('input-title').focus(); return; }
    for (const sec of data.sections) {
      const link = sec.links.find(l => l.id === _editId);
      if (link) {
        link.title  = title;
        link.desc   = document.getElementById('input-desc').value.trim();
        link.url    = document.getElementById('input-url').value.trim() || '#';
        link.status = document.getElementById('input-status').value;
        break;
      }
    }

  } else if (_addMode === 'section') {
    const label = document.getElementById('input-section-label').value.trim();
    if (!label) { document.getElementById('input-section-label').focus(); return; }
    data.sections.push({ id: uid(), label, links: [] });

  } else if (_addMode === 'edit-section') {
    const label = document.getElementById('input-section-label').value.trim();
    if (!label) { document.getElementById('input-section-label').focus(); return; }
    const sec = data.sections.find(s => s.id === _editId);
    if (sec) sec.label = label;
  }

  saveData(data);
  closeAddModal();
  await render(data);
}

/* ─── Modal: Confirmar exclusão ──────────────────────────────── */
const confirmOverlay = document.getElementById('confirm-overlay');
let _pendingDelete = null;

function openConfirmModal(type, ids) {
  _pendingDelete = { type, ...ids };
  if (type === 'link') {
    const card = main.querySelector(`.card[data-id="${ids.linkId}"]`);
    const name = card ? card.querySelector('.card-title').textContent : ids.linkId;
    document.getElementById('confirm-text').textContent = `Excluir "${name}"?`;
  } else {
    const lbl  = main.querySelector(`.section[data-section-id="${ids.sectionId}"] .section-label`);
    const name = lbl ? lbl.textContent : ids.sectionId;
    document.getElementById('confirm-text').textContent =
      `Excluir a seção "${name}" e todos os seus links?`;
  }
  confirmOverlay.classList.add('open');
}

function closeConfirmModal() { confirmOverlay.classList.remove('open'); _pendingDelete = null; }

async function handleConfirmDelete() {
  if (!_pendingDelete) return;
  const data = await loadData();
  if (_pendingDelete.type === 'link') {
    for (const sec of data.sections) {
      const idx = sec.links.findIndex(x => x.id === _pendingDelete.linkId);
      if (idx !== -1) { sec.links.splice(idx, 1); break; }
    }
  } else {
    const idx = data.sections.findIndex(s => s.id === _pendingDelete.sectionId);
    if (idx !== -1) data.sections.splice(idx, 1);
  }
  saveData(data);
  closeConfirmModal();
  await render(data);
}

/* ─── Drag and Drop ──────────────────────────────────────────── */
let dragId = null, dragSectionId = null;   // drag de card
let dragSecId = null;                       // drag de seção

function clearDropStyles() {
  document.querySelectorAll('.drop-before,.drop-after,.drop-empty,.sec-drop-before,.sec-drop-after')
    .forEach(el => el.classList.remove('drop-before','drop-after','drop-empty','sec-drop-before','sec-drop-after'));
}

/* ── Drag de seção ── */
function onSecHandleDragStart(e) {
  if (!document.body.classList.contains('edit-mode')) { e.preventDefault(); return; }
  dragSecId = e.currentTarget.closest('.section').dataset.sectionId;
  e.dataTransfer.setData('text/plain', dragSecId);
  e.dataTransfer.effectAllowed = 'move';
  requestAnimationFrame(() => e.currentTarget.closest('.section').classList.add('dragging'));
}

function onSecHandleDragEnd(e) {
  e.currentTarget.closest('.section')?.classList.remove('dragging');
  clearDropStyles();
  dragSecId = null;
}

function onMainDragOver(e) {
  if (!dragSecId) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  clearDropStyles();
  const targetSec = e.target.closest('.section');
  if (targetSec && targetSec.dataset.sectionId !== dragSecId) {
    const rect = targetSec.getBoundingClientRect();
    targetSec.classList.add(e.clientY > rect.top + rect.height / 2 ? 'sec-drop-after' : 'sec-drop-before');
  }
}

async function onMainDrop(e) {
  if (!dragSecId) return;
  e.preventDefault();
  clearDropStyles();

  const capturedId = dragSecId;
  dragSecId = null;

  const targetSec  = e.target.closest('.section');
  const dropY      = e.clientY;
  const targetId   = targetSec?.dataset.sectionId;
  let insertAfter  = false;
  if (targetSec) {
    const rect = targetSec.getBoundingClientRect();
    insertAfter = dropY > rect.top + rect.height / 2;
  }

  const data = await loadData();
  const idx = data.sections.findIndex(s => s.id === capturedId);
  if (idx === -1) { await render(); return; }
  const [moved] = data.sections.splice(idx, 1);

  if (targetId && targetId !== capturedId) {
    const tIdx = data.sections.findIndex(s => s.id === targetId);
    data.sections.splice(insertAfter ? tIdx + 1 : tIdx, 0, moved);
  } else {
    data.sections.push(moved);
  }

  saveData(data);
  await render(data);
}

function onHandleDragStart(e) {
  if (!document.body.classList.contains('edit-mode')) { e.preventDefault(); return; }
  const card    = e.currentTarget.closest('.card');
  dragId        = card.dataset.id;
  dragSectionId = card.closest('.section').dataset.sectionId;
  e.dataTransfer.setData('text/plain', dragId);
  e.dataTransfer.effectAllowed = 'move';
  requestAnimationFrame(() => card.classList.add('dragging'));
}

function onHandleDragEnd(e) {
  const card = e.currentTarget.closest('.card');
  if (card) card.classList.remove('dragging');
  clearDropStyles();
}

function onCardsAreaDragOver(e) {
  if (!dragId) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  clearDropStyles();
  const targetCard = e.target.closest('.card');
  if (targetCard && targetCard.dataset.id !== dragId) {
    const rect = targetCard.getBoundingClientRect();
    targetCard.classList.add(e.clientY > rect.top + rect.height / 2 ? 'drop-after' : 'drop-before');
  } else {
    const cardsEl = e.target.closest('.cards');
    if (cardsEl && !cardsEl.querySelector('.card')) cardsEl.classList.add('drop-empty');
  }
}

async function onCardsAreaDrop(e) {
  e.preventDefault();
  if (!dragId) return;
  clearDropStyles();

  const capturedDragId        = dragId;
  const capturedDragSectionId = dragSectionId;
  dragId = null; dragSectionId = null;

  const targetCard      = e.target.closest('.card');
  const targetCards     = e.target.closest('.cards');
  const dropY           = e.clientY;
  const targetCardId    = targetCard?.dataset.id;
  const targetSectionId =
    targetCard?.closest('.section')?.dataset.sectionId ??
    targetCards?.dataset.sectionId;
  let insertAfter = false;
  if (targetCard) {
    const rect = targetCard.getBoundingClientRect();
    insertAfter = dropY > rect.top + rect.height / 2;
  }

  const data = await loadData();

  let movedLink = null;
  for (const sec of data.sections) {
    const idx = sec.links.findIndex(l => l.id === capturedDragId);
    if (idx !== -1) { [movedLink] = sec.links.splice(idx, 1); break; }
  }
  if (!movedLink) { await render(); return; }

  if (targetCardId && targetCardId !== capturedDragId) {
    const tSec = data.sections.find(s => s.id === targetSectionId);
    if (tSec) {
      const tIdx = tSec.links.findIndex(l => l.id === targetCardId);
      tSec.links.splice(insertAfter ? tIdx + 1 : tIdx, 0, movedLink);
    }
  } else if (targetSectionId) {
    const tSec = data.sections.find(s => s.id === targetSectionId);
    if (tSec) tSec.links.push(movedLink);
  } else {
    const origSec = data.sections.find(s => s.id === capturedDragSectionId);
    if (origSec) origSec.links.push(movedLink);
  }

  saveData(data);
  await render(data);
}

/* ─── Bind events ────────────────────────────────────────────── */
function bindEvents() {
  main.querySelectorAll('.btn-add-link').forEach(btn => {
    btn.addEventListener('click', () => openAddModal('link', btn.closest('.section').dataset.sectionId));
  });
  document.getElementById('btn-add-section').addEventListener('click', () => openAddModal('section'));

  /* Editar card */
  main.querySelectorAll('.btn-edit-card').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      openAddModal('edit-link', null, btn.dataset.id);
    });
  });

  /* Editar seção */
  main.querySelectorAll('.btn-edit-section').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openAddModal('edit-section', null, btn.dataset.sectionId);
    });
  });

  /* Excluir card */
  main.querySelectorAll('.btn-delete-card').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      openConfirmModal('link', { linkId: btn.dataset.id });
    });
  });

  /* Excluir seção */
  main.querySelectorAll('.btn-delete-section').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openConfirmModal('section', { sectionId: btn.dataset.sectionId });
    });
  });

  /* Drag de card */
  main.querySelectorAll('.drag-handle').forEach(h => {
    h.addEventListener('dragstart', onHandleDragStart);
    h.addEventListener('dragend',   onHandleDragEnd);
  });
  main.querySelectorAll('.cards').forEach(el => {
    el.addEventListener('dragover', onCardsAreaDragOver);
    el.addEventListener('drop',     onCardsAreaDrop);
  });

  /* Drag de seção */
  main.querySelectorAll('.section-drag-handle').forEach(h => {
    h.addEventListener('dragstart', onSecHandleDragStart);
    h.addEventListener('dragend',   onSecHandleDragEnd);
  });
  main.addEventListener('dragover', onMainDragOver);
  main.addEventListener('drop',     onMainDrop);
}

/* ─── Init ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  editBtn.addEventListener('click', toggleEditMode);

  document.getElementById('modal-save').addEventListener('click', handleAddSave);
  document.getElementById('modal-cancel').addEventListener('click', closeAddModal);
  addOverlay.addEventListener('click', e => { if (e.target === addOverlay) closeAddModal(); });

  document.getElementById('confirm-ok').addEventListener('click', handleConfirmDelete);
  document.getElementById('confirm-cancel').addEventListener('click', closeConfirmModal);
  confirmOverlay.addEventListener('click', e => { if (e.target === confirmOverlay) closeConfirmModal(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAddModal(); closeConfirmModal(); }
    if (e.key === 'Enter' && addOverlay.classList.contains('open'))     handleAddSave();
    if (e.key === 'Enter' && confirmOverlay.classList.contains('open')) handleConfirmDelete();
  });

  await render();
});
