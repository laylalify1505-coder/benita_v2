import { writeFileSync } from "fs";

const START_FREQ = 100_000_000;  // 100 MHz
const END_FREQ   = 200_000_000;  // 200 MHz
const STEP       = 25_000;        // 25 kHz

const TOTAL_SETS = 100;
const EXEMPT_ROWS = 30; // first 30 rows stay normal
let seed = 42;
function seeded() {
  seed = (seed * 1664525 + 1013904223) & 0x7fffffff;
  return (seed >>> 0) / 2147483648;
}

function noise() {
  // Gaussian-ish centered around -115, range -130 to -100
  const v = seeded() + seeded() + seeded(); // Irwin-Hall approx
  return Math.round((-115 + (v - 1.5) * 20) * 10) / 10;
}

function anomalyVal() {
  return Math.round((-75 + (seeded() - 0.5) * 6) * 10) / 10; // -78 to -72
}

// Anomaly frequency range: 155-165 MHz
const ANOMALY_START = 155_000_000;
const ANOMALY_END   = 165_000_000;

const dataset = [];
let entryId = 1;

for (let i = 0; i < TOTAL_SETS; i++) {
  const dataobj = {};
  const isAnomaly = i >= 37 && i < 40; // sets 38, 39, 40 (0-indexed: 37, 38, 39)

  const anomalyFreqs = new Set([155_000_000, 160_000_000, 165_000_000])
  for (let f = START_FREQ; f <= END_FREQ; f += STEP) {
    if (anomalyFreqs.has(f) && i >= EXEMPT_ROWS) {
      dataobj[String(f)] = anomalyVal(); // whole column red for rows 31-100
    } else {
      dataobj[String(f)] = noise();
    }
  }

  dataset.push({
    id: entryId++,
    startfreq: START_FREQ,
    endfreq: END_FREQ,
    step: STEP,
    dataobj,
    segment: isAnomaly ? 1 : 0,
  });
}

const keys = Object.keys(dataset[0].dataobj);
const freqKeys = keys.map(Number);
const anomalyIdx = freqKeys.findIndex(f => f >= ANOMALY_START);
const anomalyEndIdx = freqKeys.findIndex(f => f >= ANOMALY_END);

console.log(`Total sets: ${dataset.length}`);
console.log(`Freq range: ${START_FREQ/1e6}MHz - ${END_FREQ/1e6}MHz, step ${STEP/1e3}kHz`);
console.log(`Points per set: ${keys.length}`);
console.log(`Anomaly sets (rows): ${dataset.filter(d => d.segment === 1).map(d => d.id).join(', ')}`);
console.log(`Anomaly freq index range: ${anomalyIdx} - ${anomalyEndIdx} (155-165 MHz)`);

// Print a small sample of 3 normal + 1 anomaly row (just first 20 + anomaly region)
console.log("\n=== SAMPLE (truncated) ===");
for (let rowIdx of [0, 1, 36, 37, 38, 39, 40, 50, 80]) {
  if (rowIdx >= dataset.length) continue;
  const row = dataset[rowIdx];
  const vals = Object.values(row.dataobj).slice(0, 15).concat(
    ["..."],
    Object.values(row.dataobj).slice(anomalyIdx, anomalyIdx + 6),
    ["..."],
    Object.values(row.dataobj).slice(-3)
  );
  console.log(`Row ${row.id} (seg=${row.segment}): ${vals.map(v => String(v).padStart(7)).join(" ")}`);
}

writeFileSync("/home/ubuntu/files/dataset_spectrum.json", JSON.stringify(dataset, null, 2));
console.log("\nSaved to /home/ubuntu/files/dataset_spectrum.json");
console.log(`File size: ~${(JSON.stringify(dataset).length / 1024).toFixed(0)} KB`);
