import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SLEIGH_GAME_COPY } from '../data/wonderlandContent';
import { winterAudio } from '../utils/audio';

interface SleighMinigameProps {
  musicOn: boolean;
  onToggleMusic: () => void;
  onBackToOpening: () => void;
  onEnterWonderland: () => void;
}

interface FallingGift {
  id: number;
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  swayAmp: number;
  size: number;
  boxColor: string;
  ribbonColor: string;
  collected: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  kind: 'spark' | 'heart' | 'dust';
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  exploded: boolean;
}

interface FloatingNote {
  x: number;
  y: number;
  text: string;
  life: number;
  maxLife: number;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

const GIFT_PALETTES = [
  { boxColor: '#873241', ribbonColor: '#F4D594' },
  { boxColor: '#E8D8BE', ribbonColor: '#873241' },
  { boxColor: '#D89AA4', ribbonColor: '#FAF5EB' },
  { boxColor: '#1E4337', ribbonColor: '#E6C98B' },
  { boxColor: '#C9A25B', ribbonColor: '#6B2531' },
  { boxColor: '#2B4854', ribbonColor: '#F5E4BE' },
];

const FIREWORK_COLORS = ['#F4D594', '#E8B4BC', '#FAF5EB', '#E3A857', '#C8D3DC', '#D47F8E'];

export function SleighMinigame({
  musicOn,
  onToggleMusic,
  onBackToOpening,
  onEnterWonderland,
}: SleighMinigameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [collectedCount, setCollectedCount] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [gameKey, setGameKey] = useState(0);

  const startedRef = useRef(false);
  const wonRef = useRef(false);
  const collectedRef = useRef(0);
  const musicOnRef = useRef(musicOn);

  useEffect(() => {
    startedRef.current = started;
  }, [started]);

  useEffect(() => {
    wonRef.current = won;
  }, [won]);

  useEffect(() => {
    musicOnRef.current = musicOn;
  }, [musicOn]);

  const handleRestart = useCallback(() => {
    collectedRef.current = 0;
    wonRef.current = false;
    startedRef.current = true;
    setCollectedCount(0);
    setWon(false);
    setStarted(true);
    setGameKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const targetTotal = SLEIGH_GAME_COPY.targetGifts;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let animId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let scrollOffset = 0;
    let nextGiftId = 1;
    let spawnTimer = 0.6;
    let fireworkTimer = 0.25;
    let activeRockets: Rocket[] = [];
    let particles: Particle[] = [];
    let floatingNotes: FloatingNote[] = [];
    let gifts: FallingGift[] = [];
    let stars: Star[] = [];
    let snow: SnowFlake[] = [];
    let dustTimer = 0;

    // Sleigh state
    const sleigh = {
      x: width * 0.5,
      y: height * 0.72,
      targetX: width * 0.5,
      targetY: height * 0.72,
      tilt: 0,
      facing: 1,
    };

    const keys = new Set<string>();
    let pointerActive = false;

    const initBackdrop = () => {
      stars = Array.from({ length: 85 }, () => ({
        x: Math.random() * width,
        y: Math.random() * (height * 0.72),
        r: Math.random() * 1.5 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 2 + 0.8,
      }));
      snow = Array.from({ length: 65 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.1 + 0.6,
        vx: -14 - Math.random() * 18,
        vy: 22 + Math.random() * 34,
        alpha: 0.35 + Math.random() * 0.48,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sleigh.x = Math.min(Math.max(sleigh.x, 70), width - 70);
      sleigh.y = Math.min(Math.max(sleigh.y, 120), height - 95);
      sleigh.targetX = Math.min(Math.max(sleigh.targetX, 70), width - 70);
      sleigh.targetY = Math.min(Math.max(sleigh.targetY, 120), height - 95);
      initBackdrop();
    };

    const spawnGift = () => {
      const palette = GIFT_PALETTES[Math.floor(Math.random() * GIFT_PALETTES.length)];
      const margin = Math.min(80, width * 0.1);
      gifts.push({
        id: nextGiftId++,
        x: margin + Math.random() * Math.max(60, width - margin * 2),
        y: -42,
        vy: 74 + Math.random() * 44,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 16 + Math.random() * 22,
        size: 32 + Math.floor(Math.random() * 8),
        boxColor: palette.boxColor,
        ribbonColor: palette.ribbonColor,
        collected: false,
      });
    };

    const spawnCatchBurst = (x: number, y: number, color: string) => {
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const speed = 55 + Math.random() * 115;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 20,
          life: 0,
          maxLife: 0.65 + Math.random() * 0.35,
          color: i % 3 === 0 ? '#FAF5EB' : i % 2 === 0 ? '#F4D594' : color,
          size: 2.5 + Math.random() * 2.5,
          gravity: 110,
          kind: i % 5 === 0 ? 'heart' : 'spark',
        });
      }
      const note =
        SLEIGH_GAME_COPY.catchNotes[
          (collectedRef.current - 1) % SLEIGH_GAME_COPY.catchNotes.length
        ];
      floatingNotes.push({
        x,
        y: y - 16,
        text: note,
        life: 0,
        maxLife: 1.05,
      });
    };

    const launchFirecracker = () => {
      const margin = width * 0.1;
      const startX = margin + Math.random() * (width - margin * 2);
      activeRockets.push({
        x: startX,
        y: height - 30,
        vx: (Math.random() - 0.5) * 65,
        vy: -(390 + Math.random() * 170),
        targetY: height * (0.14 + Math.random() * 0.34),
        color: FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)],
        exploded: false,
      });
    };

