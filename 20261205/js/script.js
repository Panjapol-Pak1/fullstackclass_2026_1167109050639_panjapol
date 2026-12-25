/* =========================================================
   PAK. Portfolio — script.js
   ส่วนที่แก้ไขบ่อย: SKILLS และ PROJECTS ด้านบน
   ========================================================= */
'use strict';

/* ---------- ข้อมูลที่แก้ไขได้ ---------- */

// level: ใส่ตัวเลข 0-100 เมื่อต้องการแสดงระดับ / null = ไม่แสดงเปอร์เซ็นต์
const SKILLS = [
  { name: 'HTML',       icon: 'fa-brands fa-html5',      color: '#d9480f', level: null, desc: 'ภาษาสำหรับวางโครงสร้างและเนื้อหาของหน้าเว็บ' },
  { name: 'CSS',        icon: 'fa-brands fa-css3-alt',   color: '#1864ab', level: null, desc: 'ภาษาสำหรับตกแต่ง จัดเลย์เอาต์ และทำแอนิเมชันบนเว็บ' },
  { name: 'JavaScript', icon: 'fa-brands fa-js',         color: '#9c7a00', level: null, desc: 'ภาษาที่ทำให้หน้าเว็บโต้ตอบกับผู้ใช้ได้' },
  { name: 'Python',     icon: 'fa-brands fa-python',     color: '#2b6a9b', level: null, desc: 'ภาษาอ่านง่าย ใช้ได้ทั้งงานเขียนสคริปต์ ข้อมูล และ AI' },
  { name: 'C',          text: 'C',                       color: '#5c6bc0', level: null, desc: 'ภาษาพื้นฐานที่ช่วยให้เข้าใจหน่วยความจำและการทำงานของคอมพิวเตอร์' },
  { name: 'Java',       icon: 'fa-brands fa-java',       color: '#c2410c', level: null, desc: 'ภาษาเชิงวัตถุที่ทำงานได้หลายแพลตฟอร์ม' }
];

// เพิ่มผลงานใหม่: คัดลอก { ... } แล้วต่อท้ายใน array
// url: ใส่ลิงก์จริง (https://...) ปุ่ม View Project จะแสดงเอง
const PROJECTS = [
  {
    image: 'assets/projects/evaluation-placeholder.svg',
    title: 'ระบบประเมินผลการปฏิบัติราชการบุคลากรสายวิชาการ คณะวิทยาศาสตร์และเทคโนโลยี',
    titleEn: 'Academic Personnel Performance Evaluation System',
    category: 'Team Project',
    description: 'โปรเจกต์ที่พัฒนาร่วมกันเป็นทีม รายละเอียดเพิ่มเติมจะอัปเดตเร็ว ๆ นี้',
    technologies: ['รออัปเดต'],
    details: '',   // รายละเอียดการทำงานของระบบ (เติมภายหลัง)
    role: '',      // หน้าที่ของคุณในทีม (เติมภายหลัง)
    url: ''
  },
  {
    image: 'assets/projects/foundit-placeholder.svg',
    title: 'FoundIt',
    titleEn: 'Lost & Found Platform',
    category: 'Web Project',
    description: 'เว็บหาของหาย',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    details: '',
    role: '',
    url: 'https://foundit-online.infinityfreeapp.com/'
  }
];

/* ---------- ตัวช่วย ---------- */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

// สร้าง element แบบปลอดภัย (ไม่ใช้ innerHTML กับข้อมูล)
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
const icon = (classes) => el('i', { className: classes, ariaHidden: 'true' });

/* ---------- Preloader ---------- */
function initPreloader() {
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    root.classList.add('loaded');
  };
  const wait = reducedMotion.matches ? 0 : 1100;
  // รอให้โหลดเสร็จ แต่ไม่ค้างเกิน 3 วินาทีแม้ CDN ช้า
  addEventListener('load', () => setTimeout(finish, wait), { once: true });
  setTimeout(finish, 3000);
}

