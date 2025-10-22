// src/components/SkillsRunnerReveal.jsx
import React, { useEffect, useRef, useState } from "react";
import "../styles/skills-runner.css";

/**
 * SkillsRunnerReveal (with player image support)
 *
 * Props:
 *  - skills: array of { id, title, subtitle } (optional)
 *  - revealPerObstacle: number (default 1)
 *  - playerImg: string path to an image in /public (optional)
 *
 * Example:
 *  <SkillsRunnerReveal playerImg="/assets/player-labubu.png" />
 */

const DEFAULT_SKILLS = [
  { id: "mern", title: "Competitive reel liker", subtitle: "No ones better than me" },
  { id: "gpt", title: "Generative AI & LLMs", subtitle: "I talk to GPT more than friends" },
  { id: "ps", title: "Firee Music taste", subtitle: "From hozier to Seedhe maut" },
  { id: "debug", title: "MERN stack", subtitle: "idk but ok" },
];

export default function SkillsRunnerReveal({
  skills = DEFAULT_SKILLS,
  revealPerObstacle = 1,
  playerImg = null,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const lastNowRef = useRef(0);
  const runningRef = useRef(false);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const playerImageRef = useRef(null);
  const [playerLoaded, setPlayerLoaded] = useState(false);

  // Game constants
  const CANVAS_HEIGHT = 140;
  const GAME_WIDTH = 800;
  const GRAVITY = 1600;
  const JUMP_V = -540;
  const PLAYER_W = 34; // logic width (will be scaled to canvas)
  const PLAYER_H = 40;
  const GROUND_Y = CANVAS_HEIGHT - 24;

  const stateRef = useRef({
    player: { x: 90, y: GROUND_Y - PLAYER_H, vy: 0, grounded: true },
    obstacles: [],
    lastSpawn: 0,
    obstacleSpeed: 320,
    score: 0,
  });

  // load player image if provided
  useEffect(() => {
    if (!playerImg) {
      setPlayerLoaded(false);
      playerImageRef.current = null;
      return;
    }
    const img = new Image();
    img.src = playerImg;
    img.onload = () => {
      playerImageRef.current = img;
      setPlayerLoaded(true);
      // initial render so we can see image
      renderOnce();
    };
    img.onerror = () => {
      console.warn("Failed to load player image:", playerImg);
      playerImageRef.current = null;
      setPlayerLoaded(false);
    };
    return () => {
      // no cleanup needed for Image
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerImg]);

  // DPR-safe canvas sizing
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parentWidth = canvas.parentElement.clientWidth;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.style.width = parentWidth + "px";
    canvas.style.height = CANVAS_HEIGHT + "px";
    canvas.width = Math.floor(parentWidth * dpr);
    canvas.height = Math.floor(CANVAS_HEIGHT * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderOnce();
  };

  useEffect(() => {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    // initial spawn of an obstacle so the canvas isn't blank
    spawnObstacle(performance.now());
    return () => window.removeEventListener("resize", resizeCanvas);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // input handlers
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleJump();
        if (!runningRef.current && !gameOver) handleStart();
      }
      if (e.key === "r" && gameOver) resetGame();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gameOver]);

  // game control functions
  const startGame = () => {
    const st = stateRef.current;
    st.player = { x: 90, y: GROUND_Y - PLAYER_H, vy: 0, grounded: true };
    st.obstacles = [];
    st.lastSpawn = performance.now() - 400;
    st.obstacleSpeed = 320;
    st.score = 0;
    setScore(0);
    setRevealedCount(0);
    setGameOver(false);
    handleStart();
  };

  const handleStart = () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setRunning(true);
    lastNowRef.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);
  };

  const resetGame = () => {
    runningRef.current = false;
    setRunning(false);
    setGameOver(false);
    setScore(0);
    setRevealedCount(0);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    // repaint initial frame
    renderOnce();
  };

  const endGame = () => {
    runningRef.current = false;
    setRunning(false);
    setGameOver(true);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  };

  const handleJump = () => {
    const st = stateRef.current;
    if (st.player.grounded) {
      st.player.vy = JUMP_V;
      st.player.grounded = false;
    }
  };

  const onCanvasTap = (e) => {
    e.preventDefault();
    if (gameOver) {
      resetGame();
      return;
    }
    if (!runningRef.current) {
      startGame();
    }
    handleJump();
  };

  const spawnObstacle = (now) => {
    const st = stateRef.current;
    const w = 18 + Math.random() * 28;
    const h = 20 + Math.random() * 40;
    st.obstacles.push({
      x: GAME_WIDTH + 30,
      w,
      h,
      y: GROUND_Y - h,
      passed: false,
    });
    st.lastSpawn = now;
  };

  const loop = (now) => {
    const dt = Math.min(40, now - lastNowRef.current) / 1000;
    lastNowRef.current = now;
    const st = stateRef.current;

    // physics
    st.player.vy += GRAVITY * dt;
    st.player.y += st.player.vy * dt;
    if (st.player.y >= GROUND_Y - PLAYER_H) {
      st.player.y = GROUND_Y - PLAYER_H;
      st.player.vy = 0;
      st.player.grounded = true;
    }

    const speed = st.obstacleSpeed + st.score * 8;

    // move obstacles
    for (let obs of st.obstacles) {
      obs.x -= speed * dt;
    }
    // mark passed
    for (let obs of st.obstacles) {
      if (!obs.passed && obs.x + obs.w < st.player.x) {
        obs.passed = true;
        st.score += 1;
        setScore((s) => {
          const newScore = s + 1;
          revealForScore(newScore);
          return newScore;
        });
      }
    }
    // prune offscreen
    st.obstacles = st.obstacles.filter((o) => o.x + o.w > -60);

    // spawn occasionally
    if (now - st.lastSpawn > 900 + Math.random() * 450) {
      spawnObstacle(now);
    }

    // collisions
    for (let obs of st.obstacles) {
      if (rectsCollide(st.player.x, st.player.y, PLAYER_W, PLAYER_H, obs.x, obs.y, obs.w, obs.h)) {
        endGame();
      }
    }

    // render
    render(now);

    if (runningRef.current) {
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  const rectsCollide = (ax, ay, aw, ah, bx, by, bw, bh) => {
    return !(ax + aw < bx || ax > bx + bw || ay + ah < by || ay > by + bh);
  };

  // reveal logic
  const revealForScore = (newScore) => {
    const shouldReveal = Math.floor(newScore / revealPerObstacle) - revealedCount;
    if (shouldReveal > 0) {
      setRevealedCount((r) => Math.min(skills.length, r + shouldReveal));
    }
  };

  // DRAWING helper (uses player image if loaded)
  const render = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cssW = canvas.clientWidth;
    const cssH = CANVAS_HEIGHT;
    const scale = cssW / GAME_WIDTH;

    // clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // background
    ctx.fillStyle = "#fbfbff";
    ctx.fillRect(0, 0, cssW, cssH);

    // ground
    ctx.fillStyle = "#eeeef2";
    ctx.fillRect(0, GROUND_Y, cssW, cssH - GROUND_Y);

    const st = stateRef.current;

    // draw player: image if available else colored rect
    const px = st.player.x * scale;
    const py = st.player.y;
    const drawW = PLAYER_W * scale;
    const drawH = PLAYER_H;
    if (playerImageRef.current && playerLoaded) {
      try {
        ctx.drawImage(playerImageRef.current, px, py, drawW, drawH);
      } catch (err) {
        // if drawImage fails for any reason, fallback to rect
        ctx.fillStyle = "#1f2937";
        ctx.fillRect(px, py, drawW, drawH);
      }
    } else {
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(px, py, drawW, drawH);
    }

    // obstacles
    ctx.fillStyle = "#ef4444";
    for (let obs of st.obstacles) {
      const ox = obs.x * scale;
      ctx.fillRect(ox, obs.y, obs.w * scale, obs.h);
    }

    // HUD
    ctx.fillStyle = "#111827";
    ctx.font = "700 14px Inter, system-ui, Arial";
    ctx.fillText(`Score: ${stateRef.current.score}`, 12, 20);

    if (!runningRef.current && !gameOver) {
      ctx.font = "400 12px Inter, system-ui, Arial";
      ctx.fillStyle = "#6b7280";
      ctx.fillText("Press Space or tap to start. Jump to reveal skills.", 12, 40);
    }
    if (gameOver) {
      ctx.font = "700 16px Inter, system-ui, Arial";
      ctx.fillStyle = "#b91c1c";
      ctx.fillText("lmaooo", cssW / 2 - 80, cssH / 2 - 6);
    }
  };

  // single render pass for UI updates when not animating
  const renderOnce = () => {
    // call render with a fake timestamp
    render(performance.now());
  };

  // cleanup RAF
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, []);

  // initial paint
  useEffect(() => {
    renderOnce();
    // create a first obstacle so users see something
    spawnObstacle(performance.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const revealed = skills.slice(0, revealedCount);
  const locked = skills.slice(revealedCount);

  return (
    <div className="sr-container">
      <div className="sr-game" onClick={onCanvasTap}>
        <canvas ref={canvasRef} className="sr-canvas" />
        <div className="sr-controls">
          <button
            className="sr-btn"
            onClick={(e) => {
              e.stopPropagation();
              if (!runningRef.current) startGame();
            }}
            aria-label="Start game"
          >
            {running ? "Running…" : gameOver ? "Reset" : "Start"}
          </button>

          <div className="sr-progress">Revealed: {revealedCount}/{skills.length}</div>
          <div className="sr-score">Score: {score}</div>
        </div>
      </div>

      <div className="sr-reveals">
        <h4>Skills Unlocked</h4>
        <div className="sr-grid">
          {revealed.map((s) => (
            <div key={s.id} className="sr-card revealed">
              <div className="sr-chip">{s.title.split(" ").map((w) => w[0]).join("")}</div>
              <div className="sr-info">
                <div className="sr-title">{s.title}</div>
                <div className="sr-sub">{s.subtitle}</div>
              </div>
            </div>
          ))}

          {locked.map((s) => (
            <div key={s.id} className="sr-card locked">
              <div className="sr-chip">?</div>
              <div className="sr-info">
                <div className="sr-title">Locked</div>
                <div className="sr-sub">Pass more obstacles to reveal</div>
              </div>
            </div>
          ))}
        </div>

        {revealedCount >= skills.length && (
          <div className="sr-complete">All skills revealed — congrats 🎉</div>
        )}
      </div>
    </div>
  );
}