    const explodeFirecracker = (r: Rocket) => {
      const count = 48;
      const secondColor = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 75 + Math.random() * 155;
        const innerRing = i % 3 === 0;
        particles.push({
          x: r.x,
          y: r.y,
          vx: Math.cos(angle) * (innerRing ? speed * 0.58 : speed),
          vy: Math.sin(angle) * (innerRing ? speed * 0.58 : speed),
          life: 0,
          maxLife: 1.15 + Math.random() * 0.65,
          color: i % 6 === 0 ? '#FAF5EB' : innerRing ? secondColor : r.color,
          size: innerRing ? 2.2 : 2.8 + Math.random() * 1.6,
          gravity: 82,
          kind: i % 11 === 0 ? 'heart' : 'spark',
        });
      }
      if (musicOnRef.current) {
        winterAudio.playOrnamentChime();
      }
    };

    const drawHeart = (cx: number, cy: number, size: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(cx, cy);
      const s = size * 0.9;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.7);
      ctx.bezierCurveTo(-s, 0, -s * 0.95, -s * 0.9, 0, -s * 0.25);
      ctx.bezierCurveTo(s * 0.95, -s * 0.9, s, 0, 0, s * 0.7);
      ctx.fill();
      ctx.restore();
    };

    const drawBackground = () => {
      // Rich midnight-to-evergreen winter gradient matching the wonderland
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#070E1A');
      skyGrad.addColorStop(0.55, '#0D1B2A');
      skyGrad.addColorStop(0.85, '#0F2420');
      skyGrad.addColorStop(1, '#08120F');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft warm moon & halo
      const moonX = width * 0.82;
      const moonY = height * 0.19;
      const halo = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, 130);
      halo.addColorStop(0, 'rgba(246, 235, 210, 0.34)');
      halo.addColorStop(0.45, 'rgba(212, 175, 106, 0.10)');
      halo.addColorStop(1, 'rgba(212, 175, 106, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 130, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.fillStyle = '#F6EBD2';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0B1626';
      ctx.beginPath();
      ctx.arc(moonX - 10, moonY - 5, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Twinkling stars
      for (const s of stars) {
        const a = 0.25 + (Math.sin(elapsed * s.speed + s.phase) + 1) * 0.35;
        ctx.fillStyle = `rgba(250, 245, 235, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant rolling snowy ridge
      ctx.fillStyle = '#0D1E1D';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + 80; x += 80) {
        const y = height - 72 + Math.sin((x + scrollOffset * 0.25) * 0.008) * 16;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Gently scrolling pine tree silhouettes
      ctx.fillStyle = '#091614';
      const spacing = 74;
      const offset = scrollOffset % spacing;
      for (let x = -offset - spacing; x < width + spacing; x += spacing) {
        const h = 38 + ((Math.round((x + scrollOffset) / spacing) * 17) & 15);
        const baseY = height - 18;
        ctx.beginPath();
        ctx.moveTo(x, baseY - h);
        ctx.lineTo(x - 19, baseY);
        ctx.lineTo(x + 19, baseY);
        ctx.closePath();
        ctx.fill();
      }

      // Snow bank ground
      ctx.fillStyle = '#152A26';
      ctx.fillRect(0, height - 20, width, 20);
      ctx.fillStyle = 'rgba(242, 235, 224, 0.16)';
      ctx.fillRect(0, height - 20, width, 3);
    };

    const drawGift = (g: FallingGift) => {
      const s = g.size;
      ctx.save();
      ctx.translate(g.x, g.y);

      // Gentle glowing aura behind gift so it's clear against the night sky
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, s * 1.15);
      glow.addColorStop(0, 'rgba(244, 213, 148, 0.42)');
      glow.addColorStop(1, 'rgba(244, 213, 148, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, s * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Tiny cream ribbon parachute strings
      ctx.strokeStyle = 'rgba(250, 245, 235, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-s * 0.35, -s * 0.45);
      ctx.lineTo(-s * 0.48, -s * 0.92);
      ctx.moveTo(s * 0.35, -s * 0.45);
      ctx.lineTo(s * 0.48, -s * 0.92);
      ctx.stroke();

      // Soft scalloped parachute dome
      ctx.fillStyle = 'rgba(250, 245, 235, 0.88)';
      ctx.beginPath();
      ctx.arc(0, -s * 0.9, s * 0.52, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = g.ribbonColor;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Slight sway rotation for box
      ctx.rotate(Math.sin(elapsed * 2.4 + g.swayPhase) * 0.12);

      // Box body
      ctx.fillStyle = g.boxColor;
      ctx.beginPath();
      ctx.roundRect(-s / 2, -s / 2 + 2, s, s * 0.86, 4);
      ctx.fill();

      // Lid
      ctx.fillStyle = g.boxColor;
      ctx.beginPath();
      ctx.roundRect(-s / 2 - 2, -s / 2 - 2, s + 4, 8, 3);
      ctx.fill();

      // Ribbon stripes
      ctx.fillStyle = g.ribbonColor;
      ctx.fillRect(-3.5, -s / 2 - 2, 7, s * 0.86 + 4);
      ctx.fillRect(-s / 2, -2, s, 5);

      // Satin bow
      ctx.beginPath();
      ctx.ellipse(-6, -s / 2 - 5, 6, 3.5, -0.35, 0, Math.PI * 2);
      ctx.ellipse(6, -s / 2 - 5, 6, 3.5, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawSleigh = () => {
      const bob = Math.sin(elapsed * 4.2) * 3.5;
      ctx.save();
      ctx.translate(sleigh.x, sleigh.y + bob);
      ctx.scale(sleigh.facing, 1);
      ctx.rotate(sleigh.tilt * sleigh.facing);

      // Warm golden headlight cone ahead of the sleigh
      const lampGlow = ctx.createRadialGradient(54, -4, 3, 72, -4, 72);
      lampGlow.addColorStop(0, 'rgba(255, 224, 148, 0.55)');
      lampGlow.addColorStop(1, 'rgba(255, 224, 148, 0)');
      ctx.fillStyle = lampGlow;
      ctx.beginPath();
      ctx.arc(58, -4, 62, 0, Math.PI * 2);
      ctx.fill();

      // Harness reins connecting sleigh to reindeer
      ctx.strokeStyle = 'rgba(230, 201, 139, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(32, -8);
      ctx.quadraticCurveTo(50, -2, 68, -12);
      ctx.stroke();

      // Graceful leaping reindeer silhouette leading the sleigh
      const deerBounce = Math.sin(elapsed * 6.5) * 4;
      ctx.save();
      ctx.translate(78, -8 + deerBounce);
      ctx.fillStyle = '#B88D63';
      // Body
      ctx.beginPath();
      ctx.ellipse(0, 0, 14, 7, -0.1, 0, Math.PI * 2);
      ctx.fill();
      // Neck & head
      ctx.beginPath();
      ctx.ellipse(12, -10, 5, 8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(17, -14, 6.5, 4, -0.1, 0, Math.PI * 2);
      ctx.fill();
      // Glowing little warm nose
      ctx.fillStyle = '#F29A9E';
      ctx.beginPath();
      ctx.arc(23.5, -13.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
      // Antlers
      ctx.strokeStyle = '#E6C98B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(14, -17);
      ctx.lineTo(12, -26);
      ctx.moveTo(12, -22);
      ctx.lineTo(17, -25);
      ctx.moveTo(12, -22);
      ctx.lineTo(8, -24);
      ctx.stroke();
      // Legs in motion
      ctx.strokeStyle = '#8F6A46';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      const stride = Math.sin(elapsed * 8.5) * 5;
      ctx.beginPath();
      ctx.moveTo(-10, 4);
      ctx.lineTo(-16 - stride, 15);
      ctx.moveTo(9, 4);
      ctx.lineTo(15 + stride, 14);
      ctx.stroke();
      // Tiny champagne collar
      ctx.strokeStyle = '#873241';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(8, -6);
      ctx.lineTo(14, -2);
      ctx.stroke();
      ctx.restore();

      // Sleigh golden curved runner
      ctx.strokeStyle = '#E6C98B';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-40, 18);
      ctx.lineTo(28, 18);
      ctx.quadraticCurveTo(46, 18, 44, 4);
      ctx.stroke();

      // Runner struts
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-24, 10);
      ctx.lineTo(-24, 18);
      ctx.moveTo(12, 10);
      ctx.lineTo(12, 18);
      ctx.stroke();

      // Gift sack tucked inside back of sleigh
      ctx.fillStyle = '#C9A25B';
      ctx.beginPath();
      ctx.ellipse(-18, -10, 15, 13, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#E8B4BC';
      ctx.fillRect(-14, -22, 10, 10);

      // Burgundy velvet sleigh body
      ctx.fillStyle = '#873241';
      ctx.beginPath();
      ctx.moveTo(-38, -18);
      ctx.quadraticCurveTo(-36, 12, -12, 12);
      ctx.lineTo(26, 12);
      ctx.quadraticCurveTo(36, 10, 38, -6);
      ctx.lineTo(14, -6);
      ctx.quadraticCurveTo(4, -6, 0, 2);
      ctx.lineTo(-14, 2);
      ctx.quadraticCurveTo(-24, -10, -32, -18);
      ctx.closePath();
      ctx.fill();

      // Champagne gold sleigh trim
      ctx.strokeStyle = '#F4D594';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Cosy pilot silhouette with warm scarf fluttering behind
      ctx.fillStyle = '#FAF5EB';
      ctx.beginPath();
      ctx.arc(-2, -14, 7, 0, Math.PI * 2);
      ctx.fill();
      // Burgundy winter cap
      ctx.fillStyle = '#9E3C4C';
      ctx.beginPath();
      ctx.moveTo(-9, -17);
      ctx.lineTo(4, -17);
      ctx.lineTo(-14, -26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FAF5EB';
      ctx.beginPath();
      ctx.arc(-14, -26, 3, 0, Math.PI * 2);
      ctx.fill();

      // Little warm glowing bow lantern
      ctx.fillStyle = '#FFF3C8';
      ctx.beginPath();
      ctx.arc(36, -6, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;
      scrollOffset += dt * (wonRef.current ? 18 : 42);

      // Update keyboard movement
      const kbSpeed = 410;
      let dxKey = 0;
      let dyKey = 0;
      if (keys.has('ArrowLeft') || keys.has('KeyA')) dxKey -= 1;
      if (keys.has('ArrowRight') || keys.has('KeyD')) dxKey += 1;
      if (keys.has('ArrowUp') || keys.has('KeyW')) dyKey -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) dyKey += 1;

      if (dxKey !== 0 || dyKey !== 0) {
        pointerActive = false;
        sleigh.targetX += dxKey * kbSpeed * dt;
        sleigh.targetY += dyKey * kbSpeed * dt;
      }

      // Clamp target inside sky bounds
      const padX = Math.min(92, width * 0.14);
      sleigh.targetX = Math.max(padX, Math.min(width - padX, sleigh.targetX));
      sleigh.targetY = Math.max(96, Math.min(height - 76, sleigh.targetY));

      // Smooth springy glide
      const prevX = sleigh.x;
      const ease = pointerActive ? 11 : 10;
      sleigh.x += (sleigh.targetX - sleigh.x) * Math.min(1, dt * ease);
      sleigh.y += (sleigh.targetY - sleigh.y) * Math.min(1, dt * ease);

      const vx = (sleigh.x - prevX) / Math.max(0.001, dt);
      if (Math.abs(vx) > 22) {
        sleigh.facing = vx >= 0 ? 1 : -1;
      }
      const desiredTilt = Math.max(-0.22, Math.min(0.22, vx * 0.0005));
      sleigh.tilt += (desiredTilt - sleigh.tilt) * Math.min(1, dt * 8);

      // Trail golden stardust behind sleigh
      dustTimer -= dt;
      if (dustTimer <= 0) {
        dustTimer = 0.05;
        particles.push({
          x: sleigh.x - sleigh.facing * 42,
          y: sleigh.y + 10 + (Math.random() - 0.5) * 8,
          vx: -sleigh.facing * (25 + Math.random() * 25),
          vy: (Math.random() - 0.5) * 16,
          life: 0,
          maxLife: 0.55 + Math.random() * 0.35,
          color: Math.random() > 0.35 ? '#F4D594' : '#FAF5EB',
          size: 1.5 + Math.random() * 2,
          gravity: 8,
          kind: 'dust',
        });
      }

      // Falling snow update
      for (const f of snow) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * (width + 60);
        }
        if (f.x < -10) f.x = width + 10;
      }

      // Spawn gifts while playing
      if (startedRef.current && !wonRef.current) {
        spawnTimer -= dt;
        const activeCount = gifts.filter((g) => !g.collected).length;
        if (spawnTimer <= 0 && activeCount < 5) {
          spawnGift();
          spawnTimer = 0.72 + Math.random() * 0.55;
        }
      }

      // Update gifts & catch detection
      for (const g of gifts) {
        if (g.collected) continue;
        g.y += g.vy * dt;
        g.x += Math.sin(elapsed * 1.9 + g.swayPhase) * g.swayAmp * dt;

        // Generous cosy hitbox covering sleigh + reindeer lead
        const distSleigh = Math.hypot(g.x - sleigh.x, g.y - sleigh.y);
        const distDeer = Math.hypot(g.x - (sleigh.x + sleigh.facing * 52), g.y - (sleigh.y - 6));
        if (startedRef.current && !wonRef.current && (distSleigh < 64 || distDeer < 46)) {
          g.collected = true;
          collectedRef.current += 1;
          setCollectedCount(collectedRef.current);
          spawnCatchBurst(g.x, g.y, g.boxColor);
          if (musicOnRef.current) {
            winterAudio.playOrnamentChime();
          }

          if (collectedRef.current >= targetTotal) {
            wonRef.current = true;
            setWon(true);
            gifts = [];
            if (musicOnRef.current) {
              winterAudio.playStarSparkle();
            }
            launchFirecracker();
            launchFirecracker();
          }
        }
      }
      gifts = gifts.filter((g) => !g.collected && g.y < height + 60);

      // Firecrackers celebration when all gifts are collected!
      if (wonRef.current) {
        fireworkTimer -= dt;
        if (fireworkTimer <= 0) {
          launchFirecracker();
          if (Math.random() > 0.55) {
            launchFirecracker();
          }
          fireworkTimer = 0.55 + Math.random() * 0.55;
        }
      }

      for (const r of activeRockets) {
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 120 * dt;
        // Rocket trail sparks
        if (Math.random() > 0.2) {
          particles.push({
            x: r.x,
            y: r.y,
            vx: (Math.random() - 0.5) * 18,
            vy: 30 + Math.random() * 25,
            life: 0,
            maxLife: 0.28,
            color: '#FFE6A8',
            size: 1.8,
            gravity: 20,
            kind: 'dust',
          });
        }
        if (r.y <= r.targetY || r.vy >= -20) {
          r.exploded = true;
          explodeFirecracker(r);
        }
      }
      activeRockets = activeRockets.filter((r) => !r.exploded);

      // Particles update
      for (const p of particles) {
        p.life += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += p.gravity * dt;
        p.vx *= 0.985;
      }
      particles = particles.filter((p) => p.life < p.maxLife);

      // Floating catch notes update
      for (const n of floatingNotes) {
        n.life += dt;
        n.y -= 42 * dt;
      }
      floatingNotes = floatingNotes.filter((n) => n.life < n.maxLife);

      // DRAW EVERYTHING
      drawBackground();

      // Snowflakes
      for (const f of snow) {
        ctx.fillStyle = `rgba(250, 245, 235, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ascending firecracker rockets
      for (const r of activeRockets) {
        ctx.fillStyle = '#FFF4D0';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gifts
      for (const g of gifts) {
        drawGift(g);
      }

      // Sleigh
      drawSleigh();

      // Sparks, golden dust & tiny hearts
      for (const p of particles) {
        const a = Math.max(0, 1 - p.life / p.maxLife);
        if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size * 2.1, p.color, a);
        } else {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      // Floating catch compliments
      for (const n of floatingNotes) {
        const a = Math.max(0, 1 - n.life / n.maxLife);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = 'italic 500 20px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FAF5EB';
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 8;
        ctx.fillText(n.text, n.x, n.y);
        ctx.restore();
      }

      animId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!startedRef.current) return;
      pointerActive = true;
      sleigh.targetX = e.clientX;
      sleigh.targetY = Math.min(height - 82, Math.max(105, e.clientY));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      keys.add(e.code);
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.code);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerdown', handlePointerMove);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerdown', handlePointerMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [gameKey]);

  const progressPct = Math.min(100, Math.round((collectedCount / SLEIGH_GAME_COPY.targetGifts) * 100));

  return (
    <section
      aria-label="Sleigh gift catching minigame"
      className="relative h-screen w-full overflow-hidden bg-[#070E1A] select-none"
    >
      {/* Full-viewport 60fps interactive canvas */}
      <canvas
        ref={canvasRef}
        className="block h-full w-full touch-none cursor-grab active:cursor-grabbing"
      />

      {/* Minimal Top HUD (clean, unboxed, well under 15% mobile height) */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToOpening}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF5EB]/20 bg-[#0B1714]/65 px-3.5 py-1.5 text-xs font-medium text-[#FAF5EB] backdrop-blur-sm transition-colors hover:border-[#E6C98B]/60 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>

          <div className="text-xs sm:text-sm text-[#FAF5EB]/92 tabular-nums">
            <span className="font-medium text-[#F4D594]">{collectedCount}</span>
            <span className="text-[#FAF5EB]/55"> / {SLEIGH_GAME_COPY.targetGifts} gifts</span>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          {started && !won && (
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart minigame"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF5EB]/20 bg-[#0B1714]/65 px-3 py-1.5 text-xs font-medium text-[#F2E9D8]/85 backdrop-blur-sm transition-colors hover:border-[#E6C98B]/55 hover:text-[#FAF5EB] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Restart</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicOn}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors cursor-pointer ${
              musicOn
                ? 'border-[#E6C98B]/60 bg-[#D4AF6A]/22 text-[#FAF5EB]'
                : 'border-[#FAF5EB]/20 bg-[#0B1714]/65 text-[#F2E9D8]/85 hover:border-[#E6C98B]/55'
            }`}
          >
            {musicOn ? <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
            <span className="hidden sm:inline">{musicOn ? 'Sound On' : 'Play Music'}</span>
          </button>
        </div>
      </div>

      {/* Hairline champagne progress bar along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-[2px] bg-[#FAF5EB]/10"
      >
        <div
          className="h-full bg-gradient-to-r from-[#D4AF6A] to-[#F4D594] transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Ready Overlay before starting */}
      {!started && !won && (
        <div className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center px-6">
          <div className="pointer-events-auto max-w-md rounded-3xl border border-[#E6C98B]/30 bg-[#0B1714]/78 px-8 py-9 text-center backdrop-blur-md shadow-[0_28px_80px_rgba(0,0,0,0.55)] animate-reveal-up">
            <p className="text-xs tracking-[0.22em] text-[#E6C98B]/90">
              Winter Sky Minigame
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB] leading-tight">
              {SLEIGH_GAME_COPY.heading}
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F2E9D8]/85">
              {SLEIGH_GAME_COPY.subtitle}
            </p>
            <p className="mt-3 text-xs text-[#C8D3DC]/75 hidden sm:block">
              {SLEIGH_GAME_COPY.instructionsDesktop}
            </p>
            <p className="mt-3 text-xs text-[#C8D3DC]/75 sm:hidden">
              {SLEIGH_GAME_COPY.instructionsMobile}
            </p>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF6A] px-8 py-3.5 text-sm font-medium text-[#0B1714] shadow-[0_0_32px_rgba(212,175,106,0.35)] transition-all hover:bg-[#E6C98B] active:scale-[0.98] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Start Flying</span>
            </button>
          </div>
        </div>
      )}

      {/* Celebratory Sweet Message Overlay over Live Firecrackers */}
      {won && (
        <div className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-6 py-20">
          <div className="pointer-events-auto max-w-lg rounded-3xl border border-[#E6C98B]/45 bg-[#0A1412]/72 px-8 py-10 text-center backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.62)] animate-reveal-up">
            <p className="text-xs tracking-[0.22em] text-[#F4D594]">
              {SLEIGH_GAME_COPY.victoryKicker}
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal text-[#FAF5EB] leading-[1.12]">
              {SLEIGH_GAME_COPY.victoryHeading}
            </h2>
            <div className="mx-auto my-6 h-px w-16 bg-[#E6C98B]/50" aria-hidden="true" />
            <p className="font-serif text-xl sm:text-2xl italic leading-relaxed text-[#F2E9D8]/95">
              &ldquo;{SLEIGH_GAME_COPY.victoryMessage}&rdquo;
            </p>
            <p className="mt-5 font-serif text-2xl sm:text-3xl font-medium text-[#F4D594]">
              {SLEIGH_GAME_COPY.victorySignoff}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={onEnterWonderland}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#D4AF6A] px-7 py-3 text-sm font-medium text-[#0B1714] shadow-[0_0_28px_rgba(212,175,106,0.4)] transition-colors hover:bg-[#E6C98B] whitespace-nowrap cursor-pointer"
              >
                {SLEIGH_GAME_COPY.enterButton}
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FAF5EB]/25 px-6 py-3 text-sm font-medium text-[#FAF5EB] transition-colors hover:border-[#E6C98B]/60 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SLEIGH_GAME_COPY.replayButton}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