/* ---------- Render: Skills & Projects ---------- */
function renderSkills() {
  const cards = SKILLS.map((skill) => {
    const hasLevel = Number.isFinite(skill.level);
    const meter = el('div', { className: hasLevel ? 'meter' : 'meter meter--open', ariaHidden: 'true' }, el('i'));
    if (hasLevel) meter.style.setProperty('--level', `${Math.min(100, Math.max(0, skill.level))}%`);

    const badge = el('span', { className: 'skill__icon', ariaHidden: 'true' }, skill.icon ? icon(skill.icon) : skill.text);
    badge.style.setProperty('--brand', skill.color);

    return el('article', { className: 'card glass skill reveal' },
      badge,
      el('h3', { textContent: skill.name }),
      el('p', { textContent: skill.desc }),
      meter,
      hasLevel && el('span', { className: 'level', textContent: `${skill.level}%` })
    );
  });
  $('#skillGrid').append(...cards);
}

function projectLink(project) {
  // แสดงเฉพาะ URL จริงที่ขึ้นต้นด้วย http/https
  if (!/^https?:\/\//i.test(project.url)) return null;
  return el('a', { className: 'btn btn--ghost btn--small', href: project.url, target: '_blank', rel: 'noopener noreferrer' }, 'View Project ', icon('fa-solid fa-arrow-up-right-from-square'));
}

function renderProjects() {
  const cards = PROJECTS.map((project) => {
    const details = el('button', { type: 'button', className: 'btn btn--primary btn--small magnetic' }, 'View Details ', icon('fa-solid fa-magnifying-glass'));
    details.addEventListener('click', () => openModal(project));

    return el('article', { className: 'card glass project reveal' },
      el('div', { className: 'project__thumb' }, el('img', { src: project.image, alt: `ภาพตัวอย่าง ${project.titleEn}`, loading: 'lazy' })),
      el('div', { className: 'project__body' },
        el('span', { className: 'badge', textContent: project.category }),
        el('h3', { textContent: project.title }),
        el('p', { className: 'project__en', textContent: project.titleEn, lang: 'en' }),
        el('p', { className: 'project__desc', textContent: project.description }),
        el('ul', { className: 'tags', ariaLabel: 'Technologies used' }, ...project.technologies.map((t) => el('li', { textContent: t }))),
        el('div', { className: 'project__actions' }, details, projectLink(project))
      )
    );
  });

  const comingSoon = el('article', { className: 'card glass project project--soon reveal' },
    icon('fa-solid fa-seedling'),
    el('h3', { textContent: 'More coming soon' }),
    el('p', { className: 'project__desc', textContent: 'พื้นที่สำหรับผลงานชิ้นต่อไป' })
  );
  $('#projectGrid').append(...cards, comingSoon);
}

/* ---------- Modal ---------- */
function openModal(project) {
  const pending = 'รออัปเดตข้อมูล';
  $('#modalBody').replaceChildren(
    el('h3', { id: 'modalTitle', textContent: project.title }),
    el('p', { className: 'project__en', textContent: project.titleEn }),
    el('h4', { textContent: 'รายละเอียด' }),
    el('p', { textContent: project.details || pending }),
    el('h4', { textContent: 'หน้าที่ของฉัน' }),
    el('p', { textContent: project.role || pending }),
    el('h4', { textContent: 'เทคโนโลยีที่ใช้' }),
    el('p', { textContent: project.technologies.join(', ') })
  );
  $('#modal').showModal();
}

function initModal() {
  const modal = $('#modal');
  $('#modalClose').addEventListener('click', () => modal.close());
  // คลิกพื้นหลังเพื่อปิด
  modal.addEventListener('click', (e) => {
    const box = modal.getBoundingClientRect();
    if (e.target === modal && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) modal.close();
  });
}

/* ---------- Navigation ---------- */
function initNav() {
  const menu = $('#navMenu');
  const burger = $('#burger');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
    burger.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('click', (e) => !e.target.closest('.nav') && setMenu(false));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
}

/* ---------- Scroll: progress, เมนู active, back to top ---------- */
function initScroll() {
  const bar = $('#progress');
  const toTop = $('#toTop');
  const sections = $$('main > section');
  const links = $$('#navMenu a');
  let ticking = false;

  const update = () => {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    toTop.classList.toggle('show', scrollY > 500);

    let current = sections[0];
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = s; });
    if (max - scrollY < 4) current = sections[sections.length - 1];
    links.forEach((a) => {
      const active = a.hash === `#${current.id}`;
      a.classList.toggle('active', active);
      active ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    });
    ticking = false;
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' }));
  update();
}

