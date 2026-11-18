document.getElementById('year').textContent = new Date().getFullYear();

// Navbar responsif
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

window.addEventListener('resize', () => { 
  if (window.innerWidth > 1024) closeMenu(); 
});

document.addEventListener('click', e => {
  if (!navLinks.classList.contains('open')) return;
  if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
});

document.addEventListener('keydown', e => { 
  if (e.key === 'Escape') closeMenu(); 
});

// Modal karier
const jobModal = document.getElementById('jobModal');

function openJobModal(posisi) {
  document.getElementById('jobPosisi').value = posisi;
  jobModal.style.display = 'grid';
  document.body.style.overflow = 'hidden';
}

function closeJobModal() {
  jobModal.style.display = 'none';
  document.body.style.overflow = '';
  document.getElementById('jobForm').reset();
}

jobModal.addEventListener('click', e => { 
  if (e.target === jobModal) closeJobModal(); 
});

document.addEventListener('keydown', e => { 
  if (e.key === 'Escape' && jobModal.style.display === 'grid') closeJobModal(); 
});

document.getElementById('jobForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('jobNama').value.trim();
  const usia = document.getElementById('jobUsia').value.trim();
  const domisili = document.getElementById('jobDomisili').value.trim();
  const posisi = document.getElementById('jobPosisi').value;
  const message = `Halo saya ingin melamar pekerjaan\nNama: ${nama}\nUsia: ${usia}\nDomisili: ${domisili}\nPosisi: ${posisi}`;
  const url = `https://wa.me/6285282972604?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
  closeJobModal();
});

// Switcher program
let currentProgram = 'live';

function setProgramType(type) {
  currentProgram = type;
  const btnLive = document.getElementById('btnLive');
  const btnGo = document.getElementById('btnGo');
  const title = document.getElementById('formTitle');
  const desc = document.getElementById('formDesc');
  const programInput = document.getElementById('selectedProgram');
  const liveFields = document.getElementById('dynamicLiveFields');
  const goFields = document.getElementById('dynamicGoFields');
  const submitBtn = document.getElementById('submitBtn');

  if (type === 'live') {
    btnLive.classList.add('active');
    btnGo.classList.remove('active');
    title.textContent = 'Pendaftaran Host Agency LIVE';
    desc.textContent = 'Isi identitas diri untuk registrasi sesi casting dan evaluasi awal host live streaming.';
    programInput.value = 'Host Agency LIVE';
    liveFields.style.display = 'block';
    goFields.style.display = 'none';
    submitBtn.textContent = 'Kirim Pendaftaran via WhatsApp ↗';
  } else {
    btnGo.classList.add('active');
    btnLive.classList.remove('active');
    title.textContent = 'Pendaftaran Kreator Agency GO';
    desc.textContent = 'Isi data diri untuk program akselerasi pertumbuhan followers, monetisasi, dan partnership TikTok GO.';
    programInput.value = 'Kreator Agenvcy GO';
    liveFields.style.display = 'none';
    goFields.style.display = 'block';
    submitBtn.textContent = 'Kirim Pendaftaran via WhatsApp ↗';
  }
}

function applyCategory(program, categoryValue) {
  setProgramType(program);
  if (program === 'live') {
    const liveSelect = document.getElementById('kategoriLive');
    if (liveSelect) liveSelect.value = categoryValue;
  } else {
    const goSelect = document.getElementById('nicheGo');
    if (goSelect) goSelect.value = categoryValue;
  }
  const daftarSection = document.getElementById('daftar');
  if (daftarSection) daftarSection.scrollIntoView({ behavior: 'smooth' });
}

// Kirim pendaftaran ke WhatsApp
const regForm = document.getElementById('registrationForm');
if (regForm) {
  regForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!regForm.reportValidity()) return;

    const getVal = id => document.getElementById(id)?.value?.trim() || '-';
    const program = getVal('selectedProgram');

    let dynamicText = '';
    if (currentProgram === 'live') {
      dynamicText = [
        'Kategori Host: ' + getVal('kategoriLive'),
        'Pengalaman Live: ' + getVal('pengalamanLive')
      ].join('\n');
    } else {
      dynamicText = [
        'Niche Konten: ' + getVal('nicheGo'),
        'Followers Saat Ini: ' + getVal('followersGo')
      ].join('\n');
    }

    const messageLines = [
      '⚡ *REGISTRASI KREATOR - RICH ENTERTAINMENT* ⚡',
      '----------------------------------------',
      '📌 *Program:* ' + program,
      '👤 *Nama Lengkap:* ' + getVal('nama'),
      '🎂 *Usia:* ' + getVal('usia') + ' tahun',
      '📱 *WhatsApp:* ' + getVal('telepon'),
      '📍 *Domisili:* ' + getVal('domisili'),
      '🔗 *Username TikTok:* ' + getVal('akun'),
      '----------------------------------------',
      dynamicText,
      '----------------------------------------',
      '📝 *Target / Motivasi:*',
      getVal('targetKarier')
    ];

    const finalMessage = messageLines.join('\n');
    const waUrl = 'https://wa.me/6285282972604?text=' + encodeURIComponent(finalMessage);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

(function () {
  const lightbox = document.getElementById('imgLightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  if (!lightbox) return;

  let lastFocus = null;

  function openLightbox(src, alt, caption) {
    lastFocus = document.activeElement;
    lbImg.src = src;
    lbImg.alt = alt || '';
    lbCap.textContent = caption || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lbImg.src = '';
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('.event-card').forEach(function (card) {
    const img = card.querySelector('img');
    if (!img) return;

    const title = card.querySelector('h3');
    card.classList.add('is-clickable');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Lihat gambar: ' + (title ? title.textContent.trim() : img.alt));

    const show = function () {
      openLightbox(img.currentSrc || img.src, img.alt, title ? title.textContent.trim() : '');
    };

    card.addEventListener('click', show);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        show();
      }
    });
  });

  // Tutup: klik area gelap, tombol ×, atau tombol Esc
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target === lbClose) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });
})();
