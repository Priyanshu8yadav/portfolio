// --- 1. MATRIX RAIN EFFECT (BOOTLOADER) ---
function initMatrixRain() {
  const container = document.getElementById('matrix-rain');
  if (!container) return;
  
  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~'.split('');
  const fontSize = 14;
  const columns = width / fontSize;
  const drops = [];
  
  for (let x = 0; x < columns; x++) {
    drops[x] = 1;
  }
  
  let rainInterval = setInterval(() => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = '#00FFFF'; // Cyber Cyan for rain
    ctx.font = fontSize + 'px monospace';
    
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);
      
      if (drops[i] * fontSize > height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }, 33);
  
  // Return cleanup function
  return () => {
    clearInterval(rainInterval);
    container.innerHTML = '';
  };
}

let cleanupMatrix = null;

// --- 2. BOOTLOADER SEQUENCE ---
const bootText = [
  "INITIALIZING KERNEL v9.0.4...",
  "MOUNTING VIRTUAL FILE SYSTEMS... [OK]",
  "LOADING NEURAL WEIGHTS (YOLOv8)... [OK]",
  "BYPASSING SECURITY PROTOCOLS... [OK]",
  "ESTABLISHING UPLINK TO PRIYANSHU YADAV...",
  "SYS.ONLINE."
];

const bootContainer = document.getElementById('boot-text');
const progressBar = document.getElementById('progress-bar');
const bootloader = document.getElementById('bootloader');
const mainContent = document.getElementById('main-content');

let currentLine = 0;

function typeLine() {
  if (currentLine < bootText.length) {
    const p = document.createElement('div');
    p.textContent = "> " + bootText[currentLine];
    bootContainer.appendChild(p);
    
    // update progress bar
    progressBar.style.width = `${((currentLine + 1) / bootText.length) * 100}%`;
    
    currentLine++;
    setTimeout(typeLine, Math.random() * 150 + 100);
  } else {
    setTimeout(() => {
      bootloader.style.opacity = '0';
      bootloader.style.transition = 'opacity 0.5s';
      setTimeout(() => {
        bootloader.style.display = 'none';
        if (cleanupMatrix) cleanupMatrix();
        document.body.classList.remove('loading');
        mainContent.style.display = 'block';
        mainContent.style.opacity = '1';
        initCanvas(); // Initialize main background canvas after boot
        initDecipher(); // Start deciphering texts currently in view
      }, 500);
    }, 600);
  }
}

// Start boot sequence
window.addEventListener('load', () => {
  cleanupMatrix = initMatrixRain();
  setTimeout(typeLine, 300);
});

// --- 3. CUSTOM CROSSHAIR CURSOR & MOUSE COORD ---
const cursorX = document.getElementById('cursor-x');
const cursorY = document.getElementById('cursor-y');
const cursorDot = document.getElementById('cursor-dot');
const coordDisplay = document.getElementById('mouse-coord');

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  cursorX.style.top = `${mouseY}px`;
  cursorY.style.left = `${mouseX}px`;
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
  
  coordDisplay.textContent = `X:${mouseX.toString().padStart(4, '0')} Y:${mouseY.toString().padStart(4, '0')}`;
});

// Hover states for interactive elements
const interactiveElements = document.querySelectorAll('a, .interactive');

interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('hovering');
  });
  
  el.addEventListener('mouseleave', () => {
    document.body.classList.remove('hovering');
  });
});

// --- 4. INTERACTIVE CANVAS GRID ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
const gridSize = 40;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;
}

window.addEventListener('resize', resizeCanvas);

function drawGrid() {
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 1;

  // Draw base grid
  ctx.beginPath();
  for (let x = 0; x <= width; x += gridSize) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = 0; y <= height; y += gridSize) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // Draw mouse interaction square
  if (mouseX && mouseY) {
    const gridX = Math.floor(mouseX / gridSize) * gridSize;
    const gridY = Math.floor(mouseY / gridSize) * gridSize;
    
    ctx.fillStyle = 'rgba(228, 255, 0, 0.1)'; // Yellow accent
    ctx.fillRect(gridX, gridY, gridSize, gridSize);
  }

  requestAnimationFrame(drawGrid);
}

function initCanvas() {
  resizeCanvas();
  drawGrid();
}

// --- 5. TEXT DECIPHER EFFECT ---
const chars = '!<>-_\\\\/[]{}—=+*^?#_';
function decipherText(element) {
  if (element.dataset.deciphered === 'true') return;
  element.dataset.deciphered = 'true';
  
  const targetText = element.dataset.target;
  let iterations = 0;
  
  const interval = setInterval(() => {
    element.innerText = targetText.split('').map((char, index) => {
      if (index < iterations) return char;
      if (char === ' ') return ' ';
      return chars[Math.floor(Math.random() * chars.length)];
    }).join('');
    
    if (iterations >= targetText.length) {
      clearInterval(interval);
      element.innerText = targetText;
    }
    
    iterations += 1 / 3; // speed of decipher
  }, 30);
}

function initDecipher() {
  const decipherElements = document.querySelectorAll('.decipher-text');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        decipherText(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  decipherElements.forEach(el => observer.observe(el));
}

// --- 6. SCROLL FALLBACK FOR CLIP REVEAL ---
if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
  const scrollElements = document.querySelectorAll('.clip-reveal');
  
  scrollElements.forEach(el => {
    el.style.clipPath = 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'clip-path 0.8s cubic-bezier(0.86, 0, 0.07, 1), transform 0.8s ease-out';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  scrollElements.forEach((el) => {
    observer.observe(el);
  });
}
