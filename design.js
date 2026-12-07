'use strict';

const coverColors = {
  mandarin:['#7c2d12','#fde68a'], inggris:['#1e3a8a','#bfdbfe'], prancis:['#4c1d95','#ddd6fe'],
  informatika:['#0f3d3e','#99f6e4'], ekonomi:['#3f3f12','#fef08a'], matematika:['#1f2a44','#c7d2fe'],
  'matematika-lanjut':['#312e81','#e0e7ff'], biologi:['#14532d','#bbf7d0'], fisika:['#422006','#fed7aa'],
  kimia:['#164e63','#a5f3fc'], pinyin:['#1d3a24','#c8f169']
};
const iconPaths = {play:'M8 5l12 7-12 7z',info:'M12 11v5m0-8h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',plus:'M12 5v14M5 12h14',check:'m5 12 4 4L19 6',close:'m6 6 12 12M6 18 18 6',audio:'M4 9v6h4l5 4V5L8 9H4m13 0a5 5 0 010 6m3-8a8 8 0 010 10'};
function lineIcon(name) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[name]}"/></svg>`;
}
function coverFor(lesson) {
  const [id,,glyph] = Object.values(catalogSubjects).flat().find(item => item[1] === lesson.subject);
  if (lesson.id === 'mandarin') return {glyph:'mā má', colors:coverColors.pinyin};
  return {glyph,colors:coverColors[id]};
}
function coverStyle(colors) {
  return `--poster-bg:${colors[0]};--poster-text:${colors[1]}`;
}
const savedKey = 'dikit-dulu-saved-v1';
const toneMp3 = 'https://upload.wikimedia.org/wikipedia/commons/transcoded/6/64/Zh-pinyin_tones_with_ma.ogg/Zh-pinyin_tones_with_ma.ogg.mp3';
let savedIds = [];
try { const raw = JSON.parse(localStorage.getItem(savedKey)); if (Array.isArray(raw)) savedIds = raw.filter(id => lessons.some(item => item.id === id)); } catch {}
function saveButton(id) {
  const saved = savedIds.includes(id);
  return `<button type="button" class="round-action" data-save="${id}" aria-label="${saved ? 'Hapus dari' : 'Tambahkan ke'} Daftarku" aria-pressed="${saved}">${lineIcon(saved ? 'check' : 'plus')}</button>`;
}
function percent(lesson) {
  const attempt = progress.attempts?.[lesson.id];
  return attempt ? Math.round(attempt.score / lesson.quiz.length * 100) : progress.status?.[lesson.id] === 'done' ? 100 : 0;
}
function moduleSections(lesson) {
  return [['material-heading','Materi','Pelajari konsep utama.'],['example-heading','Contoh','Ikuti contoh langkah demi langkah.'],
    ...(lesson.pitfall ? [['pitfall-heading','Kesalahan umum','Kenali hal yang sering tertukar.']] : []),
    ...(lesson.audio ? [['listen-heading','Dengarkan','Putar dan ikuti contoh pelafalan.']] : []),
    ...(lesson.practice ? [['practice-heading','Coba dulu','Berlatih dengan umpan balik langsung.']] : []),
    ['quiz-heading','Kuis','Cek pemahaman dan lihat pembahasan.']];
}
function renderSaved() {
  main.innerHTML = `<section class="section"><h1>Daftarku</h1><p class="meta">Modul yang Anda simpan di browser ini.</p>
    ${savedIds.length ? `<ul class="saved-grid">${savedIds.map(id => {
      const lesson = lessons.find(item => item.id === id);
      const cover = coverFor(lesson);
      return `<li style="${coverStyle(cover.colors)}"><a href="#modul/${id}"><span aria-hidden="true">${cover.glyph}</span><strong>${lesson.title}</strong></a>${saveButton(id)}</li>`;
    }).join('')}</ul>` : '<p>Belum ada modul tersimpan. Pilih tombol tambah pada detail modul.</p><a href="#beranda">Jelajahi modul</a>'}</section>`;
}
let infoDialog;
let destinationSection;
function openDetails(id, trigger) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return;
  const cover = coverFor(lesson);
  const audio = lesson.id === 'mandarin';
  infoDialog = document.createElement('dialog');
  infoDialog.className = 'module-dialog';
  infoDialog.setAttribute('aria-modal','true');
  infoDialog.setAttribute('aria-labelledby','detail-title');
  infoDialog.innerHTML = `<div class="detail-banner" style="${coverStyle(cover.colors)}"><span class="detail-glyph" aria-hidden="true">${cover.glyph}</span>
    <button type="button" class="round-action detail-close" aria-label="Tutup detail">${lineIcon('close')}</button>
    <h2 id="detail-title">${lesson.title}</h2><div class="detail-actions"><a class="feature-start" href="#modul/${id}">${lineIcon('play')}${progress.status?.[id] ? 'Lanjutkan' : 'Mulai'}</a>${saveButton(id)}
    ${lesson.audio ? `<button type="button" class="round-action" data-preview-audio aria-label="Dengarkan contoh">${lineIcon('audio')}</button>` : ''}</div></div>
    <div class="detail-body"><div class="detail-info"><div><p class="detail-progress">Progres kuis ${percent(lesson)}%</p><p>${lesson.level} · ${moduleSections(lesson).length} bagian</p><p>${lesson.goal}</p></div><div><p><strong>Mata pelajaran:</strong> ${lesson.subject}</p><p><strong>Ada:</strong> Materi, latihan, dan kuis</p>${audio ? '<p><strong>Audio:</strong> Wikimedia Commons, CC BY 3.0</p>' : ''}</div></div>
    <h3>Isi modul</h3><ol class="detail-episodes">${moduleSections(lesson).map(([target,label,description],index) => `<li><a data-section-link="${target}" href="#modul/${id}"><span class="episode-number" aria-hidden="true">${index+1}</span><span class="episode-thumb" aria-hidden="true" style="${coverStyle(cover.colors)}">${cover.glyph}</span><span><strong>${label}</strong><small>${description}</small></span><span class="episode-status">${target === 'quiz-heading' && progress.status?.[id] === 'done' ? 'Selesai' : 'Belum'}</span></a></li>`).join('')}</ol></div>`;
  document.body.append(infoDialog);
  const dialog = infoDialog;
  const close = () => dialog.close();
  dialog.querySelector('.detail-close').addEventListener('click',close);
  dialog.addEventListener('click',event => {
    if (event.target === dialog) close();
    const link = event.target.closest('a[href^="#modul/"]');
    if (!link) return;
    destinationSection = link.dataset.sectionLink;
    if (location.hash === link.hash) {
      event.preventDefault();
      close();
      if (destinationSection) document.getElementById(destinationSection)?.focus();
      destinationSection = undefined;
    } else close();
  });
  dialog.querySelector('[data-preview-audio]')?.addEventListener('click',() => {
    if (audio) {
      const player = document.createElement('audio');
      player.innerHTML = `<source src="${toneMp3}" type="audio/mpeg"><source src="mandarin-empat-nada.ogg" type="audio/ogg">`;
      player.play().catch(() => {});
      dialog.addEventListener('close',() => player.pause(),{once:true});
    } else if (window.speechSynthesis) {
      const speech = new SpeechSynthesisUtterance(lesson.audio[0][1]);
      speech.lang = lesson.lang;
      speechSynthesis.speak(speech);
    }
  });
  dialog.addEventListener('close',() => {
    window.speechSynthesis?.cancel();
    dialog.remove();
    if (infoDialog === dialog) infoDialog = null;
    if (trigger.isConnected) trigger.focus();
  },{once:true});
  dialog.showModal();
}
function enhanceDesign(route,lesson) {
  const hero = main.querySelector('.feature-stage');
  if (hero) {
    const primary = hero.querySelector('.feature-start');
    primary.innerHTML = lineIcon('play') + 'Mulai belajar';
    const actions = primary.parentElement;
    actions.lastElementChild.remove();
    actions.insertAdjacentHTML('beforeend',`<button type="button" class="feature-info" data-info="mandarin">${lineIcon('info')}Info modul</button>`);
    actions.insertAdjacentHTML('beforebegin','<p class="hero-chips"><span>Audio asli</span><span>Latihan</span><span>Kuis</span></p>');
    const meta = hero.querySelector('.feature-meta');
    meta.insertAdjacentHTML('afterbegin','<strong>MODUL UNGGULAN</strong> ');
    const path = learningTrack(lessons,'Mandarin','Pemula');
    const resume = main.querySelector('.resume');
    if (resume) {
      const last = lessons.find(item => item.id === progress.last);
      const cover = coverFor(last);
      resume.innerHTML = `<h2 id="resume-title">Lanjut belajar</h2><a class="resume-poster" href="#modul/${last.id}" style="${coverStyle(cover.colors)}"><span class="resume-art" aria-hidden="true">${cover.glyph}<span>${lineIcon('play')}</span></span><progress max="100" value="${percent(last)}" aria-label="Progres kuis"></progress><strong>${last.title}</strong><small>${last.subject} · ${last.level}</small></a>`;
    }
    main.querySelector('#home-collections').insertAdjacentHTML('afterbegin',`<section class="mandarin-path"><div class="shelf-heading"><h2>Jalur Mandarin, urut dari awal</h2><a href="#bahasa/mandarin">Lihat semua</a></div><ol>${path.map((item,index) => {
      const cover = coverFor(item);
      return `<li><a href="#modul/${item.id}" style="${coverStyle(cover.colors)}"><span class="path-number">${index+1}</span><span class="path-poster"><span aria-hidden="true">${cover.glyph}</span><strong>${item.title}</strong></span></a></li>`;
    }).join('')}</ol></section>`);
    if (resume) main.querySelector('#home-collections').prepend(resume);
    for (const card of main.querySelectorAll('.subject-cover')) {
      const id = card.dataset.cover;
      card.style.setProperty('--poster-bg',coverColors[id][0]);
      card.style.setProperty('--poster-text',coverColors[id][1]);
      const first = lessons.find(item => item.subject === card.querySelector('strong').textContent);
      if (!first) continue;
      card.parentElement.insertAdjacentHTML('beforeend',`<div class="cover-details"><div><a class="round-action poster-play" href="#modul/${first.id}" aria-label="Buka ${first.title}">${lineIcon('play')}</a>${saveButton(first.id)}<button type="button" class="round-action" data-info="${first.id}" aria-label="Info ${first.title}">${lineIcon('info')}</button></div><strong>${first.title}</strong><small>${first.subject} · Materi · Latihan · Kuis</small></div>`);
    }
  }
  if (lesson) {
    const article = main.querySelector('.lesson');
    const cover = coverFor(lesson);
    const heading = article.querySelector('h1');
    const banner = document.createElement('div');
    banner.className = 'lesson-billboard';
    banner.setAttribute('style',coverStyle(cover.colors));
    banner.innerHTML = `<span aria-hidden="true">${cover.glyph}</span><div class="lesson-banner-copy"></div>`;
    const copy = banner.lastElementChild;
    article.prepend(banner);
    copy.append(article.querySelector('.trail'),heading,saveElement(lesson.id));
    const material = [...article.querySelectorAll('h2')].find(node => node.textContent === 'Materi singkat');
    if (material) { material.id = 'material-heading'; material.tabIndex = -1; }
    const pitfall = article.querySelector('aside.example');
    if (pitfall) { pitfall.id = 'pitfall-heading'; pitfall.tabIndex = -1; }
    const listen = [...article.querySelectorAll('h2')].find(node => node.textContent === 'Dengarkan contoh');
    if (listen) { listen.id = 'listen-heading'; listen.tabIndex = -1; }
    const jumps = article.querySelector('.lesson-jumps');
    jumps.innerHTML = moduleSections(lesson).map(([target,label]) => `<button type="button" data-design-jump="${target}">${label}</button>`).join('');
    banner.after(jumps);
    const player = article.querySelector('.tone-recording audio');
    if (player) {
      player.setAttribute('preload','none');
      player.insertAdjacentHTML('afterbegin',`<source src="${toneMp3}" type="audio/mpeg">`);
    }
    if (destinationSection) {
      const target = document.getElementById(destinationSection);
      destinationSection = undefined;
      if (target) requestAnimationFrame(() => target.focus());
    }
  }
}
function saveElement(id) {
  const template = document.createElement('template');
  template.innerHTML = saveButton(id);
  return template.content.firstElementChild;
}
document.addEventListener('click',event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.save) {
    const id = button.dataset.save;
    const remove = savedIds.includes(id);
    savedIds = remove ? savedIds.filter(item => item !== id) : [...savedIds,id];
    try { localStorage.setItem(savedKey,JSON.stringify(savedIds)); } catch {}
    for (const current of document.querySelectorAll('[data-save]')) {
      if (current.dataset.save !== id) continue;
      const replacement = saveElement(id);
      current.innerHTML = replacement.innerHTML;
      current.setAttribute('aria-label',replacement.getAttribute('aria-label'));
      current.setAttribute('aria-pressed',replacement.getAttribute('aria-pressed'));
    }
    if (location.hash === '#daftarku') { renderSaved(); main.querySelector('h1').tabIndex = -1; main.querySelector('h1').focus(); }
  }
  if (button.dataset.info) openDetails(button.dataset.info,button);
  if (button.dataset.designJump) document.getElementById(button.dataset.designJump)?.focus();
});
const searchToggle = document.getElementById('nav-search');
function synchronizeNav() {
  document.body.classList.toggle('past-hero-top',scrollY > 40);
}
window.addEventListener('scroll',synchronizeNav,{passive:true});
searchToggle.addEventListener('click',() => {
  if (!document.getElementById('home-query')) {
    location.hash = 'beranda';
    window.addEventListener('hashchange',openNavSearch,{once:true});
  } else if (searchToggle.getAttribute('aria-expanded') === 'true') {
    closeNavSearch();
  } else openNavSearch();
});
function openNavSearch() {
  const field = document.getElementById('home-query');
  if (!field) return;
  document.body.classList.add('search-expanded');
  searchToggle.setAttribute('aria-expanded','true');
  field.focus({preventScroll:true});
}
function closeNavSearch() {
  const field = document.getElementById('home-query');
  if (field) {
    field.value = '';
    field.dispatchEvent(new Event('input',{bubbles:true}));
  }
  document.body.classList.remove('search-expanded');
  searchToggle.setAttribute('aria-expanded','false');
  searchToggle.focus();
}
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && !infoDialog && document.body.classList.contains('search-expanded')) closeNavSearch();
});
window.addEventListener('hashchange',() => {
  document.body.classList.remove('search-expanded','search-results');
  searchToggle.setAttribute('aria-expanded','false');
});
document.addEventListener('input',event => {
  if (event.target.id === 'home-query') document.body.classList.toggle('search-results',Boolean(event.target.value.trim()));
});
render();
