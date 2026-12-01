"use client";
import { useEffect, useRef, useState } from "react";

/* ───────── Paper confetti ───────── */
export function burst(x = window.innerWidth / 2, y = window.innerHeight / 2) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#3f8f3a", "#c6d82e", "#22a3c4", "#fffdf8", "#0e7490"];
  for (let i = 0; i < 46; i++) {
    const el = document.createElement("i");
    el.className = "confetti";
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 260;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.background = colors[i % colors.length];
    el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * dist - 120}px`);
    el.style.setProperty("--r", `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}

/* ───────── 1. Guess before you see ───────── */
export function GuessGame() {
  const [guess, setGuess] = useState(6);
  const [revealed, setRevealed] = useState(false);
  const ACTUAL = 12;
  const diff = Math.abs(guess - ACTUAL);
  const verdict =
    diff === 0 ? "Spot on. You already knew it." :
    guess < ACTUAL ? `You guessed ${guess}. Reality is ${ACTUAL - guess} worse than you thought.` :
    `You guessed ${guess}. Close, but one student still keeps their paper.`;

  return (
    <div className="guess">
      <p className="eyebrow">Before we show you · Take a guess</p>
      <h3>Out of 13 students, how many throw their used paper in the trash?</h3>
      <div className="guess-people" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => {
          const guessed = i < guess;
          const real = i < ACTUAL;
          const cls = revealed ? (real ? "real" : "keep") : guessed ? "on" : "";
          return (
            <svg key={i} viewBox="0 0 24 48" className={`gp ${cls}`} style={{ "--d": `${i * 50}ms` }}>
              <circle cx="12" cy="7" r="6" /><path d="M3 46 V24 a9 9 0 0 1 18 0 V46 z" />
            </svg>
          );
        })}
      </div>
      {!revealed ? (
        <div className="guess-controls">
          <label className="sr-only" htmlFor="guess">Your guess</label>
          <input id="guess" type="range" min="0" max="13" value={guess}
            onChange={(e) => setGuess(+e.target.value)} />
          <output>{guess}</output>
          <button className="btn" onClick={(e) => {
            setRevealed(true);
            const r = e.currentTarget.getBoundingClientRect();
            if (Math.abs(guess - ACTUAL) <= 1) burst(r.left + r.width / 2, r.top);
          }}>Reveal the answer</button>
        </div>
      ) : (
        <div className="guess-result" role="status">
          <b>12 of 13.</b>
          <p>{verdict}</p>
          <button className="link-btn" onClick={() => setRevealed(false)}>Try again</button>
        </div>
      )}
    </div>
  );
}

/* ───────── 2. Sort it game ───────── */
const ITEMS = [
  { e: "📄", name: "Clean lecture handout", ok: true, why: "Clean and dry, exactly what the waste bank wants." },
  { e: "🍌", name: "Banana peel", ok: false, why: "Organic waste. That goes to IPST to become compost." },
  { e: "🧪", name: "Old lab report", ok: true, why: "Lab reports are one of the things students print most." },
  { e: "🍱", name: "Greasy nasi bungkus paper", ok: false, why: "Food grease contaminates paper. One dirty load can ruin a batch." },
  { e: "✂️", name: "Paper scraps", ok: true, why: "Even scraps count: they can become handmade paper." },
  { e: "🤧", name: "Used tissue", ok: false, why: "Wet and dirty. Only clean, dry paper keeps its value." },
  { e: "🖨️", name: "Misprinted photocopy", ok: true, why: "A printing mistake is still perfectly good fibre." },
  { e: "💧", name: "Soaked, rained-on module", ok: false, why: "Wet paper loses value. Keep paper dry until you drop it off." },
];