/* ---------- Scroll Reveal ---------- */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('visible', 'done'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      const delay = order++ * 90;
      target.style.setProperty('--delay', `${delay}ms`);
      target.classList.add('visible');
      // ล้าง filter/delay หลังแสดงเสร็จ เพื่อให้ hover ลื่นและ blur ของกระจกทำงาน
      setTimeout(() => target.classList.add('done'), delay + 800);
      observer.unobserve(target);
    });
  }, { threshold: 0.12 });
  items.forEach((i) => observer.observe(i));
}

/* ---------- ชื่อแบบ Text Reveal + ข้อความสลับ ---------- */
function initText() {
  const name = $('#heroName');
  name.setAttribute('aria-label', 'Panjapol Suwanarangsee');
  let index = 0;
  $$(':scope > span', name).forEach((line) => {
    const chars = [...line.textContent].map((c) => {
      const span = el('span', { className: 'char', textContent: c, ariaHidden: 'true' });
      span.style.setProperty('--i', index++);
      return span;
    });
    line.replaceChildren(...chars);
  });

  if (reducedMotion.matches) return;
  const phrases = [
    'I love building things through code.',
    'ชอบเทคโนโลยีและความคิดสร้างสรรค์',
    'Playing games & listening to music.'
  ];
  const output = $('#typing');
  let phrase = 0;
  let length = phrases[0].length;
  let deleting = true;

  const tick = () => {
    // แยกตาม grapheme เพื่อไม่ให้สระและวรรณยุกต์ไทยแตก
    const letters = window.Intl?.Segmenter
      ? [...new Intl.Segmenter('th', { granularity: 'grapheme' }).segment(phrases[phrase])].map((s) => s.segment)
      : [...phrases[phrase]];
    length = Math.min(letters.length, length + (deleting ? -1 : 1));
    output.textContent = letters.slice(0, length).join('');
    let wait = deleting ? 30 : 60;
    if (!deleting && length === letters.length) { deleting = true; wait = 2200; }
    else if (deleting && length <= 0) { deleting = false; phrase = (phrase + 1) % phrases.length; length = 0; wait = 350; }
    setTimeout(tick, wait);
  };
  setTimeout(tick, 3500);
}

/* ---------- ของตกแต่งลอย ---------- */
function initDecorations() {
  const shapes = ['✦', '♥', '○', '★', '△', '◇'];
  const colors = ['#a78bfa', '#f472b6', '#60a5fa', '#22c3d6'];
  // [ซ้าย%, บน%] วางไว้ใกล้ขอบจอ เพื่อไม่บังข้อความ
  const spots = [[5, 18], [92, 14], [47, 9], [3, 58], [95, 48], [44, 92], [88, 85], [10, 86], [55, 78], [97, 68], [2, 36], [70, 6], [25, 96], [76, 94]];
  $('#decorations').append(...spots.map(([x, y], i) => {
    const d = el('i', { className: 'deco', textContent: shapes[i % shapes.length] });
    d.style.left = `${x}%`;
    d.style.top = `${y}%`;
    d.style.setProperty('--c', colors[i % colors.length]);
    d.style.setProperty('--s', `${14 + (i % 4) * 6}px`);
    d.style.setProperty('--d', `${5 + (i % 5)}s`);
    d.style.setProperty('--delay', `-${i * 0.7}s`);
    return d;
  }));
}

