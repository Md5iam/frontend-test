const DISPATCH_PRESETS = [
  {
    label: "Assign Nearest Rider",
    prompt: "AWB #PP-48291 · Downtown Express → Sector 7 Hub (2.4 kg)",
    output:
      "Assigned to Rider #14 (A. Rahman · 0.6 km away). ETA updated to 18 mins with live GPS tracking link.",
  },
  {
    label: "Optimize Multi-Stop Route",
    prompt: "Batch #RT-109 · 24 parcels across 3 metro delivery zones",
    output:
      "Re-sequenced 24 stops via traffic-aware solver. Total route distance reduced by 19.4 km (-28 mins).",
  },
  {
    label: "Verify Proof of Delivery",
    prompt: "AWB #PP-48104 · Recipient signature + geo-tag verification",
    output:
      "POD verified at 23.8103° N, 90.4125° E. Webhook dispatched & customer SMS confirmation sent.",
  },
];

const presetButtons = document.querySelectorAll(".preset-btn");
const promptText = document.getElementById("prompt-text");
const outputContent = document.getElementById("output-content");
const runBtn = document.getElementById("run-dispatch-btn");
const runBtnLabel = document.getElementById("run-btn-label");
const runIcon = document.getElementById("run-icon");
const secondaryCta = document.getElementById("secondary-cta");
const badgeBtn = document.getElementById("badge-btn");

let selectedIndex = 0;
let isRunning = false;

function renderSuccessOutput(text) {
  outputContent.className = "output-success";
  outputContent.innerHTML = `
    <svg class="icon-md icon-emerald shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
    <span id="output-text">${text}</span>
  `;
}

function selectPreset(idx) {
  selectedIndex = idx;
  presetButtons.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  promptText.textContent = DISPATCH_PRESETS[idx].prompt;
  if (!isRunning) {
    renderSuccessOutput(DISPATCH_PRESETS[idx].output);
  }
}

function runDispatch() {
  if (isRunning) return;
  isRunning = true;
  runBtn.disabled = true;
  runBtnLabel.textContent = "Dispatching...";
  runIcon.classList.add("spin");

  outputContent.className = "output-running";
  outputContent.textContent = "Executing courier dispatch pipeline...";

  setTimeout(() => {
    isRunning = false;
    runBtn.disabled = false;
    runBtnLabel.textContent = "Run Dispatch";
    runIcon.classList.remove("spin");
    renderSuccessOutput(DISPATCH_PRESETS[selectedIndex].output);
  }, 700);
}

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.index);
    selectPreset(idx);
  });
});

runBtn.addEventListener("click", runDispatch);

secondaryCta.addEventListener("click", () => {
  document.getElementById("dispatch-preview")?.scrollIntoView({ behavior: "smooth" });
  runDispatch();
});

badgeBtn.addEventListener("click", () => {
  document.getElementById("dispatch-preview")?.scrollIntoView({ behavior: "smooth" });
});

