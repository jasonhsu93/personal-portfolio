import { useEffect, useRef, useState, useCallback } from "react";

const MODES = [
  { id: "basketbot", label: "BasketBot" },
  { id: "lidar", label: "LiDAR Tree" },
  { id: "roboracer", label: "RoboRacer" },
];

/* ============================================================================
   1. BASKETBOT — Playable OpenCV + TensorFlow CNN Basketball Court
   ============================================================================ */
function BasketBotCanvas({ theme, cvOverlay, resetSignal, shootSignal, onStatus }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const cvRef = useRef(cvOverlay);
  cvRef.current = cvOverlay;
  const onStatusRef = useRef(onStatus);
  onStatusRef.current = onStatus;

  const stateRef = useRef({
    W: 600,
    H: 480,
    hoopX: 486,
    hoopY: 186,
    rimLeft: 454,
    rimRight: 518,
    boardX: 528,
    boardTop: 112,
    boardBottom: 212,
    floorY: 444,
    score: 0,
    streak: 0,
    shots: 0,
    makes: 0,
    ball: {
      x: 132,
      y: 344,
      vx: 0,
      vy: 0,
      r: 18,
      rot: 0,
      vrot: 0,
      flying: false,
      scoredThisShot: false,
      passedAboveRim: false,
      shotOriginX: 132,
      trail: [],
    },
    drag: { active: false, startX: 0, startY: 0, curX: 0, curY: 0 },
    netShake: 0,
    netFlash: 0,
    popup: null,
    latencyMs: 11.8,
    frameCount: 0,
  });

  const resetBall = useCallback((randomSpot = false) => {
    const s = stateRef.current;
    const spots = [
      { x: 116, y: 346 },
      { x: 164, y: 360 },
      { x: 218, y: 334 },
      { x: 96, y: 312 },
      { x: 262, y: 358 },
    ];
    const spot = randomSpot
      ? spots[Math.floor(Math.random() * spots.length)]
      : { x: 132, y: 344 };
    s.ball = {
      x: spot.x,
      y: spot.y,
      vx: 0,
      vy: 0,
      r: 18,
      rot: 0,
      vrot: 0,
      flying: false,
      scoredThisShot: false,
      passedAboveRim: false,
      shotOriginX: spot.x,
      trail: [],
    };
  }, []);

  const launchShot = useCallback((vx, vy) => {
    const s = stateRef.current;
    const b = s.ball;
    b.vx = vx;
    b.vy = vy;
    b.vrot = vx * 0.018;
    b.flying = true;
    b.scoredThisShot = false;
    b.passedAboveRim = false;
    b.shotOriginX = b.x;
    b.trail = [];
    s.shots += 1;
    onStatusRef.current?.({
      score: s.score,
      streak: s.streak,
      fg: s.shots ? Math.round((s.makes / s.shots) * 100) : 0,
      banner: "OPENCV TRACKING · SHOT IN FLIGHT",
    });
  }, []);

  const fireAutoShot = useCallback(
    (perfect = false) => {
      const s = stateRef.current;
      if (s.ball.flying) resetBall(true);
      const b = s.ball;
      const g = 0.42;
      const targetX = s.hoopX + (perfect ? 0 : (Math.random() - 0.5) * 14);
      const targetY = s.hoopY - 4;
      const frames = 50 + Math.max(0, (220 - b.x) * 0.08);
      const vx = (targetX - b.x) / frames;
      const vy = (targetY - b.y - 0.5 * g * frames * frames) / frames;
      launchShot(vx, vy);
    },
    [launchShot, resetBall]
  );

  // External Shoot button trigger
  useEffect(() => {
    if (shootSignal > 0) fireAutoShot(false);
  }, [shootSignal, fireAutoShot]);

  // External Reset button trigger
  useEffect(() => {
    if (resetSignal > 0) {
      const s = stateRef.current;
      s.score = 0;
      s.streak = 0;
      s.shots = 0;
      s.makes = 0;
      s.popup = null;
      resetBall(false);
      onStatusRef.current?.({
        score: 0,
        streak: 0,
        fg: 0,
        banner: 'VOSK CMD · "reset score"',
      });
    }
  }, [resetSignal, resetBall]);

  // Gentle opening swish shortly after load (respects reduced motion)
  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const t = setTimeout(() => {
      if (!stateRef.current.ball.flying && stateRef.current.shots === 0) {
        fireAutoShot(true);
      }
    }, 600);
    return () => clearTimeout(t);
  }, [fireAutoShot]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId;
    const g = 0.42;

    const collidePoint = (ball, px, py, restitution = 0.58) => {
      const dx = ball.x - px;
      const dy = ball.y - py;
      const dist = Math.hypot(dx, dy);
      const minDist = ball.r + 3.5;
      if (dist < minDist && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;
        ball.x = px + nx * minDist;
        ball.y = py + ny * minDist;
        const vn = ball.vx * nx + ball.vy * ny;
        if (vn < 0) {
          ball.vx -= (1 + restitution) * vn * nx;
          ball.vy -= (1 + restitution) * vn * ny;
          ball.vrot = ball.vx * 0.025;
        }
      }
    };

    const tick = () => {
      const s = stateRef.current;
      const { W, H, floorY, ball: b } = s;
      const isDark = themeRef.current === "dark";
      s.frameCount++;

      if (s.frameCount % 20 === 0) {
        s.latencyMs = +(10.6 + Math.random() * 4.1).toFixed(1);
      }
      if (s.netShake > 0) s.netShake = Math.max(0, s.netShake - 0.038);
      if (s.netFlash > 0) s.netFlash = Math.max(0, s.netFlash - 0.022);
      if (s.popup) {
        s.popup.y -= 0.75;
        s.popup.life -= 0.018;
        if (s.popup.life <= 0) s.popup = null;
      }

      if (b.flying) {
        const prevY = b.y;
        b.vy += g;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vrot;

        if (s.frameCount % 2 === 0) {
          b.trail.push({ x: b.x, y: b.y });
          if (b.trail.length > 28) b.trail.shift();
        }

        // Backboard bounce
        if (
          b.x + b.r > s.boardX &&
          b.x - b.r < s.boardX + 10 &&
          b.y + b.r > s.boardTop &&
          b.y - b.r < s.boardBottom &&
          b.vx > 0
        ) {
          b.x = s.boardX - b.r;
          b.vx = -b.vx * 0.66;
          b.vy *= 0.92;
        }

        // Rim bounces
        collidePoint(b, s.rimLeft, s.hoopY, 0.56);
        collidePoint(b, s.rimRight, s.hoopY, 0.56);

        if (b.y < s.hoopY - 8) b.passedAboveRim = true;

        // Swish / Make detection
        if (
          !b.scoredThisShot &&
          b.passedAboveRim &&
          b.vy > 0 &&
          prevY <= s.hoopY + 6 &&
          b.y > s.hoopY + 6 &&
          b.x > s.rimLeft + 4 &&
          b.x < s.rimRight - 4
        ) {
          b.scoredThisShot = true;
          b.vx *= 0.36;
          b.vy *= 0.58;
          s.netShake = 1;
          s.netFlash = 1;
          const pts = b.shotOriginX < 185 ? 3 : 2;
          s.score += pts;
          s.makes += 1;
          s.streak += 1;
          s.popup = {
            text: pts === 3 ? "+3 SWISH" : "+2 BUCKET",
            x: s.hoopX - 6,
            y: s.hoopY - 26,
            life: 1,
          };
          onStatusRef.current?.({
            score: s.score,
            streak: s.streak,
            fg: Math.round((s.makes / s.shots) * 100),
            banner:
              pts === 3
                ? "CNN NET DETECT · 3-PT SWISH (+3)"
                : "CNN NET DETECT · BUCKET (+2)",
          });
        }

        // Floor bounce
        if (b.y + b.r > floorY) {
          b.y = floorY - b.r;
          b.vy = -b.vy * 0.52;
          b.vx *= 0.82;
          b.vrot = b.vx * 0.03;
          if (Math.abs(b.vy) < 1.25) {
            if (!b.scoredThisShot) {
              s.streak = 0;
              onStatusRef.current?.({
                score: s.score,
                streak: 0,
                fg: s.shots ? Math.round((s.makes / s.shots) * 100) : 0,
                banner: "VOSK READY · DRAG OR SHOOT AGAIN",
              });
            }
            resetBall(true);
          }
        }

        if (b.x < -60 || b.x > W + 60 || b.y > H + 60) {
          if (!b.scoredThisShot) s.streak = 0;
          resetBall(true);
        }
      }

      // === RENDER ===
      ctx.clearRect(0, 0, W, H);
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      if (isDark) {
        bgGrad.addColorStop(0, "#0b1828");
        bgGrad.addColorStop(1, "#122840");
      } else {
        bgGrad.addColorStop(0, "#f2f8ff");
        bgGrad.addColorStop(1, "#e5f0fc");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Subtle architectural blueprint grid
      ctx.strokeStyle = isDark
        ? "rgba(125, 195, 245, 0.075)"
        : "rgba(37, 99, 150, 0.08)";
      ctx.lineWidth = 1;
      for (let gx = 40; gx < W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, floorY);
        ctx.stroke();
      }
      for (let gy = 40; gy < floorY; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Floor baseline
      ctx.strokeStyle = isDark
        ? "rgba(255, 255, 255, 0.2)"
        : "rgba(15, 35, 58, 0.2)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(20, floorY);
      ctx.lineTo(W - 20, floorY);
      ctx.stroke();

      // 3PT / 2PT markers
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(185, floorY);
      ctx.lineTo(185, floorY + 12);
      ctx.stroke();

      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.45)" : "rgba(15, 35, 58, 0.52)";
      ctx.fillText("3PT RANGE", 112, floorY + 20);
      ctx.fillText("2PT PAINT", 275, floorY + 20);

      // Stanchion & Backboard
      ctx.strokeStyle = isDark ? "#334155" : "#94a3b8";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(564, floorY);
      ctx.lineTo(564, 158);
      ctx.lineTo(s.boardX + 4, 158);
      ctx.stroke();

      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(30, 64, 102, 0.08)";
      ctx.strokeStyle = isDark ? "#cbd5e1" : "#334155";
      ctx.lineWidth = 2.5;
      ctx.fillRect(s.boardX, s.boardTop, 8, s.boardBottom - s.boardTop);
      ctx.strokeRect(s.boardX, s.boardTop, 8, s.boardBottom - s.boardTop);

      // Swaying net
      const sway = Math.sin(s.frameCount * 0.45) * s.netShake * 10;
      const greenNet = isDark ? "74, 222, 128" : "22, 163, 74";
      ctx.strokeStyle =
        s.netFlash > 0.08
          ? `rgba(${greenNet}, ${0.65 + s.netFlash * 0.35})`
          : isDark
            ? "rgba(226, 232, 240, 0.55)"
            : "rgba(30, 41, 59, 0.45)";
      ctx.lineWidth = 1.4;
      const netH = 48;
      for (let i = 0; i <= 6; i++) {
        const tx = s.rimLeft + (i / 6) * (s.rimRight - s.rimLeft);
        const bx =
          s.rimLeft + 10 + (i / 6) * (s.rimRight - s.rimLeft - 20) + sway;
        ctx.beginPath();
        ctx.moveTo(tx, s.hoopY);
        ctx.lineTo(bx, s.hoopY + netH);
        ctx.stroke();
      }
      for (let row = 1; row <= 3; row++) {
        const t = row / 3.4;
        const y = s.hoopY + netH * t;
        ctx.beginPath();
        ctx.moveTo(s.rimLeft + 10 * t + sway * t, y);
        ctx.lineTo(s.rimRight - 10 * t + sway * t, y);
        ctx.stroke();
      }

      // Rim
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.rimLeft, s.hoopY);
      ctx.lineTo(s.rimRight, s.hoopY);
      ctx.stroke();

      // OpenCV trajectory trail
      const accentCyan = isDark ? "#38bdf8" : "#0284c7";
      const accentGreen = isDark ? "#4ade80" : "#16a34a";

      if (cvRef.current && b.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = isDark
          ? "rgba(56, 189, 248, 0.65)"
          : "rgba(2, 132, 199, 0.55)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        b.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
        ctx.restore();
      }

      // Slingshot aim preview
      if (s.drag.active && !b.flying) {
        const dx = s.drag.startX - s.drag.curX;
        const dy = s.drag.startY - s.drag.curY;
        const vx = Math.max(-16, Math.min(18, dx * 0.14));
        const vy = Math.max(-20, Math.min(-3, dy * 0.15));
        for (let step = 1; step <= 18; step++) {
          const t = step * 2.4;
          const px = b.x + vx * t;
          const py = b.y + vy * t + 0.5 * g * t * t;
          if (py > floorY || px > W) break;
          ctx.fillStyle = isDark
            ? `rgba(56, 189, 248, ${1 - step / 20})`
            : `rgba(2, 132, 199, ${1 - step / 20})`;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(2, 4.2 - step * 0.15), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Basketball
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      const ballGrad = ctx.createRadialGradient(-5, -5, 2, 0, 0, b.r);
      ballGrad.addColorStop(0, "#ffa559");
      ballGrad.addColorStop(0.68, "#f06a26");
      ballGrad.addColorStop(1, "#ad3e0f");
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#3a1808";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-b.r, 0);
      ctx.lineTo(b.r, 0);
      ctx.moveTo(0, -b.r);
      ctx.lineTo(0, b.r);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-b.r * 0.72, 0, b.r * 0.72, -Math.PI * 0.36, Math.PI * 0.36);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.r * 0.72, 0, b.r * 0.72, Math.PI * 0.64, Math.PI * 1.36);
      ctx.stroke();
      ctx.restore();

      // OpenCV & TensorFlow CNN HUD Overlays
      if (cvRef.current) {
        const netActive = s.netFlash > 0.05;
        ctx.strokeStyle = netActive
          ? accentGreen
          : isDark
            ? "rgba(148, 163, 184, 0.55)"
            : "rgba(51, 65, 85, 0.4)";
        ctx.lineWidth = netActive ? 2 : 1.2;
        ctx.setLineDash(netActive ? [] : [5, 4]);
        ctx.strokeRect(s.rimLeft - 8, s.hoopY - 10, 80, 66);
        ctx.setLineDash([]);

        ctx.fillStyle = netActive
          ? accentGreen
          : isDark
            ? "#94a3b8"
            : "#475569";
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(
          netActive ? "CNN_NET: SWISH 0.97" : "CNN_NET: WATCHING",
          s.rimLeft - 24,
          s.hoopY - 17
        );

        // Ball corner-bracket bounding box
        const pad = b.r + 7;
        const bx = b.x - pad;
        const by = b.y - pad;
        const bw = pad * 2;
        const cl = 8;
        ctx.strokeStyle = accentCyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by + cl);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx + cl, by);
        ctx.moveTo(bx + bw - cl, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw, by + cl);
        ctx.moveTo(bx, by + bw - cl);
        ctx.lineTo(bx, by + bw);
        ctx.lineTo(bx + cl, by + bw);
        ctx.moveTo(bx + bw - cl, by + bw);
        ctx.lineTo(bx + bw, by + bw);
        ctx.lineTo(bx + bw, by + bw - cl);
        ctx.stroke();

        const label = `BALL 0.98 (${Math.round(b.x)},${Math.round(b.y)})`;
        const tw = ctx.measureText(label).width;
        const lx = Math.max(12, Math.min(W - tw - 16, bx));
        const ly = Math.max(28, by - 9);
        ctx.fillStyle = isDark ? "rgba(5, 7, 11, 0.85)" : "rgba(255, 255, 255, 0.9)";
        ctx.fillRect(lx - 4, ly - 11, tw + 8, 14);
        ctx.fillStyle = accentCyan;
        ctx.fillText(label, lx, ly - 1);

        // Telemetry pill top-left
        ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.05)";
        ctx.fillRect(16, 16, 214, 24);
        ctx.fillStyle = accentGreen;
        ctx.beginPath();
        ctx.arc(28, 28, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isDark ? "#cbd5e1" : "#334155";
        ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillText(`OPENCV LIVE · ${s.latencyMs}ms · 60FPS`, 38, 31.5);
      }

      if (s.popup) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.popup.life);
        ctx.fillStyle = accentGreen;
        ctx.font = '700 16px Centra, -apple-system, sans-serif';
        ctx.textAlign = "center";
        ctx.fillText(s.popup.text, s.popup.x, s.popup.y);
        ctx.restore();
      }

      if (!b.flying && !s.drag.active) {
        ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.55)" : "rgba(15, 23, 42, 0.55)";
        ctx.font = '500 11px Centra, -apple-system, sans-serif';
        ctx.fillText("↖ drag back & release", b.x - 24, b.y + 42);
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [resetBall]);

  const toLogical = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 600,
      y: ((e.clientY - rect.top) / rect.height) * 480,
    };
  };

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={480}
      className="stageCanvas stageCanvasGrab"
      onPointerDown={(e) => {
        const s = stateRef.current;
        if (s.ball.flying) resetBall(false);
        const pos = toLogical(e);
        s.drag = { active: true, startX: pos.x, startY: pos.y, curX: pos.x, curY: pos.y };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const s = stateRef.current;
        if (!s.drag.active) return;
        const pos = toLogical(e);
        s.drag.curX = pos.x;
        s.drag.curY = pos.y;
      }}
      onPointerUp={(e) => {
        const s = stateRef.current;
        if (!s.drag.active) return;
        const dx = s.drag.startX - s.drag.curX;
        const dy = s.drag.startY - s.drag.curY;
        s.drag.active = false;
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (_) {}
        if (Math.hypot(dx, dy) < 12) {
          fireAutoShot(false);
          return;
        }
        launchShot(
          Math.max(-16, Math.min(18, dx * 0.14)),
          Math.max(-20, Math.min(-3, dy * 0.15))
        );
      }}
      onPointerCancel={() => {
        stateRef.current.drag.active = false;
      }}
      aria-label="Interactive BasketBot computer vision basketball court"
    />
  );
}

