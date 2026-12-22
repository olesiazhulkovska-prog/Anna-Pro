const B = "#7A0A14";
const C1 = "#F4EBE1";
const C2 = "#E6D6C6";
const C3 = "#D8C4B0";

function Cards() {
  return (
    <>
      <rect x="40" y="38" width="86" height="58" rx="7" fill={C3} transform="rotate(8 83 67)" />
      <rect x="34" y="30" width="86" height="58" rx="7" fill={C2} transform="rotate(3 77 59)" />
      <rect x="24" y="22" width="88" height="60" rx="7" fill={C1} transform="rotate(-6 68 52)" />
      <path d="M92 8 q10 -4 12 6 l-2 24 q-1 7 -7 5 q-5 -2 -4 -8 l2 -18" fill="none" stroke={B} strokeWidth="3.4" strokeLinecap="round" />
    </>
  );
}

function Laptop() {
  return (
    <>
      <path d="M44 14 L128 10 L116 74 L36 74 Z" fill={C1} />
      <path d="M52 20 L120 17 L111 66 L45 66 Z" fill={B} />
      <path d="M22 78 L124 78 L132 90 Q133 94 128 94 L28 94 Q22 94 22 89 Z" fill={C2} />
      <path d="M12 38 l12 6 M10 50 l13 2 M16 28 l8 8" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Binoculars() {
  return (
    <>
      <path d="M64 30 Q92 -6 124 34" fill="none" stroke={B} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="66" y="22" width="26" height="42" rx="12" fill={C1} transform="rotate(14 79 43)" />
      <rect x="42" y="30" width="30" height="50" rx="13" fill={C2} />
      <ellipse cx="57" cy="80" rx="19" ry="12" fill={B} />
      <ellipse cx="57" cy="80" rx="12" ry="7.5" fill={C3} />
      <rect x="78" y="38" width="34" height="52" rx="15" fill={C1} />
      <ellipse cx="95" cy="90" rx="22" ry="13" fill={B} />
      <ellipse cx="95" cy="90" rx="14" ry="8" fill={C3} />
      <path d="M128 18 l8 4 M132 32 l10 0 M126 8 l4 7" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Chat() {
  return (
    <>
      <path d="M86 18 h40 q16 0 16 16 v20 q0 14 -14 16 l4 18 l-20 -16 h-26 q-16 0 -16 -16 v-22 q0 -16 16 -16 z" fill={B} />
      <path d="M26 30 h50 q16 0 16 16 v18 q0 16 -16 16 h-28 l-24 14 l8 -16 q-14 -3 -14 -16 v-16 q0 -16 8 -16 z" fill={C1} />
      <circle cx="40" cy="55" r="4.4" fill={B} />
      <circle cx="56" cy="55" r="4.4" fill={B} />
      <circle cx="72" cy="55" r="4.4" fill={B} />
      <path d="M140 16 l8 5 M146 30 l11 0 M132 8 l3 8" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Flag() {
  return (
    <>
      <ellipse cx="78" cy="92" rx="52" ry="9" fill={C3} />
      <ellipse cx="78" cy="88" rx="46" ry="9" fill={C2} />
      <rect x="76" y="14" width="4" height="72" rx="2" fill="#D9B27C" />
      <path d="M80 16 L124 32 L80 50 Z" fill={B} />
      <circle cx="78" cy="14" r="5" fill={C1} />
    </>
  );
}

function Bulb() {
  return (
    <>
      <path d="M78 10 q32 0 32 30 q0 14 -12 24 v12 h-40 v-12 q-12 -10 -12 -24 q0 -30 32 -30 z" fill={C1} />
      <rect x="58" y="76" width="40" height="8" rx="4" fill={C2} />
      <rect x="62" y="86" width="32" height="8" rx="4" fill={B} />
      <path d="M70 44 q8 12 8 20 M86 44 q-8 12 -8 20 M70 44 q4 -6 8 0 q4 -6 8 0" fill="none" stroke={B} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

const arts = [Cards, Laptop, Binoculars, Chat, Flag, Bulb];

export function StepArt({ index }: { index: number }) {
  const Art = arts[index % arts.length];
  return (
    <svg className="step-art" viewBox="0 0 160 104" aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