// =========================================================
// shadcn/ui Line Chart - Interactive (Adapted for Parcels)
// =========================================================
const CHART_DATA = [
  { date: "2024-04-01", express: 222, sameday: 150 },
  { date: "2024-04-02", express: 97, sameday: 180 },
  { date: "2024-04-03", express: 167, sameday: 120 },
  { date: "2024-04-04", express: 242, sameday: 260 },
  { date: "2024-04-05", express: 373, sameday: 290 },
  { date: "2024-04-06", express: 301, sameday: 340 },
  { date: "2024-04-07", express: 245, sameday: 180 },
  { date: "2024-04-08", express: 409, sameday: 320 },
  { date: "2024-04-09", express: 59, sameday: 110 },
  { date: "2024-04-10", express: 261, sameday: 190 },
  { date: "2024-04-11", express: 327, sameday: 350 },
  { date: "2024-04-12", express: 292, sameday: 210 },
  { date: "2024-04-13", express: 342, sameday: 380 },
  { date: "2024-04-14", express: 137, sameday: 220 },
  { date: "2024-04-15", express: 120, sameday: 170 },
  { date: "2024-04-16", express: 138, sameday: 190 },
  { date: "2024-04-17", express: 446, sameday: 360 },
  { date: "2024-04-18", express: 364, sameday: 410 },
  { date: "2024-04-19", express: 243, sameday: 180 },
  { date: "2024-04-20", express: 89, sameday: 150 },
  { date: "2024-04-21", express: 137, sameday: 200 },
  { date: "2024-04-22", express: 224, sameday: 170 },
  { date: "2024-04-23", express: 138, sameday: 230 },
  { date: "2024-04-24", express: 387, sameday: 290 },
  { date: "2024-04-25", express: 215, sameday: 250 },
  { date: "2024-04-26", express: 75, sameday: 130 },
  { date: "2024-04-27", express: 383, sameday: 420 },
  { date: "2024-04-28", express: 122, sameday: 180 },
  { date: "2024-04-29", express: 315, sameday: 240 },
  { date: "2024-04-30", express: 454, sameday: 380 },
  { date: "2024-05-01", express: 165, sameday: 220 },
  { date: "2024-05-02", express: 293, sameday: 310 },
  { date: "2024-05-03", express: 247, sameday: 190 },
  { date: "2024-05-04", express: 385, sameday: 420 },
  { date: "2024-05-05", express: 481, sameday: 390 },
  { date: "2024-05-06", express: 498, sameday: 520 },
  { date: "2024-05-07", express: 388, sameday: 300 },
  { date: "2024-05-08", express: 149, sameday: 210 },
  { date: "2024-05-09", express: 227, sameday: 180 },
  { date: "2024-05-10", express: 293, sameday: 330 },
  { date: "2024-05-11", express: 335, sameday: 270 },
  { date: "2024-05-12", express: 197, sameday: 240 },
  { date: "2024-05-13", express: 197, sameday: 160 },
  { date: "2024-05-14", express: 448, sameday: 490 },
  { date: "2024-05-15", express: 473, sameday: 380 },
  { date: "2024-05-16", express: 338, sameday: 400 },
  { date: "2024-05-17", express: 499, sameday: 420 },
  { date: "2024-05-18", express: 315, sameday: 350 },
  { date: "2024-05-19", express: 235, sameday: 180 },
  { date: "2024-05-20", express: 177, sameday: 230 },
  { date: "2024-05-21", express: 82, sameday: 140 },
  { date: "2024-05-22", express: 81, sameday: 120 },
  { date: "2024-05-23", express: 252, sameday: 290 },
  { date: "2024-05-24", express: 294, sameday: 220 },
  { date: "2024-05-25", express: 201, sameday: 250 },
  { date: "2024-05-26", express: 213, sameday: 170 },
  { date: "2024-05-27", express: 420, sameday: 460 },
  { date: "2024-05-28", express: 233, sameday: 190 },
  { date: "2024-05-29", express: 78, sameday: 130 },
  { date: "2024-05-30", express: 340, sameday: 280 },
  { date: "2024-05-31", express: 178, sameday: 230 },
  { date: "2024-06-01", express: 178, sameday: 200 },
  { date: "2024-06-02", express: 470, sameday: 410 },
  { date: "2024-06-03", express: 103, sameday: 160 },
  { date: "2024-06-04", express: 439, sameday: 380 },
  { date: "2024-06-05", express: 88, sameday: 140 },
  { date: "2024-06-06", express: 294, sameday: 250 },
  { date: "2024-06-07", express: 323, sameday: 370 },
  { date: "2024-06-08", express: 385, sameday: 320 },
  { date: "2024-06-09", express: 438, sameday: 480 },
  { date: "2024-06-10", express: 155, sameday: 200 },
  { date: "2024-06-11", express: 92, sameday: 150 },
  { date: "2024-06-12", express: 492, sameday: 420 },
  { date: "2024-06-13", express: 81, sameday: 130 },
  { date: "2024-06-14", express: 426, sameday: 380 },
  { date: "2024-06-15", express: 307, sameday: 350 },
  { date: "2024-06-16", express: 371, sameday: 310 },
  { date: "2024-06-17", express: 475, sameday: 520 },
  { date: "2024-06-18", express: 107, sameday: 170 },
  { date: "2024-06-19", express: 341, sameday: 290 },
  { date: "2024-06-20", express: 408, sameday: 450 },
  { date: "2024-06-21", express: 169, sameday: 210 },
  { date: "2024-06-22", express: 317, sameday: 270 },
  { date: "2024-06-23", express: 480, sameday: 530 },
  { date: "2024-06-24", express: 132, sameday: 180 },
  { date: "2024-06-25", express: 141, sameday: 190 },
  { date: "2024-06-26", express: 434, sameday: 380 },
  { date: "2024-06-27", express: 448, sameday: 490 },
  { date: "2024-06-28", express: 149, sameday: 200 },
  { date: "2024-06-29", express: 103, sameday: 160 },
  { date: "2024-06-30", express: 446, sameday: 400 },
];

const SERIES_META = {
  express: { label: "Express Parcels", color: "#3b82f6" },
  sameday: { label: "Same-Day Drops", color: "#10b981" },
};

const chartSvg = document.getElementById("line-chart-svg");
const chartContainer = document.getElementById("chart-container");
const chartTabs = document.querySelectorAll(".chart-tab");
const tooltipEl = document.getElementById("chart-tooltip");
const tooltipDate = document.getElementById("tooltip-date");
const tooltipSwatch = document.getElementById("tooltip-swatch");
const tooltipLabel = document.getElementById("tooltip-label");
const tooltipValue = document.getElementById("tooltip-value");

