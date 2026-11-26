import { useEffect, useRef, useState } from "react";

const ROAMERS = [
  {
    id: "minifig",
    name: "LEGO Builder",
    preferredPlatformIdx: 0,
    dir: 1,
    speed: 26,
    w: 34,
    h: 44,
    lines: [
      "Hi! Drag me onto any card!",
      "Try shooting hoops in BasketBot!",
      "Built with Lego, Gundam & clean code.",
      "Nice view from up on this brick!",
      "Toggle dark Mindstorms mode up top!",
    ],
  },
  {
    id: "agrobot",
    name: "AgroBot Rover",
    preferredPlatformIdx: 2,
    dir: -1,
    speed: 22,
    w: 44,
    h: 36,
    lines: [
      "Beep boop. Autonomous nav active.",
      "Scanning this block... path clear!",
      "Pick me up and drop me on another card!",
      "Ultrasonic sensors locked on!",
    ],
  },
  {
    id: "roboracer",
    name: "RoboRacer Car",
    preferredPlatformIdx: 4,
    dir: -1,
    speed: 34,
    w: 50,
    h: 32,
    lines: [
      "Class Race Winner coming through!",
      "Jumping to the next brick — full throttle!",
      "Try dropping cones in my sim!",
      "YOLOv11s online. Clear track ahead!",
    ],
  },
];

function MinifigSvg({ walking, airborne }) {
  return (
    <svg
      viewBox="0 0 36 46"
      width="34"
      height="44"
      className={`roamerSvg ${
        airborne ? "roamerAirborne" : walking ? "roamerWalking" : ""
      }`}
      aria-hidden="true"
    >
      <rect x="13.5" y="1.5" width="9" height="3.5" rx="1" fill="#ffcf00" stroke="#171d26" strokeWidth="1.6" />
      <rect x="10.5" y="5" width="15" height="12" rx="3" fill="#ffcf00" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="15" cy="10.5" r="2.2" fill="#ffffff" stroke="#171d26" strokeWidth="1.3" />
      <circle cx="21" cy="10.5" r="2.2" fill="#ffffff" stroke="#171d26" strokeWidth="1.3" />
      <line x1="17.2" y1="10.5" x2="18.8" y2="10.5" stroke="#171d26" strokeWidth="1.3" />
      <circle cx="15.3" cy="10.5" r="0.8" fill="#171d26" />
      <circle cx="21.3" cy="10.5" r="0.8" fill="#171d26" />
      <path d="M15.4 14.3 Q18 16.2 20.6 14.3" fill="none" stroke="#171d26" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 18.5 L26 18.5 L27.5 31 L8.5 31 Z" fill="#006cb7" stroke="#171d26" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="14.5" y="22" width="7" height="5" rx="1" fill="#ffcf00" stroke="#171d26" strokeWidth="1.1" />
      <path d="M9.5 19.5 L5.5 26.5" stroke="#006cb7" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M9.5 19.5 L5.5 26.5" stroke="#171d26" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="5.2" cy="27.5" r="2.2" fill="#ffcf00" stroke="#171d26" strokeWidth="1.3" />
      <path d="M26.5 19.5 L30.5 26.5" stroke="#006cb7" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M26.5 19.5 L30.5 26.5" stroke="#171d26" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="30.8" cy="27.5" r="2.2" fill="#ffcf00" stroke="#171d26" strokeWidth="1.3" />
      <rect x="10.5" y="31" width="6.5" height="12.5" rx="1.2" fill="#1e293b" stroke="#171d26" strokeWidth="1.6" />
      <rect x="19" y="31" width="6.5" height="12.5" rx="1.2" fill="#1e293b" stroke="#171d26" strokeWidth="1.6" />
    </svg>
  );
}

