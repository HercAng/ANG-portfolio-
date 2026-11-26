// 1. Crimson Matrix Rain Background
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
let matrixEnabled = true;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '01HCDANGMAPUAIT<>/{}[]#$%';
const fontSize = 14;
let drops = Array(Math.floor(window.innerWidth / fontSize)).fill(1);

function drawMatrix() {
  if (!matrixEnabled) return;
  ctx.fillStyle = 'rgba(5, 5, 5, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff1e27';
  ctx.font = `${fontSize}px monospace`;

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 45);

const matrixToggle = document.getElementById('matrix-toggle');
matrixToggle.addEventListener('click', () => {
  matrixEnabled = !matrixEnabled;
  matrixToggle.textContent = matrixEnabled ? '[MATRIX: ON]' : '[MATRIX: OFF]';
  if (!matrixEnabled) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
});

// 2. Mobile Menu Drawer
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.textContent = isOpen ? '[CLOSE]' : '[MENU]';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.textContent = '[MENU]';
  });
});

// 3. Mouse Spotlight Tracking
document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  });
});

// 4. Text Scramble Identity Decoder
const nameEl = document.getElementById('scramble-name');
const scrambleGlyphs = '!<>-_\\/[]{}—=+*^?#01';

function scrambleText(el) {
  const target = el.dataset.text;
  let iteration = 0;
  const timer = setInterval(() => {
    el.textContent = target
      .split('')
      .map((char, idx) => {
        if (char === ' ') return ' ';
        if (idx < iteration) return target[idx];
        return scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
      })
      .join('');
    if (iteration >= target.length) clearInterval(timer);
    iteration += 1 / 2;
  }, 28);
}

window.addEventListener('DOMContentLoaded', () => scrambleText(nameEl));
document.getElementById('redecode-btn').addEventListener('click', () => scrambleText(nameEl));

// 5. Locked Profile Photo Fallback
const profilePhoto = document.getElementById('profile-photo');
const avatarFallback = document.getElementById('avatar-fallback');

profilePhoto.addEventListener('error', () => {
  profilePhoto.hidden = true;
  avatarFallback.hidden = false;
});

// 6. Locked Interactive CLI Terminal
const cliOutput = document.getElementById('cli-output');
const cliForm = document.getElementById('cli-form');
const cliInput = document.getElementById('cli-input');

const cliCommands = {
  help: 'Available commands: whoami, skills, licenses, leadership, projects, socials, gmail, clear',
  whoami:
    'Herc Ceejay D. Ang (@hcdang)\n' +
    '• Currently 1st-Year BS Information Technology Student at Mapúa University Makati\n' +
    '• Ex-Media Coverage Head & Project Committee at Mapúa ICTC\n' +
    '• Gmail: hercang08@gmail.com',
  skills:
    'Verified Skills:\n' +
    '• C++ Programming | Python Programming\n' +
    '• HTML5, CSS3 & JavaScript Web Development\n' +
    '• Media Coverage, Visual Design & Project Committee Operations',
  licenses:
    'Licenses & Certifications:\n' +
    '• Leadership and Supervisory Skills (Certificate of Participation — Jan 30, 2026)',
  leadership:
    'Leadership & Organizations:\n' +
    '• Ex-Media Coverage Head & Project Committee — Mapúa ICTC\n' +
    '• Creatives Committee Member — The Glee Club (Mapúa SHS)\n' +
    '• Committee Member — Visual Arts Club (Mapúa SHS)',
  projects:
    'Featured Work:\n' +
    '• Mapúa ICTC Media & Event Coverage — Directed event documentation & creative deliverables.',
  socials:
    'Connected Channels:\n' +
    '• LinkedIn: https://www.linkedin.com/in/herc-ceejay-ang-51133a2a6/\n' +
    '• Gmail: hercang08@gmail.com\n' +
    '• Facebook: https://web.facebook.com/cj.dorao/\n' +
    '• Instagram: https://www.instagram.com/cejg_haha/',
  gmail: 'Direct Email: hercang08@gmail.com'
};

function runCliCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === 'clear') {
    cliOutput.innerHTML = '';
    return;
  }

  const cmdLine = document.createElement('div');
  cmdLine.className = 'cli-line cmd';
  cmdLine.textContent = `hcdang.dev:~$ ${raw}`;
  cliOutput.appendChild(cmdLine);

  const resLine = document.createElement('div');
  resLine.className = 'cli-line res';
  resLine.textContent =
    cliCommands[cmd] || `Command not found: "${cmd}". Type "help" for valid commands.`;
  cliOutput.appendChild(resLine);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

cliForm.addEventListener('submit', (e) => {
  e.preventDefault();
  runCliCommand(cliInput.value);
  cliInput.value = '';
});

document.querySelectorAll('.chip-cmd').forEach((chip) => {
  chip.addEventListener('click', () => runCliCommand(chip.dataset.cmd));
});

document.getElementById('clear-cli-btn').addEventListener('click', () => {
  cliOutput.innerHTML = '';
});

// 7. Skills Filter
document.querySelectorAll('#skill-filters .filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#skill-filters .filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('#skills-grid .card').forEach((card) => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? 'flex' : 'none';
    });
  });
});

// 8. Featured Work Log Modal
const workModal = document.getElementById('work-modal');
document.getElementById('inspect-work-btn').addEventListener('click', () => {
  workModal.hidden = false;
});
document.getElementById('close-work-modal').addEventListener('click', () => {
  workModal.hidden = true;
});

// 9. Copy Buttons, Direct Gmail Composer & Toast
const toast = document.getElementById('toast');
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(btn.dataset.copy);
    showToast(`Copied: ${btn.dataset.copy}`);
  });
});

document.getElementById('gmail-composer').addEventListener('submit', (e) => {
  e.preventDefault();
  const sender = encodeURIComponent(document.getElementById('mail-sender').value.trim());
  const subject = encodeURIComponent(document.getElementById('mail-subject').value.trim());
  const body = encodeURIComponent(
    `${document.getElementById('mail-body').value.trim()}\n\n— Sent from hcdang.dev by ${decodeURIComponent(sender)}`
  );
  window.location.href = `mailto:hercang08@gmail.com?subject=${subject}&body=${body}`;
});