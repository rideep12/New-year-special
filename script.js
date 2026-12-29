// Floating rose petals
const petalContainer = document.getElementById('petals');
const symbols = ['🌸', '🌹', '✨', '❤️'];
for (let i = 0; i < 18; i++) {
  const el = document.createElement('span');
  el.className = 'petal';
  el.textContent = symbols[i % symbols.length];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = 7 + Math.random() * 8 + 's';
  el.style.animationDelay = Math.random() * 6 + 's';
  petalContainer.appendChild(el);
}

// Surprises (Bengali + English romantic promises)
const surprises = [
  "Promise #1: An evening walk by the Ganga, endless adda, and holding your hand through every quiet moment. 🌅",
  "Promise #2: Unlimited phuchka, Momos ,Chocolates, and my handmade Coffee dates—whenever you say the word! ☕",
  "Promise #3: No more disappearing one-time photos… one day we'll fill an entire album with our happiest smiles. 📸",
  "Promise #4: Just like Radha & Krishna's eternal love, Just like Mahadev & Mata Parvati I promise to always respect you, care for you, and stand by you. 🦚"
];

function revealSurprise(index, btn) {
  document.getElementById('surpriseBox').textContent = surprises[index];
  btn.style.background = 'rgba(247, 201, 109, 0.28)';
}

// Playful "Let me think" button
function moveButton() {
  const btn = document.getElementById('noBtn');
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 40 - 20;
  btn.style.transform = `translate(${x}px, ${y}px)`;
}

function sayYes() {
  document.getElementById('yesMessage').classList.remove('hidden');
  document.getElementById('noBtn').style.display = 'none';
  drawHeart();
}

// Live Turtle-style Canvas Engine
const canvas = document.getElementById('turtleCanvas');
const ctx = canvas.getContext('2d');
let animId = null;

function resetCanvas() {
  if (animId) cancelAnimationFrame(animId);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawHeart() {
  resetCanvas();
  let t = 0;
  ctx.strokeStyle = '#ff4d79';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#ff4d79';
  ctx.shadowBlur = 10;

  function step() {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 + 12;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const px = cx + x * 8.5;
    const py = cy + y * 8.5;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    t += 0.08;
    if (t <= Math.PI * 2 + 0.1) {
      animId = requestAnimationFrame(step);
    } else {
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#f7c96d';
      ctx.font = 'bold 20px "Dancing Script", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('I Love You Forever', cx, cy + 145);
    }
  }
  step();
}

function drawRadhaKrishna() {
  resetCanvas();
  let angle = 0;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2 + 10;

  // Draw glowing background halo first
  ctx.beginPath();
  ctx.arc(cx, cy - 20, 95, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy - 20, 95);
  grad.addColorStop(0, 'rgba(77, 184, 255, 0.35)');
  grad.addColorStop(1, 'rgba(20, 8, 20, 0)');
  ctx.fillStyle = grad;
  ctx.fill();

  function step() {
    // Stylized flute (bansuri) + peacock feather spiral drawn progressively
    if (angle < 1) {
      // Golden Flute
      ctx.strokeStyle = '#f7c96d';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - 105, cy + 60);
      ctx.lineTo(cx - 105 + 210 * angle, cy + 60 - 40 * angle);
      ctx.stroke();
    } else if (angle < 2.2) {
      // Peacock feather eye rings
      const p = angle - 1;
      ctx.strokeStyle = p < 0.4 ? '#1e90ff' : p < 0.8 ? '#00c896' : '#f7c96d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 75, 22 + p * 18, 30 + p * 22, 0.2, 0, Math.PI * 2 * Math.min(1, p * 2));
      ctx.stroke();
    } else {
      ctx.fillStyle = '#fff5f8';
      ctx.font = 'bold 22px "Dancing Script", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('Radha & Krishna', cx, cy + 125);
      ctx.fillStyle = '#f7c96d';
      ctx.font = '15px "Hind Siliguri", sans-serif';
      ctx.fillText('রাধে কৃষ্ণ — চিরন্তন ভালোবাসা', cx, cy + 150);
      return;
    }
    angle += 0.03;
    animId = requestAnimationFrame(step);
  }
  step();
}

// Draw heart on initial load
drawHeart();
// Built-in Happy New Year 2027 Fireworks Animation
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');
let particles = [];

const fwColors = ['#ff4d79', '#f7c96d', '#4db8ff', '#ff99c8', '#ffffff', '#00f5d4'];

function createFirework(x, y) {
  const count = 42;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = 1.5 + Math.random() * 3.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.014 + Math.random() * 0.015,
      color: fwColors[Math.floor(Math.random() * fwColors.length)],
      size: 2 + Math.random() * 2.5
    });
  }
}

function launchBurst() {
  const x = 80 + Math.random() * (fwCanvas.width - 160);
  const y = 50 + Math.random() * (fwCanvas.height - 140);
  createFirework(x, y);
}

function animateFireworks() {
  fwCtx.fillStyle = 'rgba(10, 4, 16, 0.22)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

  particles = particles.filter((p) => p.alpha > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04; // gentle gravity
    p.alpha -= p.decay;

    fwCtx.save();
    fwCtx.globalAlpha = Math.max(p.alpha, 0);
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }

  requestAnimationFrame(animateFireworks);
}

// Start automatic fireworks + celebratory loop
launchBurst();
setInterval(launchBurst, 1400);
animateFireworks();