function AgroBotSvg({ walking, airborne }) {
  return (
    <svg
      viewBox="0 0 46 38"
      width="44"
      height="36"
      className={`roamerSvg ${
        airborne ? "roamerAirborne" : walking ? "roamerRolling" : ""
      }`}
      aria-hidden="true"
    >
      <line x1="23" y1="3" x2="23" y2="9" stroke="#171d26" strokeWidth="1.8" />
      <path d="M23 4 C27 1 30 3 28 7 C26 7 24 6 23 4 Z" fill="#22c55e" stroke="#171d26" strokeWidth="1.2" />
      <rect x="12" y="8.5" width="22" height="9" rx="3" fill="#ffffff" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="18" cy="13" r="2.6" fill="#00a3a6" stroke="#171d26" strokeWidth="1.3" />
      <circle cx="28" cy="13" r="2.6" fill="#00a3a6" stroke="#171d26" strokeWidth="1.3" />
      <rect x="7" y="17.5" width="32" height="11" rx="2.5" fill="#ffcf00" stroke="#171d26" strokeWidth="1.7" />
      <circle cx="13" cy="23" r="1.6" fill="#171d26" />
      <circle cx="23" cy="23" r="1.6" fill="#171d26" />
      <circle cx="33" cy="23" r="1.6" fill="#171d26" />
      <circle cx="13.5" cy="30.5" r="5.5" fill="#1e2633" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="13.5" cy="30.5" r="2.1" fill="#e2e8f0" />
      <circle cx="32.5" cy="30.5" r="5.5" fill="#1e2633" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="32.5" cy="30.5" r="2.1" fill="#e2e8f0" />
    </svg>
  );
}

function RoboRacerSvg({ walking, airborne }) {
  return (
    <svg
      viewBox="0 0 54 34"
      width="50"
      height="32"
      className={`roamerSvg ${
        airborne ? "roamerAirborne" : walking ? "roamerRolling" : ""
      }`}
      aria-hidden="true"
    >
      <rect x="22" y="5" width="10" height="5.5" rx="2.5" fill="#006cb7" stroke="#171d26" strokeWidth="1.5" />
      <circle cx="27" cy="7.7" r="1.3" fill="#4cc9f0" />
      <path d="M5 10 L13 10 L11 16 L7 16 Z" fill="#ffcf00" stroke="#171d26" strokeWidth="1.5" strokeLinejoin="round" />
      <path
        d="M8 15 L36 12 L48 18 L48 24 L8 24 Z"
        fill="#e3000b"
        stroke="#171d26"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="14" y="12.5" width="5" height="2.5" rx="0.6" fill="#e3000b" stroke="#171d26" strokeWidth="1.2" />
      <line x1="12" y1="20" x2="44" y2="20" stroke="#ffcf00" strokeWidth="2.2" />
      <circle cx="16" cy="26" r="5.5" fill="#1e2633" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="16" cy="26" r="2.1" fill="#ffcf00" />
      <circle cx="39" cy="26" r="5.5" fill="#1e2633" stroke="#171d26" strokeWidth="1.6" />
      <circle cx="39" cy="26" r="2.1" fill="#ffcf00" />
    </svg>
  );
}

function measurePlatforms(layerEl) {
  if (!layerEl) return [];
  const layerRect = layerEl.getBoundingClientRect();
  const siteEl = layerEl.closest(".Site") || document.body;
  const targets = siteEl.querySelectorAll(
    ".brickCard, .smartHub, .siteFooter"
  );
  const platforms = [];

  targets.forEach((el, idx) => {
    const r = el.getBoundingClientRect();
    if (r.width < 120 || r.height < 20) return;
    platforms.push({
      idx,
      left: r.left - layerRect.left + 22,
      right: r.right - layerRect.left - 22,
      top: r.top - layerRect.top,
      isFooter: el.classList.contains("siteFooter"),
    });
  });

  // Sort top-to-bottom, left-to-right for predictable initial placement
  platforms.sort((a, b) => a.top - b.top || a.left - b.left);
  return platforms;
}

