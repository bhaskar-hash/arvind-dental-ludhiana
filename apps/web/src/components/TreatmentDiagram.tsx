import type { ReactElement } from "react";

/**
 * Labelled drawings for treatment pages without a picture. They explain the
 * treatment (what is where), are drawn in code, and never show a patient or a
 * "before and after".
 */

const TOOTH = { fill: "#FFFFFF", stroke: "#CDBFBB", strokeWidth: 2.5, strokeLinejoin: "round" as const };
const GUM = "#E7A9A4";
const BONE = "#F1E3CF";
const BONE_DOT = "#E6D2B4";

/** A lower molar with its neck at 0,0: crown above, two roots below. */
const MOLAR =
  "M-38 0 C-47 -20 -50 -46 -40 -66 C-34 -80 -18 -81 -10 -71 C-4 -64 4 -64 10 -71 C18 -81 34 -80 40 -66 C50 -46 47 -20 38 0 C40 30 36 70 26 98 C20 109 12 105 11 94 C9 66 6 46 0 37 C-6 46 -9 66 -11 94 C-12 105 -20 109 -26 98 C-36 70 -40 30 -38 0 Z";

function Badge({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g aria-hidden>
      <circle cx={x} cy={y} r={16} fill="#A61C2E" stroke="#fff" strokeWidth={3} />
      <text x={x} y={y + 5.5} textAnchor="middle" fontSize={16} fontWeight={700} fill="#fff" fontFamily="inherit">
        {n}
      </text>
    </g>
  );
}

function BoneDots({ at }: { at: [number, number, number][] }) {
  return (
    <>
      {at.map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={BONE_DOT} />
      ))}
    </>
  );
}

interface Diagram {
  title: string;
  /** Read out by screen readers in place of the drawing. */
  alt: string;
  labels: string[];
  art: ReactElement;
}

