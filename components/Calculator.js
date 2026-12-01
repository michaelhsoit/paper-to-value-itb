"use client";
import { useState } from "react";

// An 80 gsm A4 sheet weighs about 5 g (0.0624 m² × 80 g/m²).
const GRAMS_PER_SHEET = 5;

export default function Calculator() {
  const [students, setStudents] = useState(1000);
  const [sheets, setSheets] = useState(15);
  const [share, setShare] = useState(50);

  const collected = Math.round(students * sheets * (share / 100));
  const kg = (collected * GRAMS_PER_SHEET) / 1000;
  const reams = collected / 500;
  const fmt = (n, d = 0) =>
    n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

  return (
    <div className="calc">
      <div className="calc-inputs">
        <label>
          <span>Students who join</span>
          <output>{fmt(students)}</output>
          <input type="range" min="50" max="5000" step="50" value={students}
            onChange={(e) => setStudents(+e.target.value)} />
        </label>
        <label>
          <span>Sheets each prints per semester</span>
          <output>{sheets}</output>
          <input type="range" min="5" max="40" step="1" value={sheets}
            onChange={(e) => setSheets(+e.target.value)} />
          <small>Most students we surveyed print 10 to 20.</small>
        </label>
        <label>
          <span>Share they hand in instead of binning</span>
          <output>{share}%</output>
          <input type="range" min="10" max="100" step="5" value={share}
            onChange={(e) => setShare(+e.target.value)} />
        </label>
      </div>
      <div className="calc-out" aria-live="polite">
        <div>
          <strong>{fmt(collected)}</strong>
          <span>sheets kept out of mixed bins each semester</span>
        </div>
        <div>
          <strong>{fmt(kg, 1)} kg</strong>
          <span>of clean paper ready for the waste bank</span>
        </div>
        <div>
          <strong>{fmt(reams, 1)}</strong>
          <span>reams of 500 sheets, each able to be recycled up to 7 times</span>
        </div>
        <p className="calc-note">Estimate assumes 80 gsm A4 paper at about 5 g per sheet.</p>
      </div>
    </div>
  );
}