export function SortGame() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [dx, setDx] = useState(0);
  const drag = useRef(null);
  const done = i >= ITEMS.length;
  const item = ITEMS[i];

  const choose = (toBox, el) => {
    if (feedback || done) return;
    const right = toBox === item.ok;
    if (right) setScore((s) => s + 1);
    setFeedback({ right, toBox });
    setDx(toBox ? 600 : -600);
    setTimeout(() => {
      setFeedback(null);
      setDx(0);
      setI((n) => {
        const next = n + 1;
        if (next === ITEMS.length && el) {
          const r = el.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2);
        }
        return next;
      });
    }, 1500);
  };

  const onDown = (e) => {
    if (feedback) return;
    drag.current = { x: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => drag.current && setDx(e.clientX - drag.current.x);
  const onUp = (e) => {
    if (!drag.current) return;
    drag.current = null;
    if (dx > 90) choose(true, e.currentTarget);
    else if (dx < -90) choose(false, e.currentTarget);
    else setDx(0);
  };

  useEffect(() => {
    const key = (e) => {
      if (!document.querySelector(".sort:hover, .sort:focus-within")) return;
      if (e.key === "ArrowRight") choose(true);
      if (e.key === "ArrowLeft") choose(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <div className="sort">
      <div className="sort-head">
        <div>
          <p className="eyebrow">Mini game · Paper box or not?</p>
          <h3>Swipe right for the paper box, left for the other bin.</h3>
        </div>
        <div className="sort-score" aria-live="polite">
          <b>{score}</b><span>/{ITEMS.length}</span>
        </div>
      </div>

      <div className="sort-arena">
        <div className={`sort-bin left ${dx < -40 ? "hot" : ""}`}>🗑️<span>Other bin</span></div>
        <div className="sort-deck">
          {!done ? (
            <div
              className={`sort-card ${feedback ? (feedback.right ? "right" : "wrong") : ""}`}
              style={{ transform: `translateX(${dx}px) rotate(${dx / 18}deg)`, transition: drag.current ? "none" : undefined }}
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
            >
              <span className="sort-emoji" aria-hidden="true">{item.e}</span>
              <b>{item.name}</b>
              <small>{i + 1} of {ITEMS.length}</small>
            </div>
          ) : (
            <div className="sort-done">
              <b>{score === ITEMS.length ? "Perfect sort! 🎉" : `${score} of ${ITEMS.length} right`}</b>
              <p>{score >= 6 ? "You're ready for the paper boxes." : "The rule is easy: clean and dry goes in the box."}</p>
              <button className="link-btn" onClick={() => { setI(0); setScore(0); }}>Play again</button>
            </div>
          )}
        </div>
        <div className={`sort-bin right ${dx > 40 ? "hot" : ""}`}>📦<span>Paper box</span></div>
      </div>

      <div className="sort-feedback" role="status">
        {feedback ? (
          <p className={feedback.right ? "good" : "bad"}>
            <b>{feedback.right ? "Correct!" : "Not quite."}</b> {item.why}
          </p>
        ) : (
          !done && (
            <div className="sort-buttons">
              <button onClick={(e) => choose(false, e.currentTarget)}>← Other bin</button>
              <button onClick={(e) => choose(true, e.currentTarget)}>Paper box →</button>
            </div>
          )
        )}
      </div>
    </div>
  );
}

/* ───────── 3. Myth vs fact flip cards ───────── */
const MYTHS = [
  ["“It all gets sorted later anyway.”", "IPST only processes organic waste. Paper has no route on campus, and in mixed bins it gets contaminated.", "IPST staff, 2026; Knickmeyer, 2020"],
  ["“Students don't care.”", "Average willingness to hand in paper is 4.5 out of 5. What's missing is a place to put it.", "Group 3 survey, 2026"],
  ["“I print so little, it doesn't matter.”", "Most students print 10 to 20 sheets a semester. The impact comes from all of us together.", "Group 3 survey, 2026"],
  ["“A few posters will fix it.”", "Across 70 field studies, changing the physical setting worked better than information alone.", "Varotto & Spagnolli, 2017"],
];

export function MythCards() {
  const [flipped, setFlipped] = useState({});
  return (
    <div className="myths">
      {MYTHS.map(([myth, fact, src], i) => (
        <button
          key={i}
          className={`myth ${flipped[i] ? "flipped" : ""}`}
          onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
          aria-pressed={!!flipped[i]}
        >
          <span className="myth-inner">
            <span className="myth-front">
              <small>Myth</small>
              <b>{myth}</b>
              <em>Tap to bust it ↻</em>
            </span>
            <span className="myth-back">
              <small>Fact</small>
              <b>{fact}</b>
              <em>{src}</em>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ───────── 4. Give a sheet its lives ───────── */
export function RecycleClicker() {
  const [life, setLife] = useState(1);
  const MAX = 7;
  const worn = (life - 1) / (MAX - 1);
  const msg =
    life === 1 ? "A brand-new sheet. Tap recycle to give it another life." :
    life < 5 ? `Life ${life}. Same fibres, new paper. No new trees needed.` :
    life < MAX ? `Life ${life}. The fibres are getting shorter but still going strong.` :
    "Life 7. The fibres are finally worn out. That's 6 new sheets that didn't need fresh fibre.";

  return (
    <div className="clicker">
      <div className="clicker-sheet" style={{ "--worn": worn }} aria-hidden="true">
        <span className="clicker-life">{life}</span>
        {Array.from({ length: 6 }, (_, i) => <i key={i} />)}
      </div>
      <div className="clicker-text">
        <p className="eyebrow">Try it · One sheet, many lives</p>
        <h3>Paper fibres can be recycled five to seven times.</h3>
        <div className="clicker-track" aria-hidden="true">
          {Array.from({ length: MAX }, (_, i) => <i key={i} className={i < life ? "on" : ""} />)}
        </div>
        <p role="status">{msg}</p>
        <button
          className="btn"
          onClick={(e) => {
            if (life >= MAX) { setLife(1); return; }
            const next = life + 1;
            setLife(next);
            if (next === MAX) {
              const r = e.currentTarget.getBoundingClientRect();
              burst(r.left + r.width / 2, r.top);
            }
          }}
        >
          {life >= MAX ? "Start a new sheet ↺" : "Recycle it ♻"}
        </button>
        <cite>U.S. Environmental Protection Agency (n.d.)</cite>
      </div>
    </div>
  );
}

/* ───────── 5. Make your pledge card ───────── */
const SPOTS = ["Lecture buildings", "Labs", "Library", "Photocopy shops", "Student org rooms"];
const HABITS = ["Keep my paper clean & dry", "Use both sides", "Keep paper out of food waste", "Hand it in at a paper box"];

export function PledgeCard({ pledgeUrl }) {
  const [name, setName] = useState("");
  const [spot, setSpot] = useState(SPOTS[0]);
  const [habits, setHabits] = useState([HABITS[0], HABITS[3]]);
  const [made, setMade] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggle = (h) => setHabits((hs) => (hs.includes(h) ? hs.filter((x) => x !== h) : [...hs, h]));
  const who = name.trim() || "A student of ITB Jatinangor";
  const caption = `I pledge to give my used paper a second life: ${habits.join(", ").toLowerCase()}. My vote for the first paper box: ${spot.toLowerCase()}. #PaperToValueITB #ITBSustainability`;

  return (
    <div className="pc">
      <div className="pc-form">
        <label className="pc-field">
          <span>Your name (optional)</span>
          <input value={name} maxLength={40} placeholder="e.g. Danisha" onChange={(e) => { setName(e.target.value); setMade(false); }} />
        </label>
        <fieldset className="pc-field">
          <legend>I will…</legend>
          <div className="chips">
            {HABITS.map((h) => (
              <button type="button" key={h} className={`chip ${habits.includes(h) ? "on" : ""}`}
                aria-pressed={habits.includes(h)} onClick={() => { toggle(h); setMade(false); }}>{h}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="pc-field">
          <legend>Where should the first paper box go?</legend>
          <div className="chips">
            {SPOTS.map((s) => (
              <button type="button" key={s} className={`chip ${spot === s ? "on" : ""}`}
                aria-pressed={spot === s} onClick={() => { setSpot(s); setMade(false); }}>{s}</button>
            ))}
          </div>
        </fieldset>
        <button className="btn" disabled={!habits.length} onClick={(e) => {
          setMade(true);
          const r = e.currentTarget.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top);
        }}>Make my pledge card ✨</button>
      </div>

      <div className={`pc-card ${made ? "made" : ""}`}>
        <span className="pc-stamp" aria-hidden="true">PLEDGED</span>
        <p className="pc-kicker">Paper to Value ITB · Pledge</p>
        <p className="pc-name">{who}</p>
        <p className="pc-line">pledges to give used paper a second life and to</p>
        <ul>{habits.map((h) => <li key={h}>{h}</li>)}</ul>
        <p className="pc-vote">First box vote: <b>{spot}</b></p>
        <p className="pc-tag">#PaperToValueITB</p>
        {made && (
          <div className="pc-actions">
            <button className="link-btn" onClick={async () => {
              try { await navigator.clipboard.writeText(caption); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
            }}>{copied ? "Copied ✓" : "Copy caption for Instagram"}</button>
            {pledgeUrl ? (
              <a className="btn" href={pledgeUrl} target="_blank" rel="noopener noreferrer">Make it count: submit the form →</a>
            ) : (
              <span className="pc-soon">Screenshot your card. The official form opens soon.</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