/* ---------- เอฟเฟกต์ตามเมาส์: cursor, แสงบนการ์ด, magnetic, parallax ---------- */
function initPointer() {
  const cursor = $('#cursor');
  const layers = $$('[data-depth]');
  const enabled = () => finePointer.matches && !reducedMotion.matches;

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !enabled()) return;
    cursor.classList.add('on');
    // ต้องใช้ translate (ไม่ใช่ transform) ไม่อย่างนั้น scale ตอน hover จะคูณตำแหน่งจนวงกลมหลุดจากเมาส์
    cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
    cursor.classList.toggle('hover', !!e.target.closest('a, button, input, textarea, .card'));

    const card = e.target.closest('.card');
    if (card) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }

    if (scrollY < innerHeight) {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      layers.forEach((layer) => {
        layer.style.setProperty('--px', `${x * layer.dataset.depth}px`);
        layer.style.setProperty('--py', `${y * layer.dataset.depth}px`);
      });
    }
  }, { passive: true });
  root.addEventListener('mouseleave', () => cursor.classList.remove('on'));

  $$('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !enabled()) return;
      const r = button.getBoundingClientRect();
      button.style.setProperty('--tx', `${(e.clientX - r.left - r.width / 2) * 0.18}px`);
      button.style.setProperty('--ty', `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
    });
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--tx');
      button.style.removeProperty('--ty');
    });
  });
}

/* ---------- Light / Dark Mode ---------- */
function initTheme() {
  const toggle = $('#themeToggle');
  const paint = () => {
    const dark = root.dataset.theme === 'dark';
    toggle.firstElementChild.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    toggle.setAttribute('aria-label', dark ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด');
  };
  toggle.addEventListener('click', () => {
    const apply = () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('pak-theme', root.dataset.theme); } catch { /* โหมดส่วนตัว */ }
      paint();
    };
    if (!document.startViewTransition || reducedMotion.matches) return apply();
    const r = toggle.getBoundingClientRect();
    root.style.setProperty('--vx', `${r.left + r.width / 2}px`);
    root.style.setProperty('--vy', `${r.top + r.height / 2}px`);
    document.startViewTransition(apply);
  });
  paint();
}

/* ---------- Toast และคัดลอกข้อความ ---------- */
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function initCopy() {
  $$('[data-copy]').forEach((button) => button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`คัดลอกแล้ว: ${value}`);
    } catch {
      showToast(`คัดลอกอัตโนมัติไม่ได้ กรุณาพิมพ์: ${value}`);
    }
  }));
}

/* ---------- Contact Form ---------- */
function initForm() {
  const form = $('#contactForm');
  const success = $('#success');
  const fields = $$('input, textarea', form);
  const emailPattern = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

  const reject = (invalid, message) => {
    invalid.forEach((f) => f.setAttribute('aria-invalid', 'true'));
    alert(message);
    invalid[0].focus();
  };

  form.addEventListener('input', (e) => {
    e.target.removeAttribute('aria-invalid');
    success.hidden = true;
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();  // เวอร์ชัน Frontend: ยังไม่ส่งข้อมูลไปที่ Server
    success.hidden = true;
    fields.forEach((f) => f.removeAttribute('aria-invalid'));

    const empty = fields.filter((f) => !f.value.trim());
    if (empty.length) return reject(empty, 'กรุณากรอกข้อมูลให้ครบทุกช่อง');

    const email = form.elements.email;
    if (!emailPattern.test(email.value.trim())) return reject([email], 'รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง');

    const name = form.elements.name.value.trim();
    alert('ส่งข้อความเสร็จสิ้น');
    form.reset();
    $('#successText').textContent = `ขอบคุณ ${name} ข้อมูลผ่านการตรวจสอบแล้ว (เวอร์ชันสาธิต ยังไม่ได้ส่งถึงผู้รับ)`;
    success.hidden = false;
    const r = success.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top);
  });
}

/* ---------- Easter Egg: ดาวและหัวใจ ---------- */
function burst(x, y) {
  if (reducedMotion.matches) return;
  const symbols = ['⭐', '💜', '✨', '💖', '🌟'];
  for (let i = 0; i < 14; i++) {
    const angle = (Math.PI * 2 * i) / 14;
    const distance = 60 + Math.random() * 70;
    const piece = el('span', { className: 'burst', textContent: symbols[i % symbols.length], ariaHidden: 'true' });
    piece.style.left = `${x - 11}px`;
    piece.style.top = `${y - 11}px`;
    piece.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    piece.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
    piece.addEventListener('animationend', () => piece.remove());
    document.body.append(piece);
  }
}

function initEasterEgg() {
  const logo = $('#logo');
  let clicks = 0;
  logo.addEventListener('click', () => {
    const r = logo.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2);
    if (++clicks % 5 === 0) showToast('เจอความลับแล้ว! ขอให้วันนี้เป็นวันที่ดีนะ 💜');
  });
}

/* ---------- เริ่มทำงาน ---------- */
initPreloader();
renderSkills();
renderProjects();
initText();
initDecorations();
initModal();
initNav();
initScroll();
initReveal();
initPointer();
initTheme();
initCopy();
initForm();
initEasterEgg();
