const htmlEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

const numSensorsInput = document.getElementById("numSensors");
const readingsInput = document.getElementById("readingsPerHour");
const rawKbInput = document.getElementById("rawKb");
const edgeRatioInput = document.getElementById("edgeRatio");

const numSensorsVal = document.getElementById("numSensorsVal");
const readingsVal = document.getElementById("readingsPerHourVal");
const rawKbVal = document.getElementById("rawKbVal");
const edgeRatioVal = document.getElementById("edgeRatioVal");

const cloudDataOut = document.getElementById("cloudDataOut");
const edgeDataOut = document.getElementById("edgeDataOut");
const savingsPercentOut = document.getElementById("savingsPercentOut");
const energyOut = document.getElementById("energyOut");
const pythonCodeBlock = document.getElementById("pythonCodeBlock");

const resetSimBtn = document.getElementById("resetSimBtn");
const copyCodeBtn = document.getElementById("copyCodeBtn");

const ctx = document.getElementById("energyChart").getContext("2d");
const energyChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: ["Cloud (Raw Data)", "Edge (Filtered)"],
    datasets: [{
      label: "KB / ساعة",
      data: [60000, 9000],
      backgroundColor: ["#5c6f82", "#0d7c66"],
      borderRadius: 8,
      maxBarThickness: 80
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: "rgba(148,163,184,0.2)" } },
      x: { grid: { display: false } }
    }
  }
});

function updateChartTheme() {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  energyChart.data.datasets[0].backgroundColor = [isDark ? "#64748b" : "#5c6f82", isDark ? "#20b2aa" : "#0d7c66"];
  energyChart.options.scales.y.ticks.color = isDark ? "#9fb3c8" : "#486581";
  energyChart.options.scales.x.ticks.color = isDark ? "#e6eef7" : "#102a43";
  energyChart.update();
}

function applyTheme(theme) {
  htmlEl.setAttribute("data-theme", theme);
  localStorage.setItem("edge-short-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  themeText.textContent = theme === "dark" ? "الوضع النهاري" : "الوضع الليلي";
  updateChartTheme();
}

function updateSimulation() {
  const s = Number(numSensorsInput.value);
  const r = Number(readingsInput.value);
  const k = Number(rawKbInput.value);
  const p = Number(edgeRatioInput.value);
  const ratio = p / 100;

  numSensorsVal.textContent = s;
  readingsVal.textContent = r;
  rawKbVal.textContent = k;
  edgeRatioVal.textContent = `${p}%`;

  const cloudKb = s * r * k;
  const edgeKb = cloudKb * ratio;
  const savedPct = ((cloudKb - edgeKb) / cloudKb) * 100;
  const cloudJ = (cloudKb * 0.5) / 1000;
  const edgeJ = (edgeKb * 0.5) / 1000;

  cloudDataOut.textContent = cloudKb.toLocaleString("en-US");
  edgeDataOut.textContent = edgeKb.toLocaleString("en-US");
  savingsPercentOut.textContent = `${savedPct.toFixed(1)}%`;
  energyOut.textContent = `${cloudJ.toFixed(2)} / ${edgeJ.toFixed(2)} J`;

  pythonCodeBlock.textContent = `num_sensors = ${s}
readings_per_hour = ${r}
raw_kb_per_reading = ${k}

cloud_data_kb = num_sensors * readings_per_hour * raw_kb_per_reading
edge_filter_ratio = ${ratio.toFixed(2)}
edge_data_kb = cloud_data_kb * edge_filter_ratio

saved_data_kb = cloud_data_kb - edge_data_kb
savings_percent = (saved_data_kb / cloud_data_kb) * 100

print(f"Cloud Data Sent: {cloud_data_kb:,} KB/hour")
print(f"Edge Data Sent:  {edge_data_kb:,} KB/hour")
print(f"Network Saved:   {saved_data_kb:,} KB/hour ({savings_percent:.1f}%)")

energy_per_kb_mj = 0.5
cloud_energy_j = (cloud_data_kb * energy_per_kb_mj) / 1000
edge_energy_j = (edge_data_kb * energy_per_kb_mj) / 1000
print(f"Energy (Cloud): {cloud_energy_j:.2f} J/h | (Edge): {edge_energy_j:.2f} J/h")`;

  energyChart.data.datasets[0].data = [cloudKb, edgeKb];
  energyChart.update();
}

themeToggle.addEventListener("click", () => {
  applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
[numSensorsInput, readingsInput, rawKbInput, edgeRatioInput].forEach(el => el.addEventListener("input", updateSimulation));
resetSimBtn.addEventListener("click", () => {
  numSensorsInput.value = 100;
  readingsInput.value = 60;
  rawKbInput.value = 10;
  edgeRatioInput.value = 15;
  updateSimulation();
});
copyCodeBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(pythonCodeBlock.textContent).then(() => {
    const old = copyCodeBtn.textContent;
    copyCodeBtn.textContent = "تم النسخ ✓";
    setTimeout(() => copyCodeBtn.textContent = old, 1500);
  });
});

applyTheme(localStorage.getItem("edge-short-theme") || "light");
updateSimulation();
