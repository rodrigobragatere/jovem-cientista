/**
 * Programa Futuro Cientista — painel de resultados (PFC)
 * Dados: js/pfc-data.js (extraídos de userlist.pdf)
 */
(function () {
  'use strict';

  const data = window.PFC_DATA;
  if (!data) return;

  const fmt = (n) => new Intl.NumberFormat('pt-BR').format(n);

  /* —— Indicadores no topo —— */
  function renderStats() {
    const el = document.getElementById('pfcStatsRow');
    if (!el) return;
    const s = data.stats;
    const items = [
      { icon: 'bi-geo-alt', cls: 'bg-primary-subtle text-primary', label: 'Municípios parceiros', value: `${s.municipalitiesTotal} (${s.municipalitiesActive} ativos)` },
      { icon: 'bi-people', cls: 'bg-success-subtle text-success', label: 'Estudantes atendidos', value: s.students },
      { icon: 'bi-calendar-range', cls: 'bg-warning-subtle text-warning', label: 'Anos de formação', value: `${s.yearsFormation} anos` },
      { icon: 'bi-cash-stack', cls: 'bg-info-subtle text-info', label: 'Verbas arrecadadas', value: `R$ ${s.fundingBRL}` }
    ];
    el.innerHTML = items
      .map(
        (it) => `
      <div class="col-md-6 col-xl-3">
        <div class="card border-0 shadow-sm stat-card h-100">
          <div class="card-body py-3">
            <div class="d-flex align-items-center gap-3">
              <span class="stat-icon ${it.cls}"><i class="bi ${it.icon}"></i></span>
              <div>
                <p class="text-muted small mb-0">${it.label}</p>
                <p class="fs-5 fw-semibold mb-0">${it.value}</p>
              </div>
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  /* —— Certificações —— */
  function renderCertifications() {
    const el = document.getElementById('pfcCertList');
    if (!el) return;
    const certs = [
      { icon: 'bi-shield-check', text: 'Marca registrada INPI nº 901775398 (PFC®)' },
      { icon: 'bi-award', text: 'Tecnologia Social certificada — Fundação Banco do Brasil (2015 e 2017)' },
      { icon: 'bi-globe2', text: 'The World\'s Children\'s Prize (2023) — direitos da criança e do adolescente' },
      { icon: 'bi-building', text: data.meta.institution }
    ];
    el.innerHTML = certs
      .map(
        (c) => `
      <li class="list-group-item d-flex gap-3 align-items-start">
        <i class="bi ${c.icon} text-primary fs-5 flex-shrink-0"></i>
        <span class="small">${c.text}</span>
      </li>`
      )
      .join('');
  }

  /* —— Ações estratégicas —— */
  function renderActions() {
    const el = document.getElementById('pfcActionsRow');
    if (!el || !data.actions) return;
    el.innerHTML = data.actions
      .map(
        (a) => `
      <div class="col-md-6 col-xl-3">
        <article class="card border-0 shadow-sm pfc-action-card h-100">
          <div class="card-body py-3">
            <span class="pfc-action-icon mb-2"><i class="bi ${a.icon}"></i></span>
            <h3 class="h6 fw-semibold mb-2">${a.title}</h3>
            <p class="small text-muted mb-0">${a.desc}</p>
          </div>
        </article>
      </div>`
      )
      .join('');
  }

  /* —— Municípios (filtro) —— */
  let activeCity = '';

  function renderMunicipalityChips() {
    const wrap = document.getElementById('pfcCityFilters');
    if (!wrap) return;
    const cities = [...new Set(data.locations.map((l) => l.city).filter(Boolean))].sort((a, b) =>
      a.localeCompare(b, 'pt-BR')
    );
    const chips = [
      `<button type="button" class="btn btn-sm rounded-pill pfc-municipality-chip is-active" data-city="">Todos</button>`,
      ...cities.map(
        (c) =>
          `<button type="button" class="btn btn-sm rounded-pill pfc-municipality-chip" data-city="${escapeAttr(c)}">${c}</button>`
      )
    ];
    wrap.innerHTML = chips.join('');
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-city]');
      if (!btn) return;
      activeCity = btn.getAttribute('data-city') || '';
      wrap.querySelectorAll('.pfc-municipality-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
      filterLocations();
    });
  }

  function escapeAttr(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;');
  }

  function escapeHtml(s) {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  /* —— Tabela de unidades —— */
  function getFilteredLocations() {
    const q = (document.getElementById('pfcSearch')?.value || '').trim().toLowerCase();
    return data.locations.filter((loc) => {
      if (activeCity && loc.city !== activeCity) return false;
      if (!q) return true;
      const blob = `${loc.cep} ${loc.address} ${loc.unit} ${loc.city}`.toLowerCase();
      return blob.includes(q);
    });
  }

  function filterLocations() {
    const tbody = document.getElementById('pfcLocationsBody');
    const countEl = document.getElementById('pfcLocationCount');
    if (!tbody) return;
    const rows = getFilteredLocations();
    if (countEl) {
      countEl.textContent = `${fmt(rows.length)} unidade${rows.length !== 1 ? 's' : ''} exibida${rows.length !== 1 ? 's' : ''}`;
    }
    if (!rows.length) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="text-center text-muted py-4">Nenhuma unidade encontrada para os filtros atuais.</td></tr>';
      return;
    }
    tbody.innerHTML = rows
      .map(
        (loc, i) => `
      <tr>
        <td class="text-muted">${i + 1}</td>
        <td><code class="small">${escapeHtml(loc.cep)}</code></td>
        <td>${escapeHtml(loc.address || '—')}</td>
        <td><strong>${escapeHtml(loc.unit)}</strong></td>
        <td class="city-cell">${escapeHtml(loc.city)}</td>
      </tr>`
      )
      .join('');
  }

  function initSearch() {
    const input = document.getElementById('pfcSearch');
    if (!input) return;
    let t;
    input.addEventListener('input', () => {
      clearTimeout(t);
      t = setTimeout(filterLocations, 180);
    });
  }

  const PUB_SHORT_LABELS = {
    'Livros (clubes de ciências)': 'Livros',
    'Reportagens em revistas científicas': 'Revistas',
    'Reportagens em jornais regionais': 'Jornais',
    'Entrevistas em telejornais': 'TV / rádio',
    'Prêmios': 'Prêmios',
    'Moções de aplausos': 'Moções',
    'Certificados de competência': 'Certificados'
  };

  const chartFont = { family: "'Open Sans', Arial, sans-serif" };

  const valueOnBarsPlugin = {
    id: 'pfcValueOnBars',
    afterDatasetsDraw(chart) {
      const { ctx, chartArea } = chart;
      if (!chartArea) return;
      const isHorizontal = chart.options.indexAxis === 'y';
      chart.data.datasets.forEach((dataset, dsIndex) => {
        const meta = chart.getDatasetMeta(dsIndex);
        if (!meta.visible) return;
        meta.data.forEach((element, index) => {
          const value = dataset.data[index];
          ctx.save();
          ctx.fillStyle = '#164d33';
          ctx.font = '600 12px Open Sans, Arial, sans-serif';
          if (isHorizontal) {
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            const x = Math.min(element.x + 8, chartArea.right - 28);
            ctx.fillText(fmt(value), x, element.y);
          } else {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.fillText(fmt(value), element.x, element.y - 6);
          }
          ctx.restore();
        });
      });
    }
  };

  const donutCenterPlugin = {
    id: 'pfcDonutCenter',
    beforeDraw(chart) {
      const { ctx, chartArea } = chart;
      if (chart.config.type !== 'doughnut' || !chartArea) return;
      const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
      const active = chart.data.datasets[0].data[0];
      const cx = (chartArea.left + chartArea.right) / 2;
      const cy = (chartArea.top + chartArea.bottom) / 2;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#006b3f';
      ctx.font = '700 1.75rem Open Sans, Arial, sans-serif';
      ctx.fillText(String(active), cx, cy - 10);
      ctx.fillStyle = '#5a6b62';
      ctx.font = '500 0.72rem Open Sans, Arial, sans-serif';
      ctx.fillText(`ativas de ${total}`, cx, cy + 14);
      ctx.restore();
    }
  };

  function renderPublicationKpis() {
    const el = document.getElementById('pfcPublicationKpis');
    if (!el || !data.publications) return;
    el.innerHTML = data.publications
      .map((p) => {
        const short = PUB_SHORT_LABELS[p.label] || p.label;
        return `
        <div class="col-6 col-sm-4 col-md-3 col-xl">
          <div class="pfc-kpi-chip">
            <span class="pfc-kpi-chip__value">${fmt(p.value)}</span>
            <span class="pfc-kpi-chip__label">${escapeHtml(short)}</span>
          </div>
        </div>`;
      })
      .join('');
    el.removeAttribute('aria-hidden');
  }

  function renderMunicipalitySummary(activeCount, total) {
    const el = document.getElementById('pfcMunicipalitySummary');
    if (!el) return;
    const ended = total - activeCount;
    el.innerHTML = `
      <p class="mb-1"><strong>${activeCount}</strong> parcerias ativas · <strong>${ended}</strong> encerradas</p>
      <p class="text-muted mb-0">${total} municípios no histórico do programa</p>`;
  }

  /* —— Chart.js —— */
  function initCharts() {
    if (typeof Chart === 'undefined') return;

    Chart.register(valueOnBarsPlugin, donutCenterPlugin);

    const green = '#006b3f';
    const greenMid = '#2d5a27';
    const palette = ['#006b3f', '#2d5a27', '#1a8f5c', '#1d7aed', '#c9a227', '#5c6bc0', '#00897b'];

    const pubCanvas = document.getElementById('chartPublications');

    if (pubCanvas && data.publications) {
      const labels = data.publications.map((p) => PUB_SHORT_LABELS[p.label] || p.label);
      const fullLabels = data.publications.map((p) => p.label);
      const values = data.publications.map((p) => p.value);
      const maxVal = Math.max(...values, 1);

      new Chart(pubCanvas, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Quantidade',
              data: values,
              backgroundColor: palette,
              borderRadius: { topLeft: 8, topRight: 8 },
              borderSkipped: false,
              maxBarThickness: 72
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: { top: 28, right: 12, left: 8, bottom: 8 } },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(22, 77, 51, 0.95)',
              titleFont: { ...chartFont, size: 12 },
              bodyFont: { ...chartFont, size: 13 },
              padding: 12,
              callbacks: {
                title: (items) => fullLabels[items[0].dataIndex] || items[0].label,
                label: (ctx) => `Quantidade: ${fmt(ctx.raw)}`
              }
            }
          },
          scales: {
            x: {
              ticks: {
                font: { ...chartFont, size: 11 },
                maxRotation: 40,
                minRotation: 0,
                autoSkip: false
              },
              grid: { display: false }
            },
            y: {
              beginAtZero: true,
              suggestedMax: maxVal + Math.ceil(maxVal * 0.2),
              ticks: { stepSize: 1, font: { ...chartFont, size: 11 } },
              grid: { color: 'rgba(0, 107, 63, 0.08)', drawBorder: false }
            }
          }
        }
      });
    }

    const munCanvas = document.getElementById('chartMunicipalities');
    if (munCanvas && data.municipalities) {
      const activeList = data.municipalities.filter((m) => m.period.includes('atual'));
      const active = activeList.length;
      const ended = data.municipalities.length - active;
      renderMunicipalitySummary(active, data.municipalities.length);

      new Chart(munCanvas, {
        type: 'doughnut',
        data: {
          labels: ['Parcerias ativas', 'Parcerias encerradas'],
          datasets: [
            {
              data: [active, ended],
              backgroundColor: [green, 'rgba(45, 90, 39, 0.2)'],
              hoverBackgroundColor: [greenMid, 'rgba(45, 90, 39, 0.32)'],
              borderWidth: 3,
              borderColor: '#fff',
              spacing: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          layout: { padding: 8 },
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                font: { ...chartFont, size: 12 },
                padding: 16,
                usePointStyle: true,
                pointStyle: 'circle'
              }
            },
            tooltip: {
              backgroundColor: 'rgba(22, 77, 51, 0.95)',
              titleFont: { ...chartFont, size: 12 },
              bodyFont: { ...chartFont, size: 13 },
              callbacks: {
                label: (ctx) => {
                  const pct = ((ctx.raw / data.municipalities.length) * 100).toFixed(0);
                  return ` ${ctx.label}: ${fmt(ctx.raw)} (${pct}%)`;
                }
              }
            }
          }
        }
      });
    }
  }

  /* —— Lista de municípios com período —— */
  function renderMunicipalityList() {
    const el = document.getElementById('pfcMunicipalityList');
    if (!el) return;
    const sorted = [...data.municipalities].sort((a, b) => {
      const aActive = a.period.includes('atual') ? 0 : 1;
      const bActive = b.period.includes('atual') ? 0 : 1;
      if (aActive !== bActive) return aActive - bActive;
      return a.name.localeCompare(b.name, 'pt-BR');
    });
    el.innerHTML = sorted
      .map((m) => {
        const isActive = m.period.includes('atual');
        const badgeClass = isActive ? 'text-bg-success' : 'text-bg-light border';
        return `
      <div class="pfc-municipality-item${isActive ? ' is-active' : ''}">
        <span class="pfc-municipality-item__name">${escapeHtml(m.name)}</span>
        <span class="badge ${badgeClass}">${escapeHtml(m.period)}</span>
      </div>`;
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderStats();
    renderCertifications();
    renderActions();
    renderMunicipalityChips();
    renderPublicationKpis();
    renderMunicipalityList();
    filterLocations();
    initSearch();
    initCharts();
  });
})();