/* ============================================================================
   2. LIDAR TREE — Interactive 3D Point-Cloud Trunk Isolator (Korotu R&D)
   ============================================================================ */
function LidarTreeCanvas({ theme, filterStrength, autoSpin }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const filterRef = useRef(filterStrength);
  filterRef.current = filterStrength;
  const spinRef = useRef(autoSpin);
  spinRef.current = autoSpin;

  const camRef = useRef({ yaw: 0.45, pitch: 0.15, dragging: false, lastX: 0, lastY: 0 });

  const pointsRef = useRef(null);
  if (!pointsRef.current) {
    const pts = [];
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let i = 0; i < 480; i++) {
      const a = rand() * Math.PI * 2;
      const y = (rand() - 0.5) * 2.5;
      const r = 0.44 + (rand() - 0.5) * 0.045;
      pts.push({
        x: Math.cos(a) * r,
        y,
        z: Math.sin(a) * r,
        isTrunk: true,
        noiseScore: rand() * 0.22,
      });
    }
    for (let i = 0; i < 500; i++) {
      const a = rand() * Math.PI * 2;
      const d = 0.65 + rand() * 1.55;
      const y = (rand() - 0.5) * 2.6;
      pts.push({
        x: Math.cos(a) * d,
        y,
        z: Math.sin(a) * d,
        isTrunk: false,
        noiseScore: 0.2 + rand() * 0.8,
      });
    }
    pointsRef.current = pts;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId;

    const tick = () => {
      const W = 600;
      const H = 480;
      const cam = camRef.current;
      const filt = filterRef.current / 100;
      const isDark = themeRef.current === "dark";

      if (spinRef.current && !cam.dragging) cam.yaw += 0.006;

      ctx.clearRect(0, 0, W, H);
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      if (isDark) {
        bgGrad.addColorStop(0, "#0b1828");
        bgGrad.addColorStop(1, "#122840");
      } else {
        bgGrad.addColorStop(0, "#f2f8ff");
        bgGrad.addColorStop(1, "#e5f0fc");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      const cosY = Math.cos(cam.yaw);
      const sinY = Math.sin(cam.yaw);
      const cosP = Math.cos(cam.pitch);
      const sinP = Math.sin(cam.pitch);

      const project = (p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosP - z1 * sinP;
        const z2 = p.y * sinP + z1 * cosP;
        const depth = 3.7 + z2;
        const scale = 380 / depth;
        return { sx: W * 0.5 + x1 * scale, sy: H * 0.52 + y2 * scale, depth, scale };
      };

      const projected = pointsRef.current
        .map((p) => ({ ...p, ...project(p) }))
        .sort((a, b) => b.depth - a.depth);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const filteredOut = !p.isTrunk && p.noiseScore > 1 - filt * 0.92;
        if (filteredOut) {
          ctx.fillStyle = isDark
            ? "rgba(248, 113, 113, 0.14)"
            : "rgba(220, 38, 38, 0.12)";
          ctx.fillRect(p.sx, p.sy, 2, 2);
          continue;
        }
        const alpha = Math.max(0.28, Math.min(0.95, 1.4 - p.depth * 0.22));
        if (p.isTrunk) {
          ctx.fillStyle =
            filt > 0.55
              ? isDark
                ? `rgba(52, 211, 153, ${alpha})`
                : `rgba(5, 150, 105, ${alpha})`
              : isDark
                ? `rgba(56, 189, 248, ${alpha})`
                : `rgba(2, 132, 199, ${alpha})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(251, 191, 36, ${alpha * 0.65})`
            : `rgba(217, 119, 6, ${alpha * 0.6})`;
        }
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(1.7, p.scale * 0.021), 0, Math.PI * 2);
        ctx.fill();
      }

      if (filt >= 0.45) {
        const ringAlpha = Math.min(1, (filt - 0.45) * 2.2);
        const cyan = isDark ? `rgba(56, 189, 248, ${ringAlpha})` : `rgba(2, 132, 199, ${ringAlpha})`;
        const green = isDark ? `rgba(52, 211, 153, ${ringAlpha})` : `rgba(5, 150, 105, ${ringAlpha})`;

        ctx.strokeStyle = cyan;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let a = 0; a <= 48; a++) {
          const theta = (a / 48) * Math.PI * 2;
          const pr = project({ x: Math.cos(theta) * 0.46, y: 0, z: Math.sin(theta) * 0.46 });
          if (a === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.stroke();

        const edge = project({ x: 0.47, y: 0, z: 0 });
        ctx.strokeStyle = green;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(edge.sx, edge.sy);
        ctx.lineTo(edge.sx + 48, edge.sy - 26);
        ctx.lineTo(edge.sx + 148, edge.sy - 26);
        ctx.stroke();
        ctx.fillStyle = green;
        ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
        const estDbh = (38.4 + (1 - filt) * 9.2).toFixed(1);
        ctx.fillText(`DBH ${estDbh} cm`, edge.sx + 54, edge.sy - 32);
      }

      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.05)";
      ctx.fillRect(16, 16, 248, 24);
      ctx.fillStyle = isDark ? "#34d399" : "#059669";
      ctx.beginPath();
      ctx.arc(28, 28, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? "#cbd5e1" : "#334155";
      ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText("ARKIT LIDAR · 49,000 PTS · 84ms", 38, 31.5);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={480}
      className="stageCanvas stageCanvasGrab"
      onPointerDown={(e) => {
        camRef.current.dragging = true;
        camRef.current.lastX = e.clientX;
        camRef.current.lastY = e.clientY;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!camRef.current.dragging) return;
        const dx = e.clientX - camRef.current.lastX;
        const dy = e.clientY - camRef.current.lastY;
        camRef.current.yaw += dx * 0.01;
        camRef.current.pitch = Math.max(-0.7, Math.min(0.7, camRef.current.pitch + dy * 0.008));
        camRef.current.lastX = e.clientX;
        camRef.current.lastY = e.clientY;
      }}
      onPointerUp={(e) => {
        camRef.current.dragging = false;
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }}
      aria-label="Interactive 3D LiDAR tree trunk point cloud"
    />
  );
}

