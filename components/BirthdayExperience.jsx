"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────
   EDIT ME! ✏️
   These are the slides Sarah will see, in order.
   Change any caption or title to make it more personal —
   inside jokes, names, places, dates… anything you like.
   ───────────────────────────────────────────────────────────── */
const SLIDES = [
  {
    src: "/photos/photo-2.jpeg",
    title: "Where it all began",
    caption:
      "Long before I knew how lucky I was to have you, Di — there was that same smile, lighting up even the oldest photographs.",
  },
  {
    src: "/photos/photo-1.jpeg",
    title: "Golden days",
    caption:
      "Some pictures fade, but the love in them never does. Look how far this family has come — together, always.",
  },
  {
    src: "/photos/photo-5.jpeg",
    title: "Home is a person",
    caption:
      "The warmest place in the world has never been a house. It's wherever we're squeezed together, laughing like this.",
  },
  {
    src: "/photos/photo-4.jpeg",
    title: "Partners in crime",
    caption:
      "Every adventure, every road trip, every ridiculous selfie — none of it would be half as fun without you in the frame.",
  },
  {
    src: "/photos/photo-3.jpeg",
    title: "The silly ones",
    caption:
      "Because growing up doesn't mean we ever stopped being kids at heart. Some things never change — thank goodness.",
  },
  {
    src: "/photos/photo-6.jpeg",
    title: "New little joys",
    caption:
      "And the story keeps growing — tiny feet, new laughter, more love. The best chapters are still being written.",
  },
  {
    src: "/photos/photo-7.jpeg",
    title: "Always by your side",
    caption:
      "Wherever life takes us, however far apart we are — I'm always just one call away, Di. Forever your family, forever your biggest fan.",
  },
];

const FINALE = {
  heading: "Happy Birthday, Sarah Di 🎂",
  lines: [
    "Today is all about you, Di — the heart of our family,",
    "the keeper of our memories, the reason so many of these photos exist.",
    "May this year bring you all the love you so freely give to everyone else.",
    "I love you more than words (or websites) can say. 💖",
  ],
  signoff: "— with all my love, your little sibling",
};
/* ───────────────────────── end of edit zone ───────────────── */

// Deterministic pseudo-random helper (avoids hydration mismatches)
const rand = (i, salt, max, min = 0) =>
  min + (((i * 2654435761 + salt * 40503) >>> 8) % 1000) / 1000 * (max - min);

function FloatingHearts({ count = 14 }) {
  return (
    <div className="hearts" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${rand(i, 1, 100)}%`,
            animationDelay: `${rand(i, 2, 12)}s`,
            animationDuration: `${rand(i, 3, 22, 12)}s`,
            fontSize: `${rand(i, 4, 26, 14)}px`,
            opacity: rand(i, 5, 0.7, 0.35),
          }}
        >
          {["💕", "💖", "💗", "🩷", "✨", "💛", "🌸"][i % 7]}
        </span>
      ))}
    </div>
  );
}

function Confetti({ count = 60 }) {
  const colors = ["#ff6b9d", "#feca57", "#ff9ff3", "#54a0ff", "#5CE1A4", "#ff7f50"];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${rand(i, 11, 100)}%`,
            background: colors[i % colors.length],
            animationDelay: `${rand(i, 12, 4)}s`,
            animationDuration: `${rand(i, 13, 7, 4)}s`,
            width: `${rand(i, 14, 12, 6)}px`,
            height: `${rand(i, 15, 16, 8)}px`,
            borderRadius: i % 3 === 0 ? "50%" : "2px",
          }}
        />
      ))}
    </div>
  );
}

export default function BirthdayExperience() {
  const [stage, setStage] = useState("cover"); // cover | slides | finale
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);

  const isLast = index === SLIDES.length - 1;

  const next = useCallback(() => {
    if (isLast) {
      setStage("finale");
    } else {
      setIndex((i) => i + 1);
    }
  }, [isLast]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  useEffect(() => {
    if (stage !== "slides") return;
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, next, prev]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (dx < -40) next();
    if (dx > 40) prev();
    touchX.current = null;
  };

  const replay = () => {
    setIndex(0);
    setStage("cover");
  };

  /* ── Cover ─────────────────────────────────────────────── */
  if (stage === "cover") {
    return (
      <main className="scene">
        <FloatingHearts />
        <div className="cover">
          <div className="cover-badge">🎂 It&apos;s your special day 🎂</div>
          <h1 className="cover-title">
            Happy Birthday,
            <br />
            <span className="cover-name">Sarah Di</span>
          </h1>
          <p className="cover-sub">
            Your little sibling made this just for you.
            <br />
            Inside are a few memories… and a lot of love.
          </p>
          <button className="open-btn" onClick={() => setStage("slides")}>
            💌 Open your surprise
          </button>
        </div>
      </main>
    );
  }

  /* ── Finale ────────────────────────────────────────────── */
  if (stage === "finale") {
    return (
      <main className="scene">
        <Confetti />
        <FloatingHearts count={10} />
        <div className="finale">
          <div className="finale-cake">🎉🎂🎉</div>
          <h1 className="finale-title">{FINALE.heading}</h1>
          <div className="finale-letter">
            {FINALE.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
            <p className="finale-signoff">{FINALE.signoff}</p>
          </div>
          <button className="replay-btn" onClick={replay}>
            ↺ Watch it again
          </button>
        </div>
      </main>
    );
  }

  /* ── Slides ────────────────────────────────────────────── */
  const slide = SLIDES[index];
  return (
    <main className="scene" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <FloatingHearts count={8} />
      <div className="slideshow">
        <div className="polaroid" key={index}>
          <div className="photo-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.title} className="photo" />
          </div>
          <div className="polaroid-text">
            <h2 className="slide-title">{slide.title}</h2>
            <p className="slide-caption">{slide.caption}</p>
          </div>
        </div>

        <div className="controls">
          <button
            className="nav-btn"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous photo"
          >
            ←
          </button>
          <div className="dots">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>
          <button className="nav-btn primary" onClick={next} aria-label="Next">
            {isLast ? "🎁" : "→"}
          </button>
        </div>
        <p className="hint">
          {isLast
            ? "One more thing… tap the gift 🎁"
            : "swipe or tap the arrows to keep going"}
        </p>
      </div>
    </main>
  );
}