const diagrams: Record<string, Diagram> = {
  "teeth-cleaning": {
    title: "Where tartar builds up",
    alt: "Three lower teeth seen from the front. Yellow tartar has built up along the gum line and between the teeth, next to the gum.",
    labels: ["Tartar at the gum line", "Gum, which gets sore and bleeds", "Enamel, which scaling leaves alone"],
    art: (
      <>
        <rect x="0" y="236" width="360" height="124" fill={BONE} />
        <BoneDots at={[[40, 312, 6], [120, 330, 7], [206, 322, 5], [300, 334, 7], [336, 292, 5]]} />
        {[62, 180, 298].map((x) => (
          <path
            key={x}
            d={`M${x - 46} 74 C${x - 50} 52 ${x - 30} 46 ${x} 46 C${x + 30} 46 ${x + 50} 52 ${x + 46} 74 C${x + 44} 126 ${x + 38} 176 ${x + 27} 224 C${x + 20} 288 ${x + 8} 318 ${x} 318 C${x - 8} 318 ${x - 20} 288 ${x - 27} 224 C${x - 38} 176 ${x - 44} 126 ${x - 46} 74 Z`}
            {...TOOTH}
          />
        ))}
        {/* Tartar: against the neck of each tooth, thickest between them. */}
        <g fill="#D8B04C" stroke="#B98D2C" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M25 166 C32 160 38 172 48 170 C58 168 70 176 80 170 C88 164 94 166 99 162 C100 176 97 190 93 204 C72 212 50 212 31 204 C27 190 24 178 25 166 Z" />
          <path d="M143 160 C150 158 156 168 166 166 C178 164 188 174 200 168 C208 162 212 164 217 160 C218 176 215 190 211 204 C190 212 168 212 149 204 C145 190 142 176 143 160 Z" />
          <path d="M261 164 C268 158 276 170 286 168 C298 166 306 174 318 168 C326 164 330 166 335 162 C336 176 333 190 329 204 C308 212 286 212 267 204 C263 190 260 178 261 164 Z" />
        </g>
        <path
          d="M0 196 C14 180 22 178 30 190 C46 210 78 210 94 190 C104 172 138 172 148 190 C164 210 196 210 212 190 C222 172 256 172 266 190 C282 210 314 210 330 190 C338 178 346 180 360 196 V258 C300 272 240 246 180 258 C120 270 60 246 0 258 Z"
          fill={GUM}
        />
        <path d="M100 86 C104 70 116 62 128 62" transform="translate(-80 4)" stroke="#EFE7E5" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M100 86 C104 70 116 62 128 62" transform="translate(38 4)" stroke="#EFE7E5" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M100 86 C104 70 116 62 128 62" transform="translate(156 4)" stroke="#EFE7E5" strokeWidth="6" strokeLinecap="round" fill="none" />
        <Badge n={1} x={180} y={182} />
        <Badge n={2} x={62} y={234} />
        <Badge n={3} x={298} y={112} />
      </>
    ),
  },

  "tooth-fillings": {
    title: "A filling inside a tooth",
    alt: "A back tooth cut in half. A filling sits in the chewing surface, in the enamel and dentine, above the pulp in the middle of the tooth.",
    labels: ["Filling", "Enamel", "Dentine", "Pulp, where the nerve is"],
    art: (
      <>
        <rect x="0" y="212" width="360" height="148" fill={BONE} />
        <BoneDots at={[[34, 300, 6], [58, 344, 7], [322, 296, 7], [300, 342, 5], [180, 344, 6]]} />
        <path d="M0 190 C40 176 84 174 118 186 H242 C276 174 320 176 360 190 V228 C300 238 60 238 0 228 Z" fill={GUM} />
        <g transform="translate(180 190) scale(1.62)">
          <path d={MOLAR} fill="#FFFFFF" stroke="#CDBFBB" strokeWidth="1.6" />
          {/* Dentine: the tooth's shape, set in under the enamel. */}
          <path
            d="M-30 0 C-37 -18 -39 -38 -31 -54 C-26 -63 -17 -63 -11 -56 C-5 -50 5 -50 11 -56 C17 -63 26 -63 31 -54 C39 -38 37 -18 30 0 C33 30 30 66 21 92 C18 98 15 97 14.5 90 C13 62 9 40 0 30 C-9 40 -13 62 -14.5 90 C-15 97 -18 98 -21 92 C-30 66 -33 30 -30 0 Z"
            fill="#F5DFB9"
          />
          <path
            d="M-15 -4 C-18 -16 -17 -27 -12 -31 C-7 -34 -4 -27 0 -27 C4 -27 7 -34 12 -31 C17 -27 18 -16 15 -4 C19 24 21 56 18.5 84 C16 56 11 28 0 17 C-11 28 -16 56 -18.5 84 C-21 56 -19 24 -15 -4 Z"
            fill="#D8636D"
          />
          {/* The filling, in the chewing surface. */}
          <path d="M-13 -73 C-7 -68 -4 -66 0 -66 C4 -66 7 -68 13 -73 C17 -66 17 -54 12 -46 C6 -41 -6 -41 -12 -46 C-17 -54 -17 -66 -13 -73 Z" fill="#DCE6EC" stroke="#7F98A6" strokeWidth="1.6" strokeLinejoin="round" />
        </g>
        <Badge n={1} x={180} y={62} />
        <Badge n={2} x={250} y={96} />
        <Badge n={3} x={126} y={158} />
        <Badge n={4} x={180} y={176} />
      </>
    ),
  },

  "tooth-extraction": {
    title: "A wisdom tooth that is stuck",
    alt: "Two upright back teeth in the jaw and a wisdom tooth behind them. The wisdom tooth lies at an angle under the gum and pushes against the tooth in front of it.",
    labels: ["Wisdom tooth, lying at an angle", "The tooth it pushes against", "Gum", "Jawbone"],
    art: (
      <>
        <path d="M0 176 C60 168 180 170 246 158 C300 148 330 140 360 128 V360 H0 Z" fill={BONE} />
        <BoneDots at={[[30, 318, 7], [104, 332, 5], [192, 336, 7], [286, 330, 6], [338, 286, 6], [130, 250, 4]]} />
        <g transform="translate(72 168) scale(1.12)">
          <path d={MOLAR} {...TOOTH} />
        </g>
        <g transform="translate(174 168) scale(1.12)">
          <path d={MOLAR} {...TOOTH} />
        </g>
        <g transform="translate(290 196) rotate(-56) scale(1.05)">
          <path d={MOLAR} {...TOOTH} />
        </g>
        <path
          d="M0 162 C12 152 20 152 30 164 C50 184 96 184 114 164 C120 158 126 158 132 164 C152 184 198 180 214 156 C224 132 252 112 286 106 C318 100 342 98 360 96 V146 C332 150 312 144 292 146 C262 150 240 172 222 186 C170 200 60 196 0 190 Z"
          fill={GUM}
          fillOpacity="0.92"
        />
        <path d="M46 92 C52 84 62 82 72 84" stroke="#EFE7E5" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M148 92 C154 84 164 82 174 84" stroke="#EFE7E5" strokeWidth="6" strokeLinecap="round" fill="none" />
        <Badge n={1} x={286} y={206} />
        <Badge n={2} x={174} y={124} />
        <Badge n={3} x={326} y={120} />
        <Badge n={4} x={326} y={318} />
      </>
    ),
  },

  "full-mouth-rehabilitation": {
    title: "One plan, several treatments",
    alt: "A row of lower teeth in the jaw. One tooth has a crown, three teeth are joined as a bridge across a gap, and one tooth is replaced by an implant.",
    labels: ["Crown on a weak tooth", "Bridge across a gap", "Implant in place of a missing tooth"],
    art: (
      <>
        <g transform="translate(16 28) scale(0.87)">
        <rect x="-40" y="206" width="460" height="190" fill={BONE} />
        <BoneDots at={[[20, 320, 6], [92, 336, 5], [176, 300, 7], [232, 338, 6], [342, 330, 6], [282, 312, 4]]} />
        {/* Crown on its own tooth */}
        <g transform="translate(44 190) scale(0.86)">
          <path d={MOLAR} {...TOOTH} />
          <path d="M-42 -6 C-50 -24 -52 -48 -42 -68 C-35 -83 -18 -84 -10 -73 C-4 -66 4 -66 10 -73 C18 -84 35 -83 42 -68 C52 -48 50 -24 42 -6 C26 2 -26 2 -42 -6 Z" fill="#FBF1D9" stroke="#D4AF37" strokeWidth="3" />
        </g>
        {/* Bridge: two supporting teeth and the false tooth between them */}
        <g transform="translate(126 190) scale(0.86)">
          <path d={MOLAR} {...TOOTH} />
        </g>
        <g transform="translate(272 190) scale(0.86)">
          <path d={MOLAR} {...TOOTH} />
        </g>
        <path
          d="M90 184 C82 168 82 146 90 130 C98 118 112 118 120 128 C126 134 130 134 136 128 C144 118 156 118 163 128 C172 118 184 118 192 128 C197 134 201 134 206 128 C214 118 227 118 235 128 C243 118 256 118 264 128 C269 134 275 134 280 128 C288 118 302 118 309 130 C316 146 316 168 309 184 C292 191 250 191 236 184 C228 193 172 193 163 184 C146 191 106 191 90 184 Z"
          fill="#EEF3F6"
          stroke="#7F98A6"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M163 130 V183 M236 130 V183" stroke="#7F98A6" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* Implant */}
        <g transform="translate(340 0)">
          <rect x="-11" y="206" width="22" height="84" rx="5" fill="#A9B1BA" />
          <path d="M-11 282 L0 304 L11 282 Z" fill="#A9B1BA" />
          <path d="M-14 222 h28 M-14 238 h28 M-14 254 h28 M-14 270 h28" stroke="#8C949D" strokeWidth="4" strokeLinecap="round" />
          <path d="M-7 208 L-5 180 H5 L7 208 Z" fill="#C9CFD5" stroke="#9AA2AA" strokeWidth="1.5" />
          <path d="M-20 184 C-27 164 -26 142 -19 130 C-13 121 -5 122 0 128 C5 122 13 121 19 130 C26 142 27 164 20 184 C10 189 -10 189 -20 184 Z" {...TOOTH} />
        </g>
        <path
          d="M-40 190 C-24 184 -14 184 -6 190 C-2 184 6 182 12 190 C28 202 62 202 78 190 C82 184 86 184 92 190 C108 202 144 202 160 192 C180 200 220 200 238 192 C254 202 290 202 306 190 C312 184 316 184 322 190 C332 196 348 196 358 190 C372 182 392 184 420 190 V218 C300 228 60 228 -40 218 Z"
          fill={GUM}
        />
        </g>
        <Badge n={1} x={54} y={160} />
        <Badge n={2} x={189} y={163} />
        <Badge n={3} x={312} y={262} />
      </>
    ),
  },
};

export function hasDiagram(slug: string) {
  return slug in diagrams;
}

export function TreatmentDiagram({ slug }: { slug: string }) {
  const d = diagrams[slug];
  if (!d) return null;
  return (
    <figure className="w-full max-w-[420px] rounded-[28px] border border-brand-line bg-white p-5 shadow-[0_30px_60px_-32px_rgba(43,10,15,0.4)] sm:p-6">
      <svg viewBox="0 0 360 360" className="h-auto w-full rounded-2xl bg-brand-warm font-body" role="img" aria-label={d.alt}>
        {d.art}
      </svg>
      <figcaption className="mt-4 font-body text-sm">
        <span className="block font-headline text-[17px] font-bold text-brand-ink">{d.title}</span>
        <span className="mt-2 flex flex-col gap-1">
          {d.labels.map((l, i) => (
            <span key={l} className="flex items-baseline gap-2 text-brand-muted">
              <span className="font-bold text-brand-red">{i + 1}</span> {l}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