/* ============================================================================
   3. ROBORACER — Interactive ROS2 LiDAR Gap-Follower + YOLOv11s Simulator
   ============================================================================ */
function RoboRacerCanvas({ theme, dropSignal, clearSignal, onTelemetry }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const onTelRef = useRef(onTelemetry);
  onTelRef.current = onTelemetry;

  const simRef = useRef({
    cx: 300,
    cy: 245,
    rx: 205,
    ry: 132,
    trackHalf: 44,
    angle: 0,
    laneOffset: 0,
    targetOffset: 0,
    speed: 0.019,
    cones: [
      { angle: 1.15, offset: -0.36 },
      { angle: 4.15, offset: 0.36 },
    ],
    signs: [
      { angle: 2.35, label: "YIELD 0.91", color: "#f59e0b" },
      { angle: 5.35, label: "SPEED 30 · 0.89", color: "#38bdf8" },
    ],
  });

  useEffect(() => {
    if (dropSignal > 0) {
      const s = simRef.current;
      const a = (s.angle + 1.05) % (Math.PI * 2);
      const off = Math.random() > 0.5 ? 0.42 : -0.42;
      s.cones = [...s.cones.slice(-4), { angle: a, offset: off }];
    }
  }, [dropSignal]);

  useEffect(() => {
    if (clearSignal > 0) {
      simRef.current.cones = [];
    }
  }, [clearSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId;
    let frame = 0;

    const ptOnTrack = (a, off) => {
      const s = simRef.current;
      const rScale = s.trackHalf * 0.72 * off;
      return {
        x: s.cx + Math.cos(a) * (s.rx + rScale),
        y: s.cy + Math.sin(a) * (s.ry + rScale),
      };
    };

    const tick = () => {
      frame++;
      const s = simRef.current;
      const W = 600;
      const H = 480;
      const isDark = themeRef.current === "dark";

      let desiredOffset = 0;
      let obstacleNear = false;
      for (const cone of s.cones) {
        let diff = cone.angle - s.angle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        if (diff > 0 && diff < 0.75) {
          obstacleNear = true;
          desiredOffset = cone.offset > 0 ? -0.58 : 0.58;
          break;
        }
      }

      let activeSign = null;
      for (const sign of s.signs) {
        let diff = sign.angle - s.angle;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;
        if (diff > -0.15 && diff < 0.55) {
          activeSign = sign;
          break;
        }
      }

      s.targetOffset += (desiredOffset - s.targetOffset) * 0.08;
      s.laneOffset += (s.targetOffset - s.laneOffset) * 0.1;
      const targetSpeed = activeSign?.label.startsWith("YIELD")
        ? 0.013
        : obstacleNear
          ? 0.0155
          : 0.022;
      s.speed += (targetSpeed - s.speed) * 0.08;
      s.angle = (s.angle + s.speed) % (Math.PI * 2);

      if (frame % 14 === 0) {
        onTelRef.current?.({
          speed: Math.round(s.speed * 1180),
          cones: s.cones.length,
          status: activeSign
            ? `YOLO: ${activeSign.label}`
            : obstacleNear
              ? "LIDAR: GAP-FOLLOW AVOID"
              : "AUTONOMOUS CRUISE",
        });
      }

      ctx.clearRect(0, 0, W, H);
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      if (isDark) {
        bgGrad.addColorStop(0, "#0b1828");
        bgGrad.addColorStop(1, "#122840");
      } else {
        bgGrad.addColorStop(0, "#f2f8ff");
        bgGrad.addColorStop(1, "#e5f0fc");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Track
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(s.cx, s.cy, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.07)";
      ctx.lineWidth = s.trackHalf * 2;
      ctx.stroke();

      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.42)" : "rgba(51, 65, 85, 0.38)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(s.cx, s.cy, s.rx + s.trackHalf, s.ry + s.trackHalf, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(s.cx, s.cy, s.rx - s.trackHalf, s.ry - s.trackHalf, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.setLineDash([7, 7]);
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.2)" : "rgba(51, 65, 85, 0.2)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(s.cx, s.cy, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Signs
      s.signs.forEach((sign) => {
        const sp = ptOnTrack(sign.angle, 1.42);
        const isHit = activeSign === sign;
        ctx.fillStyle = isHit
          ? sign.color
          : isDark
            ? "rgba(148, 163, 184, 0.45)"
            : "rgba(71, 85, 105, 0.45)";
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, isHit ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
        if (isHit) {
          ctx.strokeStyle = sign.color;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(sp.x - 12, sp.y - 12, 24, 24);
          ctx.fillStyle = sign.color;
          ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillText(sign.label, sp.x - 36, sp.y - 18);
        }
      });

      // Cones
      const conePts = s.cones.map((c) => ptOnTrack(c.angle, c.offset));
      conePts.forEach((cp) => {
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(cp.x, cp.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDark ? "#fff" : "#0f172a";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Car + LiDAR fan
      const car = ptOnTrack(s.angle, s.laneOffset);
      const ahead = ptOnTrack(s.angle + 0.08, s.laneOffset);
      const heading = Math.atan2(ahead.y - car.y, ahead.x - car.x);

      for (let i = 0; i < 15; i++) {
        const rel = -0.85 + (i / 14) * 1.7;
        const rayAngle = heading + rel;
        let maxLen = 92;
        let hitCone = false;

        for (const cp of conePts) {
          const dx = cp.x - car.x;
          const dy = cp.y - car.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLen) {
            let aDiff = Math.atan2(dy, dx) - rayAngle;
            while (aDiff < -Math.PI) aDiff += Math.PI * 2;
            while (aDiff > Math.PI) aDiff -= Math.PI * 2;
            if (Math.abs(aDiff) < 0.14) {
              maxLen = dist;
              hitCone = true;
            }
          }
        }

        ctx.strokeStyle = hitCone
          ? "rgba(249, 115, 22, 0.9)"
          : isDark
            ? "rgba(52, 211, 153, 0.38)"
            : "rgba(5, 150, 105, 0.38)";
        ctx.lineWidth = hitCone ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(car.x, car.y);
        ctx.lineTo(car.x + Math.cos(rayAngle) * maxLen, car.y + Math.sin(rayAngle) * maxLen);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(car.x, car.y);
      ctx.rotate(heading);
      ctx.fillStyle = isDark ? "#38bdf8" : "#0284c7";
      ctx.strokeStyle = isDark ? "#e0f2fe" : "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(-13, -7, 26, 14, 4);
      } else {
        ctx.rect(-13, -7, 26, 14);
      }
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDark ? "#05070b" : "#fff";
      ctx.beginPath();
      ctx.arc(3, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.05)";
      ctx.fillRect(16, 16, 248, 24);
      ctx.fillStyle = isDark ? "#38bdf8" : "#0284c7";
      ctx.beginPath();
      ctx.arc(28, 28, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isDark ? "#cbd5e1" : "#334155";
      ctx.font = '500 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText("ROS2 JETSON · LIDAR + YOLOv11s", 38, 31.5);

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={480}
      className="stageCanvas stageCanvasPointer"
      onClick={(e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 600;
        const y = ((e.clientY - rect.top) / rect.height) * 480;
        const s = simRef.current;
        const angle = Math.atan2((y - s.cy) / s.ry, (x - s.cx) / s.rx);
        const normR = Math.hypot((x - s.cx) / s.rx, (y - s.cy) / s.ry);
        const offset = Math.max(-0.65, Math.min(0.65, (normR - 1) * 3.2));
        s.cones = [
          ...s.cones.slice(-4),
          { angle: (angle + Math.PI * 2) % (Math.PI * 2), offset },
        ];
      }}
      aria-label="Interactive RoboRacer autonomous F1TENTH track"
    />
  );
}

/* ============================================================================
   RIGHT-PANE INTERACTIVE PLAYGROUND SHELL
   ============================================================================ */
export function InteractiveShowcase({ activeTab, onChangeTab, theme }) {
  // BasketBot state
  const [cvOverlay, setCvOverlay] = useState(true);
  const [shootSignal, setShootSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [bbStatus, setBbStatus] = useState({
    score: 0,
    streak: 0,
    fg: 0,
    banner: "VOSK READY · DRAG OR SHOOT",
  });

  // LiDAR state
  const [filterStrength, setFilterStrength] = useState(78);
  const [autoSpin, setAutoSpin] = useState(true);

  // RoboRacer state
  const [dropSignal, setDropSignal] = useState(0);
  const [clearSignal, setClearSignal] = useState(0);
  const [rrTel, setRrTel] = useState({
    speed: 24,
    cones: 2,
    status: "AUTONOMOUS CRUISE",
  });

  const estDbh = (38.4 + ((100 - filterStrength) / 100) * 9.2).toFixed(1);
  const estErr = (2.1 + ((100 - filterStrength) / 100) * 14.5).toFixed(1);

  return (
    <section
      className="playgroundPane smartHub"
      id="interactive-lab"
      aria-label="Interactive project demos"
    >
      {/* LEGO Robotics Smart Hub Header */}
      <div className="hubTopBar">
        <div className="hubBrand">
          <span className="hubMatrix" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="hubTitle">{"ROBOTICS HUB // LIVE"}</span>
        </div>
        <div className="hubPorts" aria-hidden="true">
          <span>A</span>
          <span>B</span>
          <span>C</span>
        </div>
      </div>

      {/* Subtle compact live telemetry strip */}
      <div className="stageHudBar">
        {activeTab === "basketbot" && (
          <>
            <div className="hudItem">
              <span>SCORE</span>
              <strong>{bbStatus.score}</strong>
            </div>
            <div className="hudItem">
              <span>STREAK</span>
              <strong>{bbStatus.streak}</strong>
            </div>
            <div className="hudItem">
              <span>FG%</span>
              <strong>{bbStatus.fg}%</strong>
            </div>
            <span className="hudPill">{bbStatus.banner}</span>
          </>
        )}

        {activeTab === "lidar" && (
          <>
            <div className="hudItem">
              <span>EST. DBH</span>
              <strong>{estDbh} cm</strong>
            </div>
            <div className="hudItem">
              <span>ERROR</span>
              <strong>±{estErr}%</strong>
            </div>
            <span className="hudPill">
              {filterStrength >= 65 ? "TRUNK LOCKED" : "HIGH NOISE"}
            </span>
          </>
        )}

        {activeTab === "roboracer" && (
          <>
            <div className="hudItem">
              <span>SPEED</span>
              <strong>{rrTel.speed} km/h</strong>
            </div>
            <div className="hudItem">
              <span>CONES</span>
              <strong>{rrTel.cones}</strong>
            </div>
            <span className="hudPill">{rrTel.status}</span>
          </>
        )}
      </div>

      {/* Main interactive canvas */}
      <div className="stageCanvasWrap">
        {activeTab === "basketbot" && (
          <BasketBotCanvas
            theme={theme}
            cvOverlay={cvOverlay}
            shootSignal={shootSignal}
            resetSignal={resetSignal}
            onStatus={setBbStatus}
          />
        )}
        {activeTab === "lidar" && (
          <LidarTreeCanvas
            theme={theme}
            filterStrength={filterStrength}
            autoSpin={autoSpin}
          />
        )}
        {activeTab === "roboracer" && (
          <RoboRacerCanvas
            theme={theme}
            dropSignal={dropSignal}
            clearSignal={clearSignal}
            onTelemetry={setRrTel}
          />
        )}
      </div>

      {/* Minimal bottom prompt + tactile toolbar */}
      <div className="stageFooter">
        <p className="stagePrompt">
          {activeTab === "basketbot" &&
            "Drag anywhere to aim & shoot — watch OpenCV + CNN detect the swish."}
          {activeTab === "lidar" &&
            "Drag to orbit the 3D scan. Slide the filter to strip forest noise."}
          {activeTab === "roboracer" &&
            "Click anywhere on the track to drop cones. Watch LiDAR + YOLOv11s react."}
        </p>

        <div className="stageToolbar">
          <div className="toolbarGroup" role="tablist" aria-label="Interactive project demos">
            <span className="toolbarLabel">Demo</span>
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={activeTab === m.id}
                className={`toolBtn ${activeTab === m.id ? "toolBtnActive" : ""}`}
                onClick={() => onChangeTab(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="toolbarGroup toolbarRight">
            {activeTab === "basketbot" && (
              <>
                <button
                  type="button"
                  className="toolBtn toolBtnAccent"
                  onClick={() => setShootSignal((n) => n + 1)}
                >
                  Shoot
                </button>
                <button
                  type="button"
                  className={`toolBtn ${cvOverlay ? "toolBtnActive" : ""}`}
                  onClick={() => setCvOverlay((v) => !v)}
                >
                  CV {cvOverlay ? "ON" : "OFF"}
                </button>
                <button
                  type="button"
                  className="toolBtn"
                  onClick={() => setResetSignal((n) => n + 1)}
                >
                  Reset
                </button>
              </>
            )}

            {activeTab === "lidar" && (
              <>
                <label className="toolSlider">
                  <span>Filter {filterStrength}%</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={filterStrength}
                    onChange={(e) => setFilterStrength(Number(e.target.value))}
                  />
                </label>
                <button
                  type="button"
                  className={`toolBtn ${autoSpin ? "toolBtnActive" : ""}`}
                  onClick={() => setAutoSpin((s) => !s)}
                >
                  Orbit
                </button>
              </>
            )}

            {activeTab === "roboracer" && (
              <>
                <button
                  type="button"
                  className="toolBtn toolBtnAccent"
                  onClick={() => setDropSignal((n) => n + 1)}
                >
                  + Cone
                </button>
                <button
                  type="button"
                  className="toolBtn"
                  onClick={() => setClearSignal((n) => n + 1)}
                >
                  Clear
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
