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
