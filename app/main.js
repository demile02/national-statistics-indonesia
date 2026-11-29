'use strict';
// Indonesia in Numbers: view routing, KPI cards, canvas charts and the
// searchable province table. Everything renders from data.js, offline.

const D = window.STATS;
const VIEWS = ['overview', 'population', 'economy', 'society', 'provinces'];

function showView(name) {
  if (!VIEWS.includes(name)) name = 'overview';
  for (const v of VIEWS) {
    document.getElementById('view-' + v).hidden = v !== name;
  }
  document.querySelectorAll('#nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.view === name);
  });
  drawCharts();
  window.__shotReady = true;
}

function route() {
  const name = (location.hash || '#overview').slice(1);
  showView(name);
}
addEventListener('hashchange', route);

// ---------- KPI cards ----------
document.getElementById('kpis').innerHTML = D.kpis.map((k) =>
  '<div class="kpi"><div class="v">' + k.value + '</div><div class="l">' + k.label +
  '</div><div class="n">' + k.note + '</div></div>').join('');

// ---------- tiny canvas chart helpers ----------
function fitCanvas(cv) {
  const w = cv.clientWidth || cv.parentElement.clientWidth - 36;
  const h = Number(cv.getAttribute('height'));
  const dpr = window.devicePixelRatio || 1;
  cv.width = w * dpr; cv.height = h * dpr;
  cv.style.height = h + 'px';
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return [c, w, h];
}

function barChart(id, rows, fmt, color) {
  const cv = document.getElementById(id);
  if (!cv || cv.offsetParent === null) return;
  const [c, w, h] = fitCanvas(cv);
  const max = Math.max(...rows.map((r) => r.v)) * 1.15;
  const padL = 8, padB = 24, padT = 18, bw = (w - padL * 2) / rows.length;
  c.font = '12px sans-serif'; c.textAlign = 'center';
  rows.forEach((r, i) => {
    const bh = (h - padB - padT) * (r.v / max);
    const x = padL + i * bw + bw * 0.18, y = h - padB - bh;
    c.fillStyle = color;
    c.fillRect(x, y, bw * 0.64, bh);
    c.fillStyle = '#17222e';
    c.fillText(fmt(r.v), x + bw * 0.32, y - 5);
    c.fillStyle = '#5a6a78';
    c.fillText(String(r.year), x + bw * 0.32, h - 6);
  });
}

function lineChart(id, rows, fmt, color, zeroBase) {
  const cv = document.getElementById(id);
  if (!cv || cv.offsetParent === null) return;
  const [c, w, h] = fitCanvas(cv);
  const vals = rows.map((r) => r.v);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (zeroBase) min = Math.min(0, min);
  const span = (max - min) || 1; min -= span * 0.12; max += span * 0.12;
  const padL = 10, padR = 10, padB = 24, padT = 16;
  const X = (i) => padL + (w - padL - padR) * (i / (rows.length - 1));
  const Y = (v) => padT + (h - padB - padT) * (1 - (v - min) / (max - min));
  if (zeroBase && min < 0 && max > 0) {
    c.strokeStyle = '#c3ced4'; c.beginPath();
    c.moveTo(padL, Y(0)); c.lineTo(w - padR, Y(0)); c.stroke();
  }
  c.strokeStyle = color; c.lineWidth = 2.5; c.beginPath();
  rows.forEach((r, i) => { i ? c.lineTo(X(i), Y(r.v)) : c.moveTo(X(i), Y(r.v)); });
  c.stroke();
  c.font = '12px sans-serif'; c.textAlign = 'center';
  rows.forEach((r, i) => {
    c.fillStyle = color;
    c.beginPath(); c.arc(X(i), Y(r.v), 3.5, 0, 7); c.fill();
    c.fillStyle = '#17222e';
    c.fillText(fmt(r.v), X(i), Y(r.v) - 9);
    c.fillStyle = '#5a6a78';
    c.fillText(String(r.year), X(i), h - 6);
  });
}

function drawCharts() {
  const pop = D.populationHistory.map((r) => ({ year: r.year, v: r.pop }));
  barChart('chart-pop', pop, (v) => v.toFixed(0), '#14635d');
  barChart('chart-pop2', pop, (v) => v.toFixed(0), '#14635d');
  const win = window.__gdpWin || 'all';
  const gdp = win === 'recent' ? D.gdpGrowth.filter((r) => r.year >= 2020) : D.gdpGrowth;
  lineChart('chart-gdp', gdp, (v) => v.toFixed(1), '#b3352c', true);
  lineChart('chart-poverty', D.poverty, (v) => v.toFixed(1), '#b3352c', false);
  lineChart('chart-hdi', D.hdi, (v) => v.toFixed(0), '#14635d', false);
}

document.getElementById('win-all').addEventListener('click', () => {
  window.__gdpWin = 'all';
  document.getElementById('win-all').classList.add('active');
  document.getElementById('win-recent').classList.remove('active');
  drawCharts();
});
document.getElementById('win-recent').addEventListener('click', () => {
  window.__gdpWin = 'recent';
  document.getElementById('win-recent').classList.add('active');
  document.getElementById('win-all').classList.remove('active');
  drawCharts();
});

// ---------- provinces table ----------
const totalPop = 270.20; // 2020 census total, for shares
function renderProvinces() {
  const q = document.getElementById('prov-search').value.trim().toLowerCase();
  const sort = document.getElementById('prov-sort').value;
  let rows = D.provinces.filter((p) =>
    !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  if (sort === 'pop-desc') rows = [...rows].sort((a, b) => b.pop - a.pop);
  if (sort === 'pop-asc') rows = [...rows].sort((a, b) => a.pop - b.pop);
  if (sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  document.getElementById('prov-body').innerHTML = rows.map((p) =>
    '<tr><td>' + p.name + '</td><td>' + p.capital + '</td><td class="num">' +
    p.pop.toFixed(2) + '</td><td class="num">' + (p.pop / totalPop * 100).toFixed(1) +
    '%</td></tr>').join('');
  document.getElementById('prov-count').textContent =
    'Showing ' + rows.length + ' of ' + D.provinces.length +
    ' provinces (2020 census, Statistics Indonesia). Shares use the 270.20 M census total.';
}
document.getElementById('prov-search').addEventListener('input', renderProvinces);
document.getElementById('prov-sort').addEventListener('change', renderProvinces);
renderProvinces();

// Screenshot staging: ?view=economy opens that view directly.
const startView = new URLSearchParams(location.search).get('view');
if (startView) location.hash = '#' + startView;
route();
addEventListener('resize', drawCharts);
