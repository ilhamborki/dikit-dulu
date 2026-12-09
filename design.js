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
    ...(lesson.examples ? [['guided-heading','Soal terbimbing','Kerjakan sendiri, lalu buka pembahasan.']] : []),
    ...(lesson.audio ? [['listen-heading','Dengarkan','Putar dan ikuti contoh pelafalan.']] : []),
    ...(lesson.practice ? [['practice-heading','Coba dulu','Berlatih dengan umpan balik langsung.']] : []),
    ...(lesson.summary ? [['summary-heading','Intinya','Ringkasan poin penting.']] : []),
    ['quiz-heading','Kuis','Cek pemahaman dan lihat pembahasan.']];
}
function seasonsFor(lesson) {
  return ready[lesson.audio ? 'bahasa' : 'sma'].filter(level => learningTrack(lessons,lesson.subject,level).length);
}
function episodeNumber(lesson) {
  return learningTrack(lessons,lesson.subject,lesson.level).indexOf(lesson) + 1;
}
function seasonPicker(lesson) {
  const seasons = seasonsFor(lesson);
  if (seasons.length < 2) return `<p class="season-single">${lesson.level}</p>`;
  return `<label class="season-picker"><span class="visually-hidden">Pilih season</span><select data-season>${seasons.map(level => `<option value="${level}"${level === lesson.level ? ' selected' : ''}>${level} (${learningTrack(lessons,lesson.subject,level).length} episode)</option>`).join('')}</select></label>`;
}
function episodeStatus(item) {
  if (progress.status?.[item.id] === 'done') return `Selesai · ${percent(item)}%`;
  if (progress.status?.[item.id] === 'started') return 'Sedang dipelajari';
  return '';
}
function episodeItems(current,level) {
  return learningTrack(lessons,current.subject,level).map((item,index) => {
    const cover = coverFor(item);
    return `<li style="--episode-index:${index}"><a href="#modul/${item.id}"${item.id === current.id ? ' aria-current="true"' : ''}><span class="episode-number" aria-hidden="true">${index+1}</span><span class="episode-thumb" aria-hidden="true" style="${coverStyle(cover.colors)}">${cover.glyph}</span><span><strong>${item.title}</strong><small>${item.goal}</small></span><span class="episode-status">${episodeStatus(item)}</span></a></li>`;
  }).join('');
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
    ${lesson.audio && !audio ? `<button type="button" class="round-action" data-preview-audio aria-label="Dengarkan contoh">${lineIcon('audio')}</button>` : ''}</div></div>
    <div class="detail-body"><div class="detail-info"><div><p class="detail-progress">Progres kuis ${percent(lesson)}%</p><p>${lesson.level} · Episode ${episodeNumber(lesson)} dari ${learningTrack(lessons,lesson.subject,lesson.level).length}</p><p>${lesson.goal}</p></div><div><p><strong>Mata pelajaran:</strong> ${lesson.subject}</p><p><strong>Ada:</strong> Materi, latihan, dan kuis</p>${audio ? '<p><strong>Audio:</strong> Wikimedia Commons, CC BY 3.0</p>' : ''}</div></div>
    <div class="season-bar"><h3 id="episodes-title">Episode</h3>${seasonPicker(lesson)}</div><ol class="detail-episodes" aria-labelledby="episodes-title">${episodeItems(lesson,lesson.level)}</ol></div>`;
  document.body.append(infoDialog);
  const dialog = infoDialog;
  const close = () => closeAnimatedDialog(dialog,() => { if (trigger.isConnected) trigger.dataset.pointerOpen ? trigger.blur() : trigger.focus(); });
  dialog.querySelector('.detail-close').addEventListener('click',close);
  dialog.addEventListener('cancel',event => { event.preventDefault(); close(); });
  dialog.addEventListener('click',event => {
    if (event.target === dialog) close();
    const link = event.target.closest('a[href^="#modul/"]');
    if (!link) return;
    if (dialog.classList.contains('dialog-leaving')) { event.preventDefault(); return; }
    event.preventDefault();
    dialog.addEventListener('close',() => {
      destinationSection = link.dataset.sectionLink;
      if (location.hash !== link.hash) location.hash = link.hash;
      else {
        if (destinationSection) document.getElementById(destinationSection)?.focus();
        destinationSection = undefined;
      }
    },{once:true});
    close();
  });
  dialog.querySelector('[data-season]')?.addEventListener('change',event => {
    const list = dialog.querySelector('.detail-episodes');
    list.innerHTML = episodeItems(lesson,event.target.value);
    if (motionAllowed()) [...list.children].forEach((item,index) => item.animate(
      [{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],
      {duration:300,delay:index*30,easing:motionEase,fill:'backwards'}));
  });
  dialog.querySelector('[data-preview-audio]')?.addEventListener('click',() => {
    if (window.speechSynthesis) {
      const speech = new SpeechSynthesisUtterance(lesson.audio[0][1]);
      speech.lang = lesson.lang;
      speechSynthesis.speak(speech);
    }
  });
  dialog.addEventListener('close',() => {
    window.speechSynthesis?.cancel();
    if (dialog.contains(saveToast)) document.body.append(saveToast);
    dialog.remove();
    if (infoDialog === dialog) infoDialog = null;
    if (trigger.isConnected) trigger.dataset.pointerOpen ? trigger.blur() : trigger.focus();
  },{once:true});
  dialog.showModal();
  animateDetails(dialog,lesson);
  if (trigger.matches?.('a.subject-cover')) expandFromCard(dialog,trigger);
  if (audio) wireDialogAudio(dialog);
}
function wireDialogAudio(dialog) {
  const button = makeAudioButton('Dengarkan empat nada');
  dialog.querySelector('.detail-actions').append(button);
  const player = document.createElement('audio');
  player.preload = 'none';
  player.innerHTML = `<source src="${toneMp3}" type="audio/mpeg"><source src="mandarin-empat-nada.ogg" type="audio/ogg">`;
  dialog.append(player);
  wireTonePlayer(player,button,[...dialog.querySelectorAll('.detail-tones > *')]);
  player.addEventListener('play',() => heroAudio?.pause());
  dialog.addEventListener('close',() => player.pause(),{once:true});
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
    const resume = main.querySelector('.resume');
    if (resume) {
      const last = lessons.find(item => item.id === progress.last);
      const cover = coverFor(last);
      resume.innerHTML = `<h2 id="resume-title">Lanjut belajar</h2><a class="resume-poster" href="#modul/${last.id}" style="${coverStyle(cover.colors)}"><span class="resume-art" aria-hidden="true">${cover.glyph}<span>${lineIcon('play')}</span></span><progress max="100" value="${percent(last)}" aria-label="Progres kuis"></progress><strong>${last.title}</strong><small>${last.subject} · ${last.level}</small></a>`;
    }
    if (resume) main.querySelector('#home-collections').prepend(resume);
    for (const card of main.querySelectorAll('.subject-cover')) {
      const id = card.dataset.cover;
      card.style.setProperty('--poster-bg',coverColors[id][0]);
      card.style.setProperty('--poster-text',coverColors[id][1]);
      const episode = lessons.find(item => item.id === card.dataset.lesson);
      if (!episode) continue;
      card.setAttribute('aria-haspopup','dialog');
      if (progress.status?.[episode.id]) card.insertAdjacentHTML('beforeend',`<progress max="100" value="${percent(episode)}" aria-label="Progres kuis ${episode.title}"></progress>`);
      card.parentElement.insertAdjacentHTML('beforeend',`<div class="cover-details"><div><a class="round-action poster-play" href="#modul/${episode.id}" aria-label="Buka ${episode.title}">${lineIcon('play')}</a>${saveButton(episode.id)}<button type="button" class="round-action" data-info="${episode.id}" aria-label="Info ${episode.title}">${lineIcon('info')}</button></div><p>${episode.goal}</p><small>${card.querySelector('.episode-tag').textContent} · ${progressLabel(episode.id)}</small></div>`);
      card.parentElement.addEventListener('pointerenter',() => {
        const row = card.closest('ul').getBoundingClientRect();
        const box = card.getBoundingClientRect();
        card.parentElement.dataset.edge = box.left < row.left - 1 || box.right > row.right + 1 ? 'partial'
          : box.left - row.left < 40 ? 'start' : row.right - box.right < 40 ? 'end' : '';
      });
    }
    animateHome(hero);
    setupHeroRotation(hero);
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
    const material = [...article.querySelectorAll('h2')].find(node => node.textContent === 'Materi');
    if (material) { material.id = 'material-heading'; material.tabIndex = -1; }
    const pitfall = article.querySelector('aside.example');
    if (pitfall) { pitfall.id = 'pitfall-heading'; pitfall.tabIndex = -1; }
    const listen = [...article.querySelectorAll('h2')].find(node => node.textContent === 'Dengarkan contoh');
    if (listen) { listen.id = 'listen-heading'; listen.tabIndex = -1; }
    const jumps = article.querySelector('.lesson-jumps');
    jumps.innerHTML = moduleSections(lesson).map(([target,label]) => `<button type="button" data-design-jump="${target}">${label}</button>`).join('');
    banner.after(jumps);
    jumps.insertAdjacentHTML('afterbegin',`<a class="lesson-exit" href="#${exitRoute}" aria-label="Keluar dari modul, kembali ke ${exitLabel(exitRoute)}" title="Keluar (Esc)">${lineIcon('back')}<span>${exitLabel(exitRoute)}</span></a>`);
    const player = article.querySelector('.tone-recording audio');
    if (player) {
      player.setAttribute('preload','none');
      player.insertAdjacentHTML('afterbegin',`<source src="${toneMp3}" type="audio/mpeg">`);
      wireLessonAudio(player,article);
    }
    if (destinationSection) {
      const target = document.getElementById(destinationSection);
      destinationSection = undefined;
      if (target) requestAnimationFrame(() => target.focus());
    }
  }
  if (!lesson && restoreScroll !== null) {
    const top = restoreScroll;
    restoreScroll = null;
    requestAnimationFrame(() => window.scrollTo(0,top));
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
    showSaveToast(remove);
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
let openSearchOnRoute = false;
// Menu atas selalu terlihat; latarnya menjadi gelap setelah halaman digulir.
function synchronizeNav() {
  document.body.classList.toggle('past-hero-top',scrollY > 40);
  document.body.classList.remove('nav-concealed');
}
window.addEventListener('scroll',synchronizeNav,{passive:true});
searchToggle.addEventListener('click',() => {
  if (!document.getElementById('home-query')) {
    openSearchOnRoute = true;
    location.hash = 'beranda';
  } else if (searchToggle.getAttribute('aria-expanded') === 'true') {
    closeNavSearch();
  } else openNavSearch();
});
function openNavSearch() {
  const field = document.getElementById('home-query');
  if (!field) return;
  document.body.classList.add('search-expanded');
  document.body.classList.remove('nav-concealed');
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
// Tombol keluar dari modul: ingat halaman asal dan posisi gulirnya.
iconPaths.back = 'M15 5l-7 7 7 7';
iconPaths.next = 'M9 5l7 7-7 7';
const heroSlideIds = ['mandarin','inggris','matematika','fisika','biologi','kimia-ikatan'];
let heroTimer;
function setupHeroRotation(hero) {
  clearInterval(heroTimer);
  const slides = heroSlideIds.map(id => lessons.find(item => item.id === id)).filter(Boolean);
  if (slides.length < 2) return;
  hero.setAttribute('aria-roledescription','carousel');
  hero.setAttribute('aria-label','Modul unggulan');
  const copy = hero.querySelector('.feature-copy');
  const meta = hero.querySelector('.feature-meta');
  const title = hero.querySelector('#feature-title');
  const text = title.nextElementSibling;
  const start = hero.querySelector('.feature-start');
  const info = hero.querySelector('.feature-info');
  const chips = hero.querySelector('.hero-chips');
  const tonePlay = hero.querySelector('.tone-play');
  const toneText = text.innerHTML;
  const toneChips = chips.innerHTML;
  const glyph = document.createElement('div');
  glyph.className = 'feature-glyph';
  glyph.setAttribute('aria-hidden','true');
  hero.prepend(glyph);
  const controls = document.createElement('div');
  controls.className = 'hero-controls';
  controls.innerHTML = `<button type="button" class="round-action" data-hero-step="-1" aria-label="Modul unggulan sebelumnya">${lineIcon('back')}</button><div class="hero-dots">${slides.map((lesson,index) => `<button type="button" data-hero-slide="${index}" aria-label="Tampilkan ${lesson.title}"></button>`).join('')}</div><button type="button" class="round-action" data-hero-step="1" aria-label="Modul unggulan berikutnya">${lineIcon('next')}</button>`;
  copy.append(controls);
  let current = 0;
  let paused = false;
  function show(index,animate = true) {
    current = (index + slides.length) % slides.length;
    const lesson = slides[current];
    const tone = lesson.id === 'mandarin';
    meta.innerHTML = `<strong>MODUL UNGGULAN</strong> ${lesson.subject} · ${lesson.level}`;
    title.textContent = lesson.title;
    text.innerHTML = tone ? toneText : lesson.goal;
    chips.innerHTML = tone ? toneChips : (lesson.audio ? ['Audio','Latihan','Kuis'] : ['Materi','Soal terbimbing','Kuis']).map(label => `<span>${label}</span>`).join('');
    start.href = '#modul/' + lesson.id;
    info.dataset.info = lesson.id;
    hero.classList.toggle('hero-glyph',!tone);
    if (!tone) {
      const cover = coverFor(lesson);
      glyph.textContent = cover.glyph;
      hero.style.setProperty('--hero-tint',cover.colors[0]);
      hero.style.setProperty('--hero-glyph',cover.colors[1]);
      heroAudio?.pause();
    }
    if (tonePlay) tonePlay.hidden = !tone;
    for (const dot of controls.querySelectorAll('[data-hero-slide]')) dot.setAttribute('aria-current',String(Number(dot.dataset.heroSlide) === current));
    if (animate && motionAllowed()) {
      [meta,title,text,chips].forEach((node,order) => node.animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:450,delay:order*50,easing:motionEase,fill:'backwards'}));
      (tone ? hero.querySelector('.feature-art') : glyph).animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'none'}],{duration:600,easing:motionEase});
    }
  }
  function schedule() {
    clearInterval(heroTimer);
    if (!motionAllowed()) return;
    heroTimer = setInterval(() => {
      if (!hero.isConnected) { clearInterval(heroTimer); return; }
      if (paused || document.hidden || (heroAudio && !heroAudio.paused)) return;
      show(current + 1);
    },8000);
  }
  function go(index) { show(index); schedule(); }
  controls.addEventListener('click',event => {
    const step = event.target.closest('[data-hero-step]');
    const dot = event.target.closest('[data-hero-slide]');
    if (step) go(current + Number(step.dataset.heroStep));
    if (dot) go(Number(dot.dataset.heroSlide));
  });
  hero.addEventListener('pointerenter',event => { if (event.pointerType === 'mouse') paused = true; });
  hero.addEventListener('pointerleave',() => { paused = hero.contains(document.activeElement); });
  hero.addEventListener('focusin',() => { paused = true; });
  hero.addEventListener('focusout',event => { if (!hero.contains(event.relatedTarget)) paused = hero.matches(':hover'); });
  let touchX = null;
  hero.addEventListener('touchstart',event => { touchX = event.touches[0].clientX; },{passive:true});
  hero.addEventListener('touchend',event => {
    if (touchX === null) return;
    const distance = event.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(distance) > 50) go(current + (distance < 0 ? 1 : -1));
  });
  show(0,false);
  schedule();
}
let exitRoute = 'beranda';
let exitScroll = 0;
let restoreScroll = null;
function exitTarget(route) {
  return route === 'daftarku' || resolveCatalog(route) ? route : 'beranda';
}
function exitLabel(route) {
  if (route === 'daftarku') return 'Daftarku';
  const target = resolveCatalog(route);
  if (target?.subject) return target.subject;
  if (target) return target.group === 'bahasa' ? 'Bahasa' : 'Materi SMA';
  return 'Beranda';
}
window.addEventListener('hashchange',event => {
  const from = new URL(event.oldURL).hash.slice(1);
  const to = location.hash.slice(1);
  if (!from.startsWith('modul/') && to.startsWith('modul/')) {
    exitRoute = exitTarget(from);
    exitScroll = scrollY;
  }
  if (from.startsWith('modul/') && !to.startsWith('modul/')) restoreScroll = exitTarget(to) === exitRoute ? exitScroll : null;
});
// Klik kartu episode membuka jendela detail (seperti kartu Netflix), bukan langsung masuk modul.
function expandFromCard(dialog,card) {
  if (!motionAllowed() || !card?.isConnected) return;
  const from = card.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  if (!from.width || !to.width) return;
  dialog.animate([
    {transformOrigin:'top left',transform:`translate(${from.left - to.left}px,${from.top - to.top}px) scale(${from.width / to.width})`,opacity:.4,borderRadius:'8px'},
    {transformOrigin:'top left',transform:'none',opacity:1,borderRadius:'12px'}
  ],{duration:380,easing:motionEase});
}
document.addEventListener('click',event => {
  const card = event.target.closest('a.subject-cover[data-lesson]');
  if (!card || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  card.dataset.pointerOpen = event.detail > 0 ? 'true' : '';
  openDetails(card.dataset.lesson,card);
});
document.addEventListener('keydown',event => {
  if (event.key !== 'Escape' || !document.body.classList.contains('lesson-view')) return;
  if (document.querySelector('dialog[open]') || document.body.classList.contains('search-expanded')) return;
  location.hash = exitRoute;
});
window.removeEventListener('hashchange',render);
window.addEventListener('hashchange',event => {
  for (const player of main.querySelectorAll('audio')) player.pause();
  heroAudio = null;
  const update = () => {
    render(event);
    if (openSearchOnRoute) { openSearchOnRoute = false; openNavSearch(); }
  };
  if (motionAllowed() && typeof document.startViewTransition === 'function') document.startViewTransition(update);
  else {
    update();
    main.animate?.(motionAllowed() ? [{opacity:.45,transform:'translateY(8px)'},{opacity:1,transform:'none'}] : [{opacity:.85},{opacity:1}],{duration:150,easing:motionEase});
  }
});

const motionPreference = matchMedia('(prefers-reduced-motion: no-preference)');
const motionAllowed = () => motionPreference.matches;
const motionEase = 'cubic-bezier(.22, 1, .36, 1)';
const tonesMarkup = () => toneLines.map((line,index) =>
  `<div><svg viewBox="0 0 40 32" aria-hidden="true"><path d="${line}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg><span>${['mā','má','mǎ','mà'][index]}</span></div>`).join('');
let heroAudio;
let rowObserver;
let heroSeen = false;
function drawTones(group,duration,stagger,withLabels = false) {
  if (!motionAllowed() || !group) return;
  group.querySelectorAll('path').forEach((path,index) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    path.animate([{strokeDashoffset:length},{strokeDashoffset:0}],{duration,delay:index*stagger,easing:motionEase,fill:'backwards'});
    if (withLabels) path.closest('div').querySelector('span')?.animate([{opacity:0},{opacity:1}],
      {duration:200,delay:duration+index*stagger+200,fill:'backwards',easing:motionEase});
  });
}
function easedFraction(x) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 15; i++) {
    const t = (lo + hi) / 2, u = 1-t;
    if (3*u*u*t*.22 + 3*u*t*t*.36 + t*t*t < x) lo = t; else hi = t;
  }
  return 1 - (1-(lo+hi)/2)**3;
}
function animateProgress(node,value,write) {
  if (!motionAllowed()) { write(value); return; }
  write(0);
  let started;
  function frame(now) {
    if (!node.isConnected) return;
    started ??= now;
    const fraction = Math.min(1,(now-started)/800);
    write(fraction === 1 || !motionAllowed() ? value : value*easedFraction(fraction));
    if (fraction < 1 && motionAllowed()) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
function animateHome(hero) {
  rowObserver?.disconnect();
  let seen = heroSeen;
  try { seen ||= sessionStorage.getItem('dikit-dulu-hero-motion') === '1'; } catch {}
  if (!seen && motionAllowed()) {
    heroSeen = true;
    try { sessionStorage.setItem('dikit-dulu-hero-motion','1'); } catch {}
    drawTones(hero.querySelector('.feature-tones'),900,150,true);
    [...hero.querySelector('.feature-copy').children].forEach((node,index) => node.animate(
      [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],
      {duration:600,delay:index*80,easing:motionEase,fill:'backwards'}));
  }
  const rows = main.querySelectorAll('#home-collections > section');
  if (motionAllowed() && 'IntersectionObserver' in window) {
    rowObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        rowObserver.unobserve(entry.target);
        entry.target.classList.remove('motion-wait');
        entry.target.classList.add('motion-arrive');
        entry.target.querySelectorAll('li,.resume-poster').forEach((card,index) => {
          if (index < 8) card.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],
            {duration:600,delay:index*40,easing:motionEase,fill:'backwards'});
        });
        const bar = entry.target.querySelector('progress');
        if (bar) animateProgress(bar,bar.value,value => { bar.value = value; });
      }
    },{threshold:.15});
    for (const row of rows) {
      row.classList.add('motion-wait');
      rowObserver.observe(row);
    }
  }
  const tones = hero.querySelector('.feature-tones');
  const button = makeAudioButton('Dengarkan empat nada');
  hero.append(button);
  heroAudio = document.createElement('audio');
  heroAudio.preload = 'none';
  heroAudio.innerHTML = `<source src="${toneMp3}" type="audio/mpeg"><source src="mandarin-empat-nada.ogg" type="audio/ogg">`;
  hero.append(heroAudio);
  wireTonePlayer(heroAudio,button,[...tones.children]);
}
function makeAudioButton(label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'round-action tone-play';
  button.setAttribute('aria-label',label);
  button.setAttribute('title',label);
  button.setAttribute('aria-pressed','false');
  button.innerHTML = lineIcon('play') + '<span class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  return button;
}
function wireTonePlayer(player,button,tones) {
  function update() {
    const playing = !player.paused && !player.ended;
    button.setAttribute('aria-pressed',String(playing));
    button.setAttribute('aria-label',playing ? 'Jeda rekaman empat nada' : 'Dengarkan empat nada');
    const active = playing && Number.isFinite(player.duration) && player.duration > 0
      ? Math.min(3,Math.floor(player.currentTime/player.duration*4)) : -1;
    tones.forEach((tone,index) => {
      tone.classList.toggle('tone-current',active === index);
      tone.classList.toggle('tone-quiet',active >= 0 && active !== index);
    });
  }
  button.addEventListener('click',() => {
    if (!player.paused) player.pause();
    else player.play().catch(() => { button.title = 'Audio belum dapat diputar'; });
  });
  for (const event of ['loadedmetadata','play','pause','ended','timeupdate','seeking']) player.addEventListener(event,update);
}
function wireLessonAudio(player,article) {
  const button = makeAudioButton('Dengarkan empat nada');
  player.before(button);
  wireTonePlayer(player,button,[...article.querySelectorAll('.tone-grid li')]);
}
function animateDetails(dialog,lesson) {
  dialog.classList.add('dialog-arriving');
  dialog.querySelectorAll('.detail-episodes li').forEach((item,index) => item.style.setProperty('--episode-index',index));
  if (lesson.id === 'mandarin') {
    dialog.querySelector('.detail-glyph')?.insertAdjacentHTML('afterend',`<div class="detail-tones" aria-hidden="true">${tonesMarkup()}</div>`);
    drawTones(dialog.querySelector('.detail-tones'),600,0);
  }
  const label = dialog.querySelector('.detail-progress');
  const bar = document.createElement('progress');
  bar.max = 100;
  bar.setAttribute('aria-label','Progres kuis');
  label.after(bar);
  animateProgress(bar,percent(lesson),value => {
    label.textContent = `Progres kuis ${Math.round(value)}%`;
    bar.value = value;
  });
}
function closeAnimatedDialog(dialog,restoreFocus) {
  if (!dialog.open || dialog.classList.contains('dialog-leaving')) return;
  const finish = () => {
    if (!dialog.open) return;
    dialog.close();
    restoreFocus();
  };
  if (!motionAllowed()) { finish(); return; }
  dialog.classList.remove('dialog-arriving');
  dialog.classList.add('dialog-leaving');
  dialog.addEventListener('animationend',event => { if (event.target === dialog) finish(); });
  setTimeout(finish,230);
}
const saveToast = document.createElement('div');
saveToast.className = 'save-toast';
saveToast.setAttribute('role','status');
saveToast.setAttribute('aria-live','polite');
document.body.append(saveToast);
let toastTimer;
let toastEnd;
function showSaveToast(remove) {
  clearTimeout(toastTimer);
  clearTimeout(toastEnd);
  (infoDialog?.open ? infoDialog : document.body).append(saveToast);
  saveToast.className = 'save-toast';
  void saveToast.offsetWidth;
  saveToast.innerHTML = lineIcon('check') + (remove ? 'Dihapus dari Daftarku' : 'Ditambahkan ke Daftarku');
  saveToast.classList.add('toast-visible');
  toastTimer = setTimeout(() => {
    saveToast.classList.add('toast-leaving');
    toastEnd = setTimeout(() => { saveToast.className = 'save-toast'; saveToast.replaceChildren(); },motionAllowed() ? 200 : 150);
  },2500);
}
function animateChange(node,frames,duration=200) {
  if (node?.isConnected && motionAllowed()) node.animate(frames,{duration,easing:motionEase,fill:'backwards'});
}
new MutationObserver(records => {
  const roots = new Set(records.map(record => record.target));
  for (const node of roots) {
    if (node.matches?.('.home-search ul')) [...node.children].forEach((item,index) => {
      if (motionAllowed()) item.animate([{opacity:0},{opacity:1}],{duration:200,delay:index*30,easing:motionEase,fill:'backwards'});
    });
    if (node.matches?.('.home-search [role=status]')) animateChange(node,[{opacity:.3},{opacity:1}],150);
    if (node.id === 'score' && node.textContent.startsWith('Skor:')) animateChange(node,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],320);
    if (!node.matches?.('.feedback[data-quiz-result]')) continue;
    const choice = node.closest('fieldset')?.querySelector('input:checked')?.parentElement;
    if (!choice) continue;
    if (node.dataset.quizResult === 'retry') {
      animateChange(choice,[0,-6,6,-4,0].map(x => ({transform:`translateX(${x}px)`})),300);
      animateChange(node,[{opacity:0},{opacity:1}],200);
    }
  }
}).observe(main,{subtree:true,childList:true});
document.documentElement.classList.add('js-motion');
render();
