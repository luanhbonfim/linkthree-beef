/* =====================================================================
   main.js — Portal TI · Better Group
   Persistência: API /api/data (data.json no servidor)
   ===================================================================== */

/* ─── SVG Icons ───────────────────────────────────────────────── */
const SVG = {
  /* UI */
  grip:      `<svg viewBox="0 0 16 24" fill="currentColor" width="10" height="16"><circle cx="5" cy="5" r="1.6"/><circle cx="11" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="11" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="11" cy="19" r="1.6"/></svg>`,
  trash:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>`,
  pencil:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  chevron:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><polyline points="9 18 15 12 9 6"/></svg>`,
  plus:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="13" height="13"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  pencilSm:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  check:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>`,
  sun:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
  moon:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`,
  /* Conteúdo — usados nos cards e no picker */
  clock:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  bars:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  monitor:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  camera:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  database:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  search:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  link:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>`,
  globe:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`,
  settings:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>`,
  users:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`,
  fileText:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  shield:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  server:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  wifi:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M10.54 16.1a6 6 0 012.92 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  phone:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 13.84 19.79 19.79 0 01.01 5.24 2 2 0 012 3.06h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 10.9a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>`,
  mail:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  calendar:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  truck:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  package:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
  tool:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
  pieChart:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></svg>`,
  dollar:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`,
  clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>`,
  lock:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`,
  cpu:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  zap:       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  layers:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  headphones:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0118 0v6"/><path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3z"/></svg>`,
  printer:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
};

/* ─── Lista de ícones para o picker ──────────────────────────── */
const ICONS_LIST = [
  { key: 'clock',      label: 'Relógio'    },
  { key: 'bars',       label: 'Gráfico'    },
  { key: 'monitor',    label: 'Monitor'    },
  { key: 'camera',     label: 'Câmera'     },
  { key: 'database',   label: 'Banco'      },
  { key: 'search',     label: 'Busca'      },
  { key: 'link',       label: 'Link'       },
  { key: 'globe',      label: 'Internet'   },
  { key: 'settings',   label: 'Config'     },
  { key: 'users',      label: 'Pessoas'    },
  { key: 'fileText',   label: 'Documento'  },
  { key: 'shield',     label: 'Segurança'  },
  { key: 'server',     label: 'Servidor'   },
  { key: 'wifi',       label: 'Wi-Fi'      },
  { key: 'phone',      label: 'Telefone'   },
  { key: 'mail',       label: 'E-mail'     },
  { key: 'calendar',   label: 'Calendário' },
  { key: 'truck',      label: 'Transporte' },
  { key: 'package',    label: 'Estoque'    },
  { key: 'tool',       label: 'Manutenção' },
  { key: 'pieChart',   label: 'Pizza'      },
  { key: 'dollar',     label: 'Financeiro' },
  { key: 'clipboard',  label: 'Relatório'  },
  { key: 'lock',       label: 'Acesso'     },
  { key: 'cpu',        label: 'Automação'  },
  { key: 'zap',        label: 'Energia'    },
  { key: 'layers',     label: 'Camadas'    },
  { key: 'headphones', label: 'Suporte'    },
  { key: 'printer',    label: 'Impressão'  },
];

/* ID legado → chave de ícone (migração de data.json antigo) */
const ID_TO_ICON = {
  'horas-extras':    'clock',
  'dashboard-abate': 'bars',
  'itsm':            'monitor',
  'cameras-ifm':     'camera',
  'peso-container':  'database',
  'sintegra':        'search',
};

function iconSVG(key) { return SVG[key] || SVG.link; }

