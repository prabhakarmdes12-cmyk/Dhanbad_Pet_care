/**
 * HeroScene — the landing page's living illustration.
 * A content dog and cat together on a hill, drawn in brand tints
 * (cream / evergreen / terracotta + sage / blush / honey extensions).
 * Idle loops: tail wag, tail sway, rising hearts, drifting butterfly,
 * rotating sun, drifting blob. Reduced-motion disables all of it.
 *
 * Note: elements carrying a CSS animation must NOT also carry an SVG
 * `transform` attribute (CSS wins and the element jumps to origin) —
 * static positioning lives on a wrapper instead.
 */
export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 680 560"
      role="img"
      aria-label="Illustration of a happy dog and cat sitting together on a hill"
      className={className}
    >
      {/* Backdrop blob */}
      <g className="blob-drift" style={{ transformOrigin: "340px 280px" }}>
        <path
          d="M 150 130 C 270 46, 520 54, 602 156 C 672 246, 652 404, 540 474 C 420 548, 202 532, 122 432 C 44 334, 56 196, 150 130 Z"
          className="fill-sage/60"
        />
      </g>

      {/* Confetti dots */}
      <g>
        <circle cx="596" cy="120" r="7" className="fill-blush" />
        <circle cx="632" cy="196" r="5" className="fill-honey-ink/80" />
        <circle cx="86" cy="252" r="6" className="fill-blush" />
        <circle cx="620" cy="330" r="7" className="fill-honey-ink/70" />
        <circle cx="70" cy="380" r="5" className="fill-blush/80" />
        <circle cx="560" cy="86" r="5" className="fill-sage-deep/70" />
        <circle cx="140" cy="92" r="6" className="fill-honey-ink/70" />
      </g>

      {/* Sun */}
      <g>
        <g className="spin-slow" style={{ transformOrigin: "104px 96px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="104"
              y1="50"
              x2="104"
              y2="32"
              className="stroke-honey-ink"
              strokeWidth="6"
              strokeLinecap="round"
              transform={`rotate(${deg} 104 96)`}
            />
          ))}
        </g>
        <circle cx="104" cy="96" r="30" className="fill-honey-ink" />
        <circle cx="104" cy="96" r="30" className="fill-none stroke-white/50" strokeWidth="4" />
      </g>

      {/* Hills */}
      <path
        d="M -10 402 C 120 356, 260 372, 360 392 C 470 414, 570 388, 690 366 L 690 560 L -10 560 Z"
        className="fill-sage/80"
      />
      <path
        d="M -10 452 C 140 418, 300 440, 430 454 C 540 466, 620 448, 690 438 L 690 560 L -10 560 Z"
        className="fill-sage-deep/45"
      />
      {/* Drawn crest line */}
      <path
        d="M -10 452 C 140 418, 300 440, 430 454 C 540 466, 620 448, 690 438"
        fill="none"
        className="art-draw stroke-sage-deep/70"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Flowers */}
      {[
        { x: 78, y: 470 },
        { x: 622, y: 466 },
        { x: 130, y: 508 },
      ].map((f) => (
        <g key={`${f.x}-${f.y}`}>
          <line x1={f.x} y1={f.y} x2={f.x} y2={f.y + 24} className="stroke-sage-deep" strokeWidth="4" strokeLinecap="round" />
          <circle cx={f.x} cy={f.y} r="8" className="fill-blush" />
          <circle cx={f.x} cy={f.y} r="3" className="fill-honey-ink" />
        </g>
      ))}

      {/* ---------- Dog (facing right) ---------- */}
      <g>
        {/* tail — wags (no transform attribute: CSS animation owns transform) */}
        <path
          d="M 228 408 C 196 398, 182 364, 198 338"
          fill="none"
          className="wag stroke-dog-coat"
          style={{ transformOrigin: "228px 408px", strokeWidth: 15 }}
          strokeLinecap="round"
        />
        {/* body */}
        <path
          d="M 232 448 C 222 402, 238 354, 284 340 C 332 325, 388 348, 400 394 C 408 422, 406 440, 404 448 Z"
          className="fill-dog-coat"
        />
        {/* haunch shade */}
        <circle cx="272" cy="404" r="40" className="fill-dog-coat-deep/40" />
        {/* front legs + paws */}
        <rect x="352" y="398" width="19" height="52" rx="9.5" className="fill-dog-coat" />
        <rect x="378" y="398" width="19" height="52" rx="9.5" className="fill-dog-coat" />
        <rect x="346" y="436" width="30" height="14" rx="7" className="fill-dog-coat-deep" />
        <rect x="374" y="436" width="30" height="14" rx="7" className="fill-dog-coat-deep" />
        {/* head */}
        <circle cx="374" cy="310" r="47" className="fill-dog-coat" />
        {/* ears */}
        <path d="M 346 280 C 316 272, 300 302, 314 336 C 322 356, 348 352, 354 328 Z" className="fill-dog-coat-deep" />
        <path d="M 406 282 C 434 276, 448 304, 436 332 C 430 348, 408 344, 404 324 Z" className="fill-dog-coat-deep/95" />
        {/* muzzle */}
        <ellipse cx="406" cy="326" rx="31" ry="23" className="fill-canvas" />
        <ellipse cx="430" cy="318" rx="10" ry="8" className="fill-ink" />
        <path d="M 428 332 q -7 9 -16 4" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" />
        {/* closed happy eye */}
        <path d="M 362 300 q 10 -11 21 0" fill="none" className="stroke-ink" strokeWidth="4.5" strokeLinecap="round" />
        {/* blush */}
        <circle cx="368" cy="336" r="8" className="fill-blush" />
        {/* collar + heart tag */}
        <path d="M 344 348 Q 376 364 410 346" fill="none" className="stroke-accent" strokeWidth="11" strokeLinecap="round" />
        <g transform="translate(370 358) scale(0.9)">
          <path
            d="M 0 5 C 0 1.5, 5 -2.5, 8.5 0.5 C 12 -2.5, 17 1.5, 17 5 C 17 11, 8.5 17, 8.5 17 C 8.5 17, 0 11, 0 5 Z"
            className="fill-honey-ink stroke-accent"
            strokeWidth="2"
          />
        </g>
      </g>

      {/* ---------- Cat (facing viewer/left) ---------- */}
      <g>
        {/* body */}
        <path
          d="M 472 448 C 462 404, 468 358, 496 342 C 528 326, 562 348, 568 392 C 572 420, 570 440, 568 448 Z"
          className="fill-cat-coat"
        />
        {/* tail — sways */}
        <path
          d="M 562 440 C 600 436, 618 406, 606 380 C 599 364, 580 360, 571 373"
          fill="none"
          className="sway stroke-cat-coat-deep"
          style={{ transformOrigin: "562px 440px", strokeWidth: 14 }}
          strokeLinecap="round"
        />
        {/* chest ruff */}
        <ellipse cx="520" cy="392" rx="24" ry="30" className="fill-canvas/90" />
        {/* front paws */}
        <rect x="492" y="432" width="24" height="16" rx="8" className="fill-cat-coat-deep" />
        <rect x="524" y="432" width="24" height="16" rx="8" className="fill-cat-coat-deep" />
        {/* head */}
        <circle cx="520" cy="308" r="43" className="fill-cat-coat" />
        {/* ears */}
        <path d="M 488 284 L 480 246 L 514 266 Z" className="fill-cat-coat" />
        <path d="M 552 284 L 560 248 L 526 264 Z" className="fill-cat-coat" />
        <path d="M 490 278 L 486 256 L 505 267 Z" className="fill-blush" />
        <path d="M 550 278 L 554 258 L 534 267 Z" className="fill-blush" />
        {/* stripes */}
        <path d="M 506 274 q 6 -9 13 -1" fill="none" className="stroke-cat-coat-deep" strokeWidth="4" strokeLinecap="round" />
        <path d="M 526 270 q 6 -8 12 0" fill="none" className="stroke-cat-coat-deep" strokeWidth="4" strokeLinecap="round" />
        {/* eyes (closed, content) */}
        <path d="M 498 304 q 8 -9 16 0" fill="none" className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
        <path d="M 528 304 q 8 -9 16 0" fill="none" className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
        {/* nose + mouth */}
        <path d="M 516 318 L 526 318 L 521 324 Z" className="fill-accent" />
        <path d="M 521 324 q -6 7 -12 2 M 521 324 q 6 7 12 2" fill="none" className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
        {/* whiskers */}
        <g className="stroke-ink/60" strokeWidth="2.5" strokeLinecap="round">
          <line x1="492" y1="316" x2="458" y2="308" />
          <line x1="490" y1="324" x2="455" y2="324" />
          <line x1="492" y1="332" x2="458" y2="340" />
          <line x1="550" y1="316" x2="584" y2="308" />
          <line x1="552" y1="324" x2="587" y2="324" />
          <line x1="550" y1="332" x2="584" y2="340" />
        </g>
        {/* blush */}
        <circle cx="496" cy="330" r="7" className="fill-blush" />
        <circle cx="546" cy="330" r="7" className="fill-blush" />
      </g>

      {/* ---------- Floating hearts (animated g carries no transform attr) ---------- */}
      {[
        { x: 300, y: 230, delay: "0s", s: 1 },
        { x: 470, y: 200, delay: "1.3s", s: 0.8 },
        { x: 594, y: 252, delay: "2.5s", s: 0.65 },
      ].map((h) => (
        <g
          key={`${h.x}-${h.y}`}
          className="heart"
          style={{ transformOrigin: `${h.x}px ${h.y}px`, animationDelay: h.delay }}
        >
          <path
            d="M -10 -4 C -10 -8.5, -4 -12.5, 0 -9.5 C 4 -12.5, 10 -8.5, 10 -4 C 10 3, 0 10, 0 10 C 0 10, -10 3, -10 -4 Z"
            className="fill-accent"
            transform={`translate(${h.x} ${h.y}) scale(${h.s})`}
          />
        </g>
      ))}

      {/* ---------- Butterfly ---------- */}
      <g className="floaty">
        <g transform="rotate(-18 258 170)">
          <ellipse cx="258" cy="170" rx="11" ry="15" className="fill-honey-ink wing" />
        </g>
        <g transform="rotate(18 280 170)">
          <ellipse cx="280" cy="170" rx="11" ry="15" className="fill-blush wing" />
        </g>
        <ellipse cx="269" cy="172" rx="4.5" ry="13" className="fill-ink" />
        <path d="M 267 160 q -4 -10 -12 -13 M 271 160 q 4 -10 12 -13" fill="none" className="stroke-ink" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* ---------- Paw prints on the hill (kept clear of the photo card) ---------- */}
      {[
        { x: 430, y: 506, delay: "0.8s", rotate: -16 },
        { x: 520, y: 530, delay: "1.05s", rotate: 8 },
        { x: 610, y: 512, delay: "1.3s", rotate: -6 },
      ].map((p) => (
        <g
          key={p.x}
          className="paw-pop"
          style={{ transformOrigin: `${p.x}px ${p.y}px`, animationDelay: p.delay }}
        >
          <g transform={`translate(${p.x} ${p.y}) rotate(${p.rotate}) translate(-11 -11) scale(1.05)`} className="fill-sage-deep/80">
            <ellipse cx="11" cy="14.5" rx="7.5" ry="6.5" />
            <circle cx="3.5" cy="7" r="3.2" />
            <circle cx="9.5" cy="4" r="3.2" />
            <circle cx="16" cy="4.5" r="3.2" />
            <circle cx="21" cy="9.5" r="3" />
          </g>
        </g>
      ))}
    </svg>
  );
}
