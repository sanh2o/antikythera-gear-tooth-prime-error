import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ratioErrorPpm, driftDays } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.cycles.map(c=>({ ...c, ppm: ratioErrorPpm(c.num, c.den, c.true_ratio) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['cycle,num,den,error_ppm', ...rows.map(r=>`${r.id},${r.num},${r.den},${r.ppm.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Antikythera Gear-Ratio Precision', '',
  `Encoding **235 synodic months = 19 years** (and **254 = 235 + 19 sidereal months**) matches modern ephemerides within **${rows[0].ppm.toFixed(1)} ppm** — drifting just **${driftDays(100,0).toFixed(2)} days per century**. Being off by even **1 bronze tooth** balloons century drift to **${driftDays(100,1).toFixed(0)} days**.`, '',
  '## What This Calculation Cannot Say',
  '- Physical hand-filed bronze tooth backlash adds several degrees of instantaneous pointer jitter beyond theoretical gear math.',
  '- The 223-tooth Saros gear relies on a prime factor (223) difficult to divide evenly by hand.', ''
].join('\n'));
console.log('Wrote Antikythera results');