function launchJumpTo(bot, targetPlat) {
  const g = 760;
  const destX =
    targetPlat.left +
    Math.random() * Math.max(20, targetPlat.right - targetPlat.left);
  const destY = targetPlat.top;
  const dx = destX - bot.x;
  const dy = destY - bot.y;

  const dist = Math.hypot(dx, dy);
  const flightT = Math.max(0.45, Math.min(1.05, 0.42 + dist / 620));

  bot.vx = dx / flightT;
  bot.vy = (dy - 0.5 * g * flightT * flightT) / flightT;
  if (bot.vy > -140) bot.vy = -165;
  bot.dir = dx >= 0 ? 1 : -1;
  bot.mode = "air";
  bot.targetPlatformIdx = targetPlat.idx;
}

function tryHopToNearbyPlatform(bot, platforms) {
  if (platforms.length < 2) return false;
  const candidates = platforms.filter((p) => {
    if (p.idx === bot.platformIdx) return false;
    const midX = (p.left + p.right) / 2;
    const dx = Math.abs(midX - bot.x);
    const dy = Math.abs(p.top - bot.y);
    return dx < 620 && dy < 480;
  });
  if (candidates.length === 0) return false;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  launchJumpTo(bot, pick);
  return true;
}

export function LegoRoamers() {
  const [enabled, setEnabled] = useState(true);
  const [speech, setSpeech] = useState({});
  const [hopping, setHopping] = useState({});
  const [facing, setFacing] = useState({
    minifig: 1,
    agrobot: -1,
    roboracer: -1,
  });
  const [motionState, setMotionState] = useState({
    minifig: "walk",
    agrobot: "walk",
    roboracer: "walk",
  });

  const layerRef = useRef(null);
  const nodesRef = useRef({});
  const platformsRef = useRef([]);
  const lineIdxRef = useRef({ minifig: 0, agrobot: 0, roboracer: 0 });
  const timersRef = useRef({});
  const dragRef = useRef(null);
  const justDraggedRef = useRef(false);

  const simRef = useRef(
    ROAMERS.map((r) => ({
      id: r.id,
      x: 160,
      y: 220,
      vx: 0,
      vy: 0,
      dir: r.dir,
      baseSpeed: r.speed,
      mode: "walk", // "walk" | "pause" | "air" | "drag"
      platformIdx: 0,
      targetPlatformIdx: -1,
      pausedUntil: 0,
      nextDecisionAt: 0,
      initialized: false,
      lastReportedMode: "walk",
    }))
  );

  const speak = (id, customText) => {
    const cfg = ROAMERS.find((r) => r.id === id);
    if (!cfg) return;
    const idx = lineIdxRef.current[id] || 0;
    const text = customText || cfg.lines[idx % cfg.lines.length];
    lineIdxRef.current[id] = idx + 1;

    setSpeech((prev) => ({ ...prev, [id]: text }));
    setHopping((prev) => ({ ...prev, [id]: true }));

    clearTimeout(timersRef.current[`hop-${id}`]);
    timersRef.current[`hop-${id}`] = setTimeout(() => {
      setHopping((prev) => ({ ...prev, [id]: false }));
    }, 360);

    clearTimeout(timersRef.current[`talk-${id}`]);
    timersRef.current[`talk-${id}`] = setTimeout(() => {
      setSpeech((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 3600);
  };

  useEffect(() => {
    if (!enabled) return;
    const timers = timersRef.current;

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const refreshPlatforms = () => {
      const measured = measurePlatforms(layerRef.current);
      if (measured.length > 0) platformsRef.current = measured;
    };

    refreshPlatforms();

    // Place each roamer cleanly atop its starting brick card
    const plats = platformsRef.current;
    simRef.current.forEach((bot, i) => {
      if (!bot.initialized) {
        const startPlat =
          plats[Math.min(ROAMERS[i].preferredPlatformIdx, plats.length - 1)] || {
            idx: 0,
            left: 80 + i * 140,
            right: 260 + i * 140,
            top: 220 + i * 180,
          };
        bot.platformIdx = startPlat.idx;
        bot.x =
          startPlat.left +
          (0.28 + (i * 0.23) % 0.5) * Math.max(20, startPlat.right - startPlat.left);
        bot.y = startPlat.top;
        bot.nextDecisionAt = performance.now() + 2600 + i * 1900;
        bot.initialized = true;
      }
      const el = nodesRef.current[bot.id];
      if (el) el.style.transform = `translate3d(${bot.x}px, ${bot.y}px, 0)`;
    });

    window.addEventListener("resize", refreshPlatforms, { passive: true });
    const layoutInterval = setInterval(refreshPlatforms, 2500);

    if (reduced) {
      setMotionState({ minifig: "pause", agrobot: "pause", roboracer: "pause" });
      return () => {
        window.removeEventListener("resize", refreshPlatforms);
        clearInterval(layoutInterval);
        Object.values(timers).forEach(clearTimeout);
      };
    }

    let animId;
    let lastTime = performance.now();
    const g = 760;

    const step = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const platforms = platformsRef.current;
      const siteW = layerRef.current?.clientWidth || window.innerWidth || 1000;
      const siteH = layerRef.current?.clientHeight || 1600;

      let facingDirty = false;
      let modeDirty = false;
      const nextFacing = {};
      const nextMode = {};

      for (const bot of simRef.current) {
        if (bot.mode === "drag") {
          nextFacing[bot.id] = bot.dir;
          nextMode[bot.id] = "air";
          continue;
        }

        if (bot.mode === "air") {
          const prevY = bot.y;
          bot.vy += g * dt;
          bot.x += bot.vx * dt;
          bot.y += bot.vy * dt;

          // Keep inside horizontal page bounds
          if (bot.x < 24) {
            bot.x = 24;
            bot.vx = Math.abs(bot.vx) * 0.5;
            bot.dir = 1;
            facingDirty = true;
          } else if (bot.x > siteW - 24) {
            bot.x = siteW - 24;
            bot.vx = -Math.abs(bot.vx) * 0.5;
            bot.dir = -1;
            facingDirty = true;
          }

          // Land on any platform top crossed while descending
          if (bot.vy > 0 && platforms.length > 0) {
            let landed = null;
            for (const p of platforms) {
              if (
                bot.x >= p.left - 8 &&
                bot.x <= p.right + 8 &&
                prevY <= p.top + 8 &&
                bot.y >= p.top
              ) {
                if (
                  bot.targetPlatformIdx === -1 ||
                  p.idx === bot.targetPlatformIdx ||
                  bot.vy > 180
                ) {
                  landed = p;
                  break;
                }
              }
            }
            if (landed) {
              bot.y = landed.top;
              bot.vx = 0;
              bot.vy = 0;
              bot.platformIdx = landed.idx;
              bot.targetPlatformIdx = -1;
              bot.mode = "pause";
              bot.pausedUntil = now + 900 + Math.random() * 1400;
              bot.nextDecisionAt = now + 3800 + Math.random() * 4500;
            }
          }

          // Safety floor catch at bottom of page
          if (bot.y > siteH - 12) {
            const fallback = platforms[platforms.length - 1];
            bot.y = fallback ? fallback.top : siteH - 12;
            if (fallback) {
              bot.x = Math.max(fallback.left, Math.min(fallback.right, bot.x));
              bot.platformIdx = fallback.idx;
            }
            bot.vx = 0;
            bot.vy = 0;
            bot.targetPlatformIdx = -1;
            bot.mode = "walk";
          }
        } else {
          // Grounded on a brick card platform
          const currentPlat = platforms.find((p) => p.idx === bot.platformIdx);
          if (currentPlat) {
            bot.y = currentPlat.top;

            if (bot.mode === "pause") {
              if (now >= bot.pausedUntil) {
                // Occasionally jump to another card after pausing
                if (Math.random() < 0.34 && tryHopToNearbyPlatform(bot, platforms)) {
                  facingDirty = true;
                } else {
                  bot.mode = "walk";
                }
              }
            } else {
              // Walking along the top edge of this card
              bot.x += bot.dir * bot.baseSpeed * dt;

              if (bot.x <= currentPlat.left) {
                bot.x = currentPlat.left;
                if (Math.random() < 0.45 && tryHopToNearbyPlatform(bot, platforms)) {
                  facingDirty = true;
                } else {
                  bot.dir = 1;
                  facingDirty = true;
                }
              } else if (bot.x >= currentPlat.right) {
                bot.x = currentPlat.right;
                if (Math.random() < 0.45 && tryHopToNearbyPlatform(bot, platforms)) {
                  facingDirty = true;
                } else {
                  bot.dir = -1;
                  facingDirty = true;
                }
              } else if (now > bot.nextDecisionAt) {
                const roll = Math.random();
                if (roll < 0.35) {
                  bot.mode = "pause";
                  bot.pausedUntil = now + 1800 + Math.random() * 2200;
                } else if (roll < 0.65 && tryHopToNearbyPlatform(bot, platforms)) {
                  facingDirty = true;
                } else if (roll < 0.85) {
                  bot.dir *= -1;
                  facingDirty = true;
                }
                bot.nextDecisionAt = now + 4500 + Math.random() * 5200;
              }
            }
          } else if (platforms.length > 0) {
            // Re-anchor if DOM changed
            const first = platforms[0];
            bot.platformIdx = first.idx;
            bot.x = (first.left + first.right) / 2;
            bot.y = first.top;
          }
        }

        const el = nodesRef.current[bot.id];
        if (el) {
          el.style.transform = `translate3d(${bot.x.toFixed(1)}px, ${bot.y.toFixed(1)}px, 0)`;
        }

        nextFacing[bot.id] = bot.dir;
        nextMode[bot.id] = bot.mode;
        if (bot.lastReportedMode !== bot.mode) {
          bot.lastReportedMode = bot.mode;
          modeDirty = true;
        }
      }

      if (facingDirty) setFacing((prev) => ({ ...prev, ...nextFacing }));
      if (modeDirty) setMotionState((prev) => ({ ...prev, ...nextMode }));

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    // Occasional quiet speech line from one bot (never overlapping)
    const ambientTimer = setInterval(() => {
      if (Math.random() < 0.42) {
        const pick = ROAMERS[Math.floor(Math.random() * ROAMERS.length)];
        setSpeech((prev) => {
          if (Object.keys(prev).length > 0) return prev;
          const idx = lineIdxRef.current[pick.id] || 0;
          lineIdxRef.current[pick.id] = idx + 1;
          clearTimeout(timers[`talk-${pick.id}`]);
          timers[`talk-${pick.id}`] = setTimeout(() => {
            setSpeech((cur) => {
              const copy = { ...cur };
              delete copy[pick.id];
              return copy;
            });
          }, 3200);
          return { ...prev, [pick.id]: pick.lines[idx % pick.lines.length] };
        });
      }
    }, 14500);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(ambientTimer);
      clearInterval(layoutInterval);
      window.removeEventListener("resize", refreshPlatforms);
      Object.values(timers).forEach(clearTimeout);
    };
  }, [enabled]);

  // Pointer drag-and-drop OR tap-to-talk
  const handlePointerDown = (e, id) => {
    const bot = simRef.current.find((b) => b.id === id);
    if (!bot || !layerRef.current) return;
    dragRef.current = {
      id,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      moved: false,
      lastX: bot.x,
      lastY: bot.y,
      vx: 0,
      vy: 0,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handlePointerMove = (e, id) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== id || !layerRef.current) return;
    const dist = Math.hypot(
      e.clientX - drag.startClientX,
      e.clientY - drag.startClientY
    );
    if (!drag.moved && dist < 6) return;

    drag.moved = true;
    const bot = simRef.current.find((b) => b.id === id);
    if (!bot) return;

    const layerRect = layerRef.current.getBoundingClientRect();
    const nx = e.clientX - layerRect.left;
    const ny = e.clientY - layerRect.top + 16;

    drag.vx = (nx - drag.lastX) * 14;
    drag.vy = (ny - drag.lastY) * 14;
    drag.lastX = nx;
    drag.lastY = ny;

    bot.mode = "drag";
    bot.x = nx;
    bot.y = ny;
    if (Math.abs(drag.vx) > 20) bot.dir = drag.vx > 0 ? 1 : -1;

    const el = nodesRef.current[id];
    if (el) {
      el.style.transform = `translate3d(${bot.x.toFixed(1)}px, ${bot.y.toFixed(1)}px, 0)`;
    }
  };

  const handlePointerUp = (e, id) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== id) return;
    dragRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch (_) {}

    const bot = simRef.current.find((b) => b.id === id);
    if (!bot) return;

    if (drag.moved) {
      // Drop onto whichever brick card is below!
      justDraggedRef.current = true;
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 60);
      bot.mode = "air";
      bot.targetPlatformIdx = -1;
      bot.vx = Math.max(-260, Math.min(260, drag.vx));
      bot.vy = Math.max(-220, Math.min(120, drag.vy));
      speak(id, "Wheee! Landing on a new block!");
    }
  };

  const handleClick = (id) => {
    if (justDraggedRef.current) return;
    const bot = simRef.current.find((b) => b.id === id);
    if (bot && bot.mode !== "air" && bot.mode !== "drag") {
      bot.mode = "pause";
      bot.pausedUntil = performance.now() + 1800;
    }
    speak(id);
  };

  return (
    <>
      <div
        ref={layerRef}
        className="roamerLayer"
        aria-label="Interactive mini LEGO robotics characters"
      >
        {enabled &&
          ROAMERS.map((r) => (
            <div
              key={r.id}
              ref={(el) => {
                nodesRef.current[r.id] = el;
              }}
              className={`roamerActor ${r.id === "agrobot" ? "roamerHideSm" : ""}`}
            >
              {speech[r.id] && (
                <div className="roamerBubble" role="status" aria-live="polite">
                  {speech[r.id]}
                </div>
              )}

              <button
                type="button"
                className={`roamerBtn ${hopping[r.id] ? "roamerHop" : ""}`}
                onClick={() => handleClick(r.id)}
                onPointerDown={(e) => handlePointerDown(e, r.id)}
                onPointerMove={(e) => handlePointerMove(e, r.id)}
                onPointerUp={(e) => handlePointerUp(e, r.id)}
                onPointerCancel={(e) => handlePointerUp(e, r.id)}
                aria-label={`Interact with ${r.name}`}
                title={`Click ${r.name} to chat, or drag onto another block`}
              >
                <span
                  className="roamerFlip"
                  style={{
                    transform: facing[r.id] < 0 ? "scaleX(-1)" : "scaleX(1)",
                  }}
                >
                  {r.id === "minifig" && (
                    <MinifigSvg
                      walking={motionState.minifig === "walk"}
                      airborne={motionState.minifig === "air"}
                    />
                  )}
                  {r.id === "agrobot" && (
                    <AgroBotSvg
                      walking={motionState.agrobot === "walk"}
                      airborne={motionState.agrobot === "air"}
                    />
                  )}
                  {r.id === "roboracer" && (
                    <RoboRacerSvg
                      walking={motionState.roboracer === "walk"}
                      airborne={motionState.roboracer === "air"}
                    />
                  )}
                </span>
              </button>
            </div>
          ))}
      </div>

      <button
        type="button"
        className="roamerToggle"
        onClick={() => setEnabled((v) => !v)}
        aria-pressed={enabled}
        title={enabled ? "Hide roaming LEGO bots" : "Show roaming LEGO bots"}
      >
        <span className={`roamerToggleDot ${enabled ? "on" : ""}`} />
        Bots {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}