let activeSeries = "express";

// Compute exact totals
document.getElementById("total-express").textContent = CHART_DATA.reduce((a, c) => a + c.express, 0).toLocaleString();
document.getElementById("total-sameday").textContent = CHART_DATA.reduce((a, c) => a + c.sameday, 0).toLocaleString();

function buildSmoothPath(points) {
  if (points.length === 0) return "";
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx.toFixed(2)} ${p0.y.toFixed(2)}, ${cx.toFixed(2)} ${p1.y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }
  return d;
}

function renderLineChart() {
  const W = 840;
  const H = 250;
  const pad = { top: 16, right: 16, bottom: 32, left: 16 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxVal = Math.max(...CHART_DATA.map((d) => d[activeSeries])) * 1.08;
  const points = CHART_DATA.map((d, i) => ({
    x: pad.left + (i / (CHART_DATA.length - 1)) * plotW,
    y: pad.top + plotH - (d[activeSeries] / maxVal) * plotH,
    data: d,
  }));

  const meta = SERIES_META[activeSeries];
  const gridRows = 4;
  let gridHtml = "";
  for (let r = 0; r <= gridRows; r++) {
    const y = pad.top + (r / gridRows) * plotH;
    gridHtml += `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />`;
  }

  // X-Axis ticks every ~14 days
  const tickIndices = [0, 14, 30, 44, 61, 75, 90];
  let xLabelsHtml = "";
  for (const idx of tickIndices) {
    const pt = points[idx];
    if (!pt) continue;
    const label = new Date(pt.data.date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const anchor = idx === 0 ? "start" : idx === 90 ? "end" : "middle";
    xLabelsHtml += `<text x="${pt.x}" y="${H - 8}" text-anchor="${anchor}" fill="#a1a1aa" font-size="11" font-family="Inter, sans-serif">${label}</text>`;
  }

  const pathD = buildSmoothPath(points);

  chartSvg.innerHTML = `
    <g class="chart-grid">${gridHtml}</g>
    <path d="${pathD}" fill="none" stroke="${meta.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
    <g class="chart-x-axis">${xLabelsHtml}</g>
    <line id="hover-cursor" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="rgba(255,255,255,0.22)" stroke-width="1" stroke-dasharray="3 3" visibility="hidden" />
    <circle id="hover-dot" cx="0" cy="0" r="4.5" fill="${meta.color}" stroke="#09090b" stroke-width="2" visibility="hidden" />
  `;

  chartSvg._points = points;
}

function handleChartMove(clientX) {
  const pts = chartSvg._points;
  if (!pts || !pts.length) return;
  const rect = chartContainer.getBoundingClientRect();
  const relX = ((clientX - rect.left) / rect.width) * 840;

  let nearest = pts[0];
  let minDist = Infinity;
  for (const p of pts) {
    const dist = Math.abs(p.x - relX);
    if (dist < minDist) {
      minDist = dist;
      nearest = p;
    }
  }

  const cursorLine = document.getElementById("hover-cursor");
  const hoverDot = document.getElementById("hover-dot");
  if (cursorLine && hoverDot) {
    cursorLine.setAttribute("x1", nearest.x);
    cursorLine.setAttribute("x2", nearest.x);
    cursorLine.setAttribute("visibility", "visible");
    hoverDot.setAttribute("cx", nearest.x);
    hoverDot.setAttribute("cy", nearest.y);
    hoverDot.setAttribute("visibility", "visible");
  }

  const meta = SERIES_META[activeSeries];
  tooltipDate.textContent = new Date(nearest.data.date + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  tooltipSwatch.style.backgroundColor = meta.color;
  tooltipLabel.textContent = meta.label;
  tooltipValue.textContent = nearest.data[activeSeries].toLocaleString();

  tooltipEl.hidden = false;
  const pxX = (nearest.x / 840) * rect.width;
  const tipW = tooltipEl.offsetWidth || 170;
  const left = pxX + tipW + 16 > rect.width ? pxX - tipW - 12 : pxX + 12;
  tooltipEl.style.left = `${Math.max(8, left)}px`;
}

chartContainer.addEventListener("mousemove", (e) => handleChartMove(e.clientX));
chartContainer.addEventListener("mouseleave", () => {
  tooltipEl.hidden = true;
  document.getElementById("hover-cursor")?.setAttribute("visibility", "hidden");
  document.getElementById("hover-dot")?.setAttribute("visibility", "hidden");
});

chartTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeSeries = tab.dataset.series;
    chartTabs.forEach((t) => {
      const isActive = t.dataset.series === activeSeries;
      t.setAttribute("data-active", String(isActive));
      t.setAttribute("aria-selected", String(isActive));
    });
    renderLineChart();
  });
});

renderLineChart();