/* ─── Dados padrão ───────────────────────────────────────────── */
const DEFAULT_DATA = {
  sections: [
    {
      id: 'rh-operacoes', label: 'RH & Operações',
      links: [
        { id: 'horas-extras',    icon: 'clock',    title: 'Sistema de Horas Extras', desc: 'Lançamento e aprovação de HE · RH',   url: '#', status: 'online' },
        { id: 'dashboard-abate', icon: 'bars',     title: 'Dashboard de Abate',      desc: 'Painel em tempo real · Produção',      url: '#', status: 'online' },
      ]
    },
    {
      id: 'infra-ti', label: 'Infraestrutura & TI',
      links: [
        { id: 'itsm',           icon: 'monitor',  title: 'ITSM',            desc: 'Contratos, faturas e ativos de TI',      url: '#', status: 'online' },
        { id: 'cameras-ifm',    icon: 'camera',   title: 'Câmeras ifm O2I', desc: 'Taxa de leitura em tempo real · Sorter', url: '#', status: 'online' },
        { id: 'peso-container', icon: 'database', title: 'PESO Container',  desc: 'Controle de trigger Oracle · BETTER',    url: '#', status: 'online' },
      ]
    },
    {
      id: 'fiscal', label: 'Fiscal & Compliance',
      links: [
        { id: 'sintegra', icon: 'search', title: 'Consulta SINTEGRA', desc: 'Verificação de IE por CNPJ', url: '#', status: 'amber' },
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
    if (d && Array.isArray(d.sections)) {
      /* Migração: garantir campo icon em todos os links */
      d.sections.forEach(sec => {
        sec.links.forEach(link => {
          if (!link.icon) link.icon = ID_TO_ICON[link.id] || 'link';
        });
      });
      return d;
    }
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
  return `
    <a class="card" href="${esc(link.url || '#')}"
       data-id="${esc(link.id)}"
       data-title="${esc(link.title)}"
       data-desc="${esc(link.desc)}"
       data-url="${esc(link.url || '#')}"
       data-status="${esc(link.status)}"
       data-icon="${esc(link.icon || 'link')}"
       draggable="false"
       target="_blank" rel="noopener">
      <div class="drag-handle" draggable="true" title="Arrastar para mover">${SVG.grip}</div>
      <div class="card-icon">${iconSVG(link.icon)}</div>
      <div class="card-body">
        <div class="card-title">${esc(link.title)}</div>
        <div class="card-desc">${esc(link.desc)}</div>
      </div>
      <div class="card-right">
        <span class="${dotClass(link.status)}"></span>
        <span class="view-arrow">${SVG.chevron}</span>
        <button class="btn-edit-card"   data-id="${esc(link.id)}" title="Editar"  type="button">${SVG.pencilSm}</button>
        <button class="btn-delete-card" data-id="${esc(link.id)}" title="Excluir" type="button">${SVG.trash}</button>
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

/* ─── Tema claro / escuro ─────────────────────────────────────── */
function isDark() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr) return attr === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function updateThemeBtn() {
  const btn = document.getElementById('btn-theme-toggle');
  if (!btn) return;
  if (isDark()) {
    btn.title     = 'Mudar para modo claro';
    btn.innerHTML = SVG.sun;
  } else {
    btn.title     = 'Mudar para modo escuro';
    btn.innerHTML = SVG.moon;
  }
}

function initTheme() {
  const stored = localStorage.getItem('portal-theme');
  if (stored === 'light' || stored === 'dark') {
    document.documentElement.setAttribute('data-theme', stored);
  }
  updateThemeBtn();
}

function toggleTheme() {
  const newTheme = isDark() ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('portal-theme', newTheme);
  updateThemeBtn();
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

/* ─── Modal: seletor de ícone ────────────────────────────────── */
let _selectedIcon = 'link';

function buildIconPicker(currentKey) {
  _selectedIcon = currentKey || 'link';
  const grid = document.getElementById('icon-picker-grid');
  if (!grid) return;
  grid.innerHTML = ICONS_LIST.map(ic => `
    <button class="icon-option${ic.key === _selectedIcon ? ' selected' : ''}"
            data-icon-key="${ic.key}"
            title="${ic.label}"
            type="button">${SVG[ic.key] || SVG.link}</button>`).join('');

  grid.querySelectorAll('.icon-option').forEach(btn => {
    btn.addEventListener('click', () => {
      _selectedIcon = btn.dataset.iconKey;
      grid.querySelectorAll('.icon-option').forEach(b => b.classList.toggle('selected', b === btn));
    });
  });
}

/* ─── Modal: Adicionar / Editar ──────────────────────────────── */
const addOverlay = document.getElementById('modal-overlay');
let _addMode = null, _addSectionId = null, _editId = null;

function openAddModal(mode, sectionId = null, editId = null) {
  _addMode      = mode;
  _addSectionId = sectionId;
  _editId       = editId;

  const isLink = mode === 'link' || mode === 'edit-link';
  const isEdit = mode === 'edit-link' || mode === 'edit-section';

  document.getElementById('modal-title').textContent =
    mode === 'link'         ? 'Novo link'      :
    mode === 'section'      ? 'Nova seção'     :
    mode === 'edit-link'    ? 'Editar link'    : 'Renomear seção';

  document.getElementById('modal-save').textContent = isEdit ? 'Salvar' : 'Adicionar';
  document.getElementById('modal-fields-link').style.display    = isLink ? '' : 'none';
  document.getElementById('modal-fields-section').style.display = isLink ? 'none' : '';

  if (mode === 'edit-link') {
    const card = main.querySelector(`.card[data-id="${editId}"]`);
    document.getElementById('input-title').value  = card?.dataset.title  ?? '';
    document.getElementById('input-desc').value   = card?.dataset.desc   ?? '';
    document.getElementById('input-url').value    = card?.dataset.url    ?? '';
    document.getElementById('input-status').value = card?.dataset.status ?? 'online';
    buildIconPicker(card?.dataset.icon || 'link');
  } else if (mode === 'edit-section') {
    const lbl = main.querySelector(`.section[data-section-id="${editId}"] .section-label`);
    document.getElementById('input-section-label').value = lbl?.textContent ?? '';
  } else if (mode === 'link') {
    document.getElementById('input-title').value  = '';
    document.getElementById('input-desc').value   = '';
    document.getElementById('input-url').value    = '';
    document.getElementById('input-status').value = 'online';
    buildIconPicker('link');
  } else {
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
      icon:   _selectedIcon || 'link',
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
        link.icon   = _selectedIcon || link.icon || 'link';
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
let dragId = null, dragSectionId = null;
let dragSecId = null;

function clearDropStyles() {
  document.querySelectorAll('.drop-before,.drop-after,.drop-empty,.sec-drop-before,.sec-drop-after')
    .forEach(el => el.classList.remove('drop-before','drop-after','drop-empty','sec-drop-before','sec-drop-after'));
}

/* Drag de seção */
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

  const capturedId  = dragSecId;
  dragSecId         = null;
  const targetSec   = e.target.closest('.section');
  const targetId    = targetSec?.dataset.sectionId;
  let insertAfter   = false;
  if (targetSec) {
    const rect  = targetSec.getBoundingClientRect();
    insertAfter = e.clientY > rect.top + rect.height / 2;
  }

  const data = await loadData();
  const idx  = data.sections.findIndex(s => s.id === capturedId);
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

/* Drag de card */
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
  const targetCardId    = targetCard?.dataset.id;
  const targetSectionId =
    targetCard?.closest('.section')?.dataset.sectionId ??
    targetCards?.dataset.sectionId;
  let insertAfter = false;
  if (targetCard) {
    const rect  = targetCard.getBoundingClientRect();
    insertAfter = e.clientY > rect.top + rect.height / 2;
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

  main.querySelectorAll('.btn-edit-card').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      openAddModal('edit-link', null, btn.dataset.id);
    });
  });

  main.querySelectorAll('.btn-edit-section').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openAddModal('edit-section', null, btn.dataset.sectionId);
    });
  });

  main.querySelectorAll('.btn-delete-card').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      openConfirmModal('link', { linkId: btn.dataset.id });
    });
  });

  main.querySelectorAll('.btn-delete-section').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openConfirmModal('section', { sectionId: btn.dataset.sectionId });
    });
  });

  main.querySelectorAll('.drag-handle').forEach(h => {
    h.addEventListener('dragstart', onHandleDragStart);
    h.addEventListener('dragend',   onHandleDragEnd);
  });
  main.querySelectorAll('.cards').forEach(el => {
    el.addEventListener('dragover', onCardsAreaDragOver);
    el.addEventListener('drop',     onCardsAreaDrop);
  });

  main.querySelectorAll('.section-drag-handle').forEach(h => {
    h.addEventListener('dragstart', onSecHandleDragStart);
    h.addEventListener('dragend',   onSecHandleDragEnd);
  });
  main.addEventListener('dragover', onMainDragOver);
  main.addEventListener('drop',     onMainDrop);
}

/* ─── Init ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();

  editBtn.addEventListener('click', toggleEditMode);
  document.getElementById('btn-theme-toggle').addEventListener('click', toggleTheme);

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
