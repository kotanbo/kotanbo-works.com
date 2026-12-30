import { useEffect, useRef, useState } from 'react';

function createRenderer(c: CanvasRenderingContext2D) {
  const { sin, cos, PI, pow } = Math,
    tau = 2 * PI;
  // 背景と同じ座標系で青年の輪郭を除き、奥側の光だけを隠す。
  const mask = new Path2D(
    'M114 732L121 723L134 726L133 746L143 756L149 775L177 768L159 782L145 790L142 785L143 807L135 879L145 891L126 891L125 829L116 891L107 891L112 807L102 783L108 755L119 746Z'
  );
  const cut = new Path2D();
  cut.rect(0, 0, 1536, 1024);
  cut.addPath(mask);
  const hues = [
    '255,180,60',
    '98,226,255',
    '255,142,159',
    '168,255,149',
    '208,160,255',
    '255,214,91'
  ];
  function light(x: number, y: number, r: number, a: number, i: number) {
    const rgb = i === 6 ? '186,255,57' : hues[i % 6],
      g = c.createRadialGradient(x, y, 0, x, y, r * 8);
    for (const [p, k] of [
      [0, 1],
      [0.09, 0.95],
      [0.16, 0.55],
      [0.35, 0.19],
      [0.68, 0.047],
      [1, 0]
    ])
      g.addColorStop(p, 'rgba(' + rgb + ',' + k + ')');
    c.globalAlpha = a;
    c.fillStyle = g;
    c.fillRect(x - 8 * r, y - 8 * r, 16 * r, 16 * r);
    c.fillStyle = i === 6 ? '#e5ff95' : '#fffde6';
    c.beginPath();
    c.arc(x, y, r * 0.66, 0, tau);
    c.fill();
  }

  const stars = [
    [39, 70],
    [82, 29],
    [110, 101],
    [168, 63],
    [215, 24],
    [261, 38],
    [332, 75],
    [364, 19],
    [425, 90],
    [451, 66],
    [512, 119],
    [571, 55],
    [637, 24],
    [654, 97],
    [716, 80],
    [744, 41],
    [820, 120],
    [851, 22],
    [891, 62],
    [952, 30],
    [995, 108],
    [1121, 45],
    [1150, 90],
    [1203, 20],
    [1309, 36],
    [1421, 58],
    [1466, 17],
    [1503, 98]
  ];
  const bank = [
    [48, 373],
    [151, 358],
    [380, 373],
    [545, 352],
    [599, 385],
    [713, 369],
    [873, 346],
    [1386, 370],
    [1474, 339],
    [46, 511],
    [192, 478],
    [1392, 505],
    [1486, 563],
    [57, 627],
    [92, 664],
    [157, 692],
    [1425, 660],
    [1354, 706],
    [1497, 640],
    [78, 804],
    [222, 879],
    [324, 844],
    [706, 939],
    [1039, 944],
    [1239, 886],
    [1375, 838],
    [1460, 902]
  ];
  // 薄雲の濃淡を低解像度で一度だけ描き、奥行きに応じて流す。
  const clouds = [0, 1].map((layer) => {
    const strip = document.createElement('canvas');
    strip.width = 512;
    strip.height = 42;
    const sky = strip.getContext('2d')!;
    sky.fillStyle = '#83b5ef';
    for (let x = 0; x < strip.width; x++) {
      const u = (tau * x) / strip.width;
      const center = 22 + 6 * sin(3 * u + layer) + 2 * cos(9 * u);
      for (let y = 0; y < strip.height; y++) {
        const v = y - center;
        const density =
          sin(4 * u + layer * 4) +
          0.55 * cos(11 * u + v * 0.4) +
          0.28 * sin(27 * u + y) +
          0.17 * cos(73 * u - y * 2) -
          (v / 5) ** 2;
        if (density <= 0) continue;
        sky.globalAlpha = Math.min(0.24, density * 0.16);
        sky.fillRect(x, y, 1, 1);
      }
    }
    return strip;
  });
  const lanterns = [
    { x: 295, y: 344, size: 0.65, water: 411 },
    { x: 991, y: 343, size: 0.85, water: 445 },
    { x: 1096, y: 311, size: 0.42, water: null },
    { x: 1260, y: 343, size: 1, water: 450 }
  ];
  function drawLanterns(t: number) {
    lanterns.forEach(({ x, y, size, water }, i) => {
      const phase = t * (2.1 + i * 0.23) + i * 4;
      const flicker = 0.5 + 0.26 * sin(phase) + 0.15 * sin(phase * 2.7) + 0.09 * sin(phase * 5.3);
      const radius = size * (38 + 12 * flicker);
      const glow = c.createRadialGradient(x + size * sin(phase), y, 0, x, y, radius);
      glow.addColorStop(0, '#ffca63');
      glow.addColorStop(0.32, '#ff912d80');
      glow.addColorStop(1, '#ff861000');
      c.globalAlpha = size * (0.12 + 0.42 * flicker);
      c.fillStyle = glow;
      c.fillRect(x - radius, y - radius, radius * 2, radius * 2);

      // 水面に映る灯りを短い波に分け、炎と同じ明るさの変化を重ねる。
      if (water === null) return;
      c.fillStyle = '#ffb34c';
      for (let j = 0; j < 16; j++) {
        const wave = phase * 0.75 + j * 2.4;
        const width = size * (16 + 9 * sin(wave));
        c.globalAlpha = (0.09 + 0.25 * flicker) * (1 - j / 16) * size;
        c.fillRect(x + 6 * cos(wave) - width / 2, water + size * (j * 5 + sin(wave)), width, 2);
      }
    });
  }
  // 岸を避けて、遠くの水面ほど細かいさざ波を描く。
  const waterBands = [
    { left: 365, right: 862, top: 418, bottom: 466 },
    { left: 315, right: 1315, top: 466, bottom: 540 },
    { left: 78, right: 1460, top: 540, bottom: 633 },
    { left: 220, right: 1270, top: 633, bottom: 870 }
  ];
  const shimmer = c.createLinearGradient(-1, 0, 1, 0);
  shimmer.addColorStop(0, '#75bdff00');
  shimmer.addColorStop(0.5, '#75bdff');
  shimmer.addColorStop(1, '#75bdff00');

  function drawWater(t: number) {
    c.fillStyle = shimmer;
    for (const { left, right, top, bottom } of waterBands) {
      for (let i = 0; i < (right - left) / 12; i++) {
        const x = left + (right - left) * ((i * 0.618034) % 1);
        const y = top + (bottom - top) * ((i * 0.414214) % 1);
        const depth = (y - 380) / 490;
        const phase = y * 0.43 + x * 0.018 - t * 1.3;
        const crest = 0.5 + 0.5 * sin(phase + 0.7 * sin(x * 0.05 + t * 0.6));
        const width = (9 + depth * 31) * (0.6 + crest);
        c.globalAlpha = (0.17 - depth * 0.1) * crest ** 2;
        c.setTransform(width, 0, 0, 1, x + 5 * cos(phase), y + (1 + depth) * sin(phase));
        c.fillRect(-1, 0, 2, 1 + depth);
      }
    }
    c.resetTransform();
  }
  return function draw(t: number) {
    c.clearRect(0, 0, 1536, 1024);
    c.globalCompositeOperation = 'lighter';

    c.fillStyle = '#c0ddff';
    stars.forEach(([x, y], i) => {
      c.globalAlpha = 0.3 + ((i * 11) % 17) / 50;
      c.beginPath();
      c.arc(x, y, 0.75 + ((i * 13) % 7) * 0.105, 0, tau);
      c.fill();
    });
    c.globalAlpha = 1;
    clouds.forEach((strip, layer) => {
      const offset = (t * (3 + layer * 4)) % 1536;
      const top = layer * 42;
      c.drawImage(strip, offset, top, 1536, 95);
      c.drawImage(strip, offset - 1536, top, 1536, 95);
    });
    drawWater(t);
    drawLanterns(t);
    bank.forEach(([x, y], i) => {
      const f = i * 2.4,
        speed = 0.39 + 0.06 * (i % 6),
        scale = y < 400 ? 0.53 : y < 600 ? 0.72 : 1;
      const pulse = pow(
        0.5 + 0.5 * sin(f + t * (1.04 + 0.18 * (i % 6)) + 0.43 * sin(0.72 * t + i)),
        2
      );
      light(
        x + scale * (16 * cos(speed * t + f) + 5 * sin(t + i)),
        y + scale * (12 * sin(speed * t + i) + 4 * cos(t + f)),
        scale * (2.6 + 0.5 * cos(f)),
        0.055 + 0.76 * pulse,
        6
      );
    });
    // 青年の周囲を高さと周期の異なる楕円で巡る。
    for (let i = 0; i < 19; i++) {
      const phase = i * 2.39996,
        ang = phase - (t * tau) / (10 + ((i * 7) % 11)) + 0.11 * sin(t + phase);
      const z = sin(ang),
        radius = 46 + ((i * 31) % 37) + 6 * sin(0.57 * t + i);
      const x = 125 + radius * cos(ang) + 6 * sin(t * 0.65 + i),
        y = 711 + ((i * 43) % 122) + z * 17 + 9 * sin(0.72 * t + phase) + 6 * cos(ang + i);
      c.save();
      if (z < 0) c.clip(cut, 'evenodd');
      light(
        x,
        y,
        2.9 + 0.7 * z,
        (0.78 + 0.21 * z) *
          (0.38 + 0.62 * pow(0.5 + 0.5 * sin(phase + t * (1.1 + (i % 5) * 0.25)), 1.5)),
        i % 6
      );
      c.restore();
    }
    // 手のひらから鳥居へ向かう光。
    for (let i = 0; i < 3; i++) {
      const p = ((t + 6 * i) % 18) / 18,
        u = p * p * (3 - 2 * p);
      const x = 168 + 1007 * u + sin(4 * PI * u) * 27,
        y = 761 - 460 * u - 118 * sin(PI * u) + 7 * sin(2 * t + i);
      light(x, y, 4.7 - 3.4 * u, Math.min(1, p * 18, (1 - p) * 8) * (0.94 - 0.56 * u), i);
    }
  };
}

export function NightScene() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    const draw = createRenderer(context);
    draw(time.current);
    if (!playing) return;
    let id = 0,
      last = 0;
    function frame(now: number) {
      if (last) time.current += Math.min(60, now - last) / 1000;
      last = now;
      draw(time.current);
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [playing]);
  const label = playing ? 'アニメーションを一時停止' : 'アニメーションを再生';
  return (
    <>
      <div className="night-scene">
        <div className="landscape">
          <img
            src="/images/night-shrine.png"
            width={1536}
            height={1024}
            alt="湖畔に立つ青年の手から、対岸の鳥居へ向かう光"
            fetchPriority="high"
          />
          <canvas ref={canvas} width={1536} height={1024} aria-hidden="true" />
        </div>
      </div>
      <button
        className="motion-toggle"
        type="button"
        title={label}
        aria-label={label}
        onClick={() => setPlaying(!playing)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M4 2l10 6-10 6z'} />
        </svg>
      </button>
    </>
  );
}
