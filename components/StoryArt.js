// Six hand-built SVG scenes for the sticky story. Colours come from CSS tokens.
const Lines = ({ x, y, w, n = 5, gap = 14 }) =>
  Array.from({ length: n }, (_, i) => (
    <rect key={i} x={x} y={y + i * gap} width={i === n - 1 ? w * 0.6 : w} height="5" rx="2.5" className="ink-soft" />
  ));

export function SceneHandout() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="210" r="150" className="halo" />
      <rect x="95" y="150" width="210" height="90" rx="18" className="machine" />
      <rect x="120" y="128" width="160" height="30" rx="8" className="machine-top" />
      <circle cx="275" cy="190" r="6" className="led" />
      <g className="sheet-out">
        <rect x="140" y="200" width="120" height="150" rx="6" className="sheet" />
        <Lines x={155} y={225} w={90} n={6} />
      </g>
      <rect x="110" y="196" width="180" height="10" rx="5" className="slot" />
    </svg>
  );
}

export function SceneKept() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="210" r="150" className="halo" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`rotate(${-8 + i * 5} 200 230) translate(${i * 4} ${-i * 10})`}>
          <rect x="120" y="140" width="160" height="200" rx="6" className="sheet" />
        </g>
      ))}
      <Lines x={150} y={130} w={110} n={7} gap={18} />
      <path d="M262 108 v40 a12 12 0 0 1 -24 0 v-48 a8 8 0 0 1 16 0 v44" className="clip" />
      <g className="clock">
        <circle cx="300" cy="300" r="34" className="clock-face" />
        <path d="M300 300 v-20 M300 300 l14 8" className="clock-hand" />
      </g>
    </svg>
  );
}

export function SceneTrash() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="210" r="150" className="halo warm" />
      <path d="M120 170 h160 l-16 180 h-128 z" className="bin" />
      <rect x="108" y="150" width="184" height="22" rx="8" className="bin-lid" />
      <g className="crumple">
        <path d="M160 140 l30 -38 l42 10 l12 34 l-26 26 l-44 -2 z" className="sheet stained" />
        <path d="M175 120 l20 18 l26 -14" className="crease" />
      </g>
      <path d="M232 118 q24 -40 52 -18 q-30 4 -38 34 z" className="peel" />
      <circle cx="150" cy="128" r="14" className="core" />
      <circle cx="210" cy="150" r="8" className="stain" />
      <circle cx="186" cy="146" r="5" className="stain" />
    </svg>
  );
}

export function SceneWorker() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="210" r="150" className="halo warm" />
      <circle cx="315" cy="105" r="26" className="sun" />
      <ellipse cx="205" cy="335" rx="130" ry="18" className="ground" />
      <path d="M120 330 q-6 -60 40 -64 q50 -4 46 64 z" className="bag" />
      <path d="M210 332 q0 -48 40 -50 q40 0 38 50 z" className="bag dark" />
      <path d="M160 266 l4 -14 l8 14" className="bag-tie" />
      <g className="person">
        <circle cx="236" cy="168" r="20" className="skin" />
        <path d="M222 156 q14 -16 32 -2 l-2 6 h-30 z" className="cap" />
        <path d="M232 190 q-30 20 -42 70" className="body" />
        <path d="M228 200 q-10 30 -38 46" className="arm" />
        <path d="M192 262 l-8 64 M200 262 l14 62" className="leg" />
      </g>
      <g className="sweat"><path d="M262 160 q6 10 0 14 q-6 -4 0 -14z" /></g>
    </svg>
  );
}

export function SceneNowhere() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="210" r="150" className="halo grey" />
      <path d="M40 320 h320" className="road" />
      <path d="M60 320 h40 M140 320 h40 M220 320 h40" className="road-dash" />
      <rect x="196" y="170" width="8" height="150" className="post" />
      <path d="M150 140 h110 l22 22 l-22 22 h-110 z" className="sign" />
      <path d="M180 150 l24 24 M204 150 l-24 24" className="sign-x" />
      <g className="fade-sheet">
        <rect x="80" y="210" width="70" height="90" rx="5" className="sheet ghost" />
        <Lines x={90} y={225} w={50} n={4} gap={12} />
      </g>
    </svg>
  );
}

export function SceneCycle() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="200" r="150" className="halo fresh" />
      <g className="spin">
        <path d="M200 70 a130 130 0 0 1 112 196" className="arc" />
        <path d="M290 296 a130 130 0 0 1 -190 -10" className="arc" />
        <path d="M88 262 a130 130 0 0 1 96 -190" className="arc" />
        <path d="M305 250 l8 18 l-20 -2 z" className="arrow" />
        <path d="M104 292 l-18 -6 l12 -14 z" className="arrow" />
        <path d="M178 66 l16 -10 l2 18 z" className="arrow" />
      </g>
      <g className="glow-sheet">
        <rect x="150" y="135" width="100" height="130" rx="6" className="sheet bright" />
        <Lines x={165} y={160} w={70} n={5} />
      </g>
      <text x="200" y="320" textAnchor="middle" className="cycle-label">5–7×</text>
    </svg>
  );
}

export const SCENES = [SceneHandout, SceneKept, SceneTrash, SceneWorker, SceneNowhere, SceneCycle];
