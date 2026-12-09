'use strict';
const main = document.querySelector('#main');
const ready = {bahasa:['Pemula','Menengah','Lanjutan'],sma:['Kelas 10','Kelas 11','Kelas 12']};
const languageLessons = lessons.filter(lesson => lesson.audio);
const schoolLessons = lessons.filter(lesson => !lesson.audio);
const toneDirections = ['Tinggi dan datar', 'Naik', 'Turun lalu naik', 'Turun tajam'];
const toneLines = ['M4 8H36', 'M4 25Q22 24 36 6', 'M4 11Q20 38 36 13', 'M4 6L36 27'];
const progressKey = 'dikit-dulu-progress-v1';
let progress = {};
try { progress = JSON.parse(localStorage.getItem(progressKey)) || {}; } catch {}
function saveProgress(id, finished, attempt) {
  progress = recordProgress(progress, id, finished, attempt);
  try { localStorage.setItem(progressKey, JSON.stringify(progress)); } catch {}
}
function progressLabel(id) {
  if (progress.attempts?.[id]?.wrong?.length) return 'Ada soal untuk diulang';
  if (progress.status?.[id] === 'done') return 'Kuis selesai';
  if (progress.status?.[id] === 'started') return 'Sedang dipelajari';
  return 'Belum mulai';
}
function resumeCard() {
  const last = lessons.find(lesson => lesson.id === progress.last);
  if (!last) return '';
  const done = progress.status?.[last.id] === 'done';
  return `<section class="resume" aria-labelledby="resume-title"><div><h2 id="resume-title">${done ? 'Terakhir dipelajari' : 'Lanjut belajar'}</h2><p>${last.subject} · ${last.title}</p></div><a class="resume-action" href="#modul/${last.id}">${done ? 'Buka ulang modul' : 'Buka modul terakhir'}</a></section>`;
}
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let selectedCover = '';

// Genre = mata pelajaran, season = kelas/level, episode = modul.
function subjectEpisodes(group, subject) {
  return ready[group].flatMap(level => learningTrack(lessons, subject, level)
    .map((lesson, index) => ({lesson, level, number:index + 1})));
}
function subjectShelves() {
  return Object.entries(catalogSubjects).map(([group, subjects]) => `<p class="genre-group">${group === 'bahasa' ? 'Belajar Bahasa' : 'Materi SMA'}</p>` +
    subjects.map(([id, label, mark]) => {
      const episodes = subjectEpisodes(group, label);
      if (!episodes.length) return '';
      return `<section class="subject-shelf" aria-labelledby="shelf-${id}">
    <div class="shelf-heading"><h2 id="shelf-${id}">${label}</h2><a href="#${group}/${id}">Lihat semua<span class="visually-hidden"> ${label}</span></a></div>
    <div class="shelf-controls" hidden>${[-1,1].map(direction => `<button type="button" data-slide="${direction}" aria-controls="covers-${id}" aria-label="Geser baris ${label} ke ${direction < 0 ? 'kiri' : 'kanan'}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${direction < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>`).join('')}</div>
    <ul id="covers-${id}">${episodes.map(({lesson, level, number}) => `<li><a href="#modul/${lesson.id}" class="subject-cover" data-cover="${id}" data-lesson="${lesson.id}"><span class="cover-mark" aria-hidden="true">${mark}</span><span class="episode-tag">${level} · Episode ${number}</span><strong>${lesson.title}</strong></a></li>`).join('')}</ul>
  </section>`;
    }).join('')).join('');
}

function featuredLesson() {
  const lesson = lessons.find(item => item.id === 'mandarin');
  return `<section class="feature-stage" aria-labelledby="feature-title">
    <div class="feature-copy"><p class="feature-meta">Mandarin · Pemula</p><h1 id="feature-title">${lesson.title}</h1>
    <p>Dengarkan empat nada, lihat arah suaranya, lalu coba bedakan <em lang="zh-Latn">má</em> dan <em lang="zh-Latn">mà</em>.</p>
    <div class="feature-actions"><a class="feature-start" href="#modul/mandarin">Mulai modul</a><a href="#bahasa/mandarin">Lihat jalur Mandarin</a></div></div>
    <div class="feature-art" aria-hidden="true"><div class="feature-tones">${toneLines.map((line,i) => `<div><svg viewBox="0 0 40 32"><path d="${line}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.2"/></svg><span>${['mā','má','mǎ','mà'][i]}</span></div>`).join('')}</div></div>
  </section>`;
}

function homeSearch() {
  return '<section class="home-search" aria-labelledby="home-search-title"><h2 id="home-search-title">Cari modul</h2><form role="search"><label for="home-query">Judul, topik, atau mata pelajaran</label><input type="search" id="home-query" placeholder="Contoh: Hukum Newton"></form><p role="status" class="meta"></p><ul></ul></section>';
}

function wireHomeSearch() {
  const area = main.querySelector('.home-search');
  const query = area.querySelector('input');
  const status = area.querySelector('[role="status"]');
  const results = area.querySelector('ul');
  const subjects = [...new Set(lessons.map(lesson => lesson.subject))];
  area.querySelector('form').addEventListener('submit',event => event.preventDefault());
  query.addEventListener('input',() => {
    const term = query.value.trim();
    const matches = term ? filterModules(lessons, subjects, [], term) : [];
    status.textContent = !term ? '' : !matches.length ? 'Belum ada hasil. Coba judul, topik, atau mata pelajaran lain.'
      : matches.length > 12 ? `${matches.length} hasil. Menampilkan 12 pertama. Persempit kata kunci untuk melihat hasil lain.`
      : `${matches.length} modul ditemukan.`;
    results.innerHTML = matches.slice(0,12).map(lesson => `<li><a href="#modul/${lesson.id}">${lesson.title}</a><span>${lesson.subject} · ${lesson.level}</span></li>`).join('');
  });
}

function wireShelves() {
  for (const shelf of main.querySelectorAll('.subject-shelf')) {
    const row = shelf.querySelector('ul');
    const controls = shelf.querySelector('.shelf-controls');
    const [previous,next] = controls.querySelectorAll('button');
    function update() {
      const edges = shelfEdges(row.scrollLeft,row.clientWidth,row.scrollWidth);
      controls.hidden = !edges.previous && !edges.next;
      previous.setAttribute('aria-disabled',String(!edges.previous));
      next.setAttribute('aria-disabled',String(!edges.next));
    }
    row.addEventListener('scroll',update,{passive:true});
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(update);
      observer.observe(row);
      window.addEventListener('hashchange',() => observer.disconnect(),{once:true});
    }
    for (const button of [previous,next]) button.addEventListener('click',() => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      row.scrollBy({left:Number(button.dataset.slide) * row.clientWidth * .8,behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    });
    row.addEventListener('click',event => {
      const cover = event.target.closest('[data-cover]');
      if (cover && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) selectedCover = cover.hash.slice(1);
    });
    update();
  }
}
function timeline(subject, level, steps, track) {
  if (!steps.length) return '';
  const summary = trackProgress(track,progress);
  return `<section class="timeline"><h2>${subject} <span>${level}</span></h2><p class="meta timeline-progress">${summary.completed} dari ${summary.total} kuis selesai.</p><ol>${steps.map(({lesson,position}) => {
    const status = lesson.pending ? 'Dalam persiapan' : progressLabel(lesson.id);
    const start = position === 1 && !lesson.pending;
    return `<li value="${position}" data-state="${lesson.pending ? 'pending' : progress.status?.[lesson.id] ?? 'new'}">
      <span class="step-number" aria-hidden="true">${position}</span>
      <div class="step-content"><p class="meta">${start && !summary.completed ? '<strong>Mulai di sini</strong> · ' : summary.next === lesson ? '<strong>Berikutnya</strong> · ' : ''}${status}</p>
      <h3>${lesson.pending ? lesson.title : `<a href="#modul/${lesson.id}">${lesson.title}</a>`}</h3>
      ${lesson.pending ? '' : `<p>${lesson.goal}</p>`}</div></li>`;
  }).join('')}</ol></section>`;
}

const curriculumNotes = {
  Mandarin: 'Target SMA (Kurikulum Merdeka): level Pemula, setara HSK 1. Menengah dan Lanjutan adalah pengayaan.',
  Prancis: 'Target SMA (Kurikulum Merdeka): Pemula sampai Menengah, setara A1–A2. Lanjutan adalah pengayaan.',
  Inggris: 'Menengah dan Lanjutan sejalan dengan Fase E–F SMA.'
};
const catalogFilters = {};
function renderHome(route) {
  const target = resolveCatalog(route);
  if (!target) {
    main.innerHTML = featuredLesson() + homeSearch() + '<div id="home-collections">' + resumeCard() + subjectShelves() + '</div>';
    wireHomeSearch();
    wireShelves();
    return;
  }
  const fromCover = selectedCover === route;
  route = target.group;
  const directSubject = target.subject;
  const language = route === 'bahasa';
  const reference = language ? languageLessons : schoolLessons;
  const planned = typeof roadmapTopics === 'undefined' ? [] : roadmapTopics.filter(topic => ready[route].includes(topic.level));
  const collection = [...reference, ...planned];
  const subjects = [...new Set(collection.map(lesson => lesson.subject))];
  if (!language && !subjects.includes('Matematika Tingkat Lanjut')) subjects.push('Matematika Tingkat Lanjut');
  const state = directSubject ? {subjects:[directSubject], levels:[ready[route][directSubject === 'Matematika Tingkat Lanjut' ? 1 : 0]], query:''}
    : (catalogFilters[route] ??= {subjects:[], levels:[], query:''});
  const options = (items, name) => items.map(value => `<label class="catalog-option"><input type="checkbox" name="${name}" value="${value}"> <span>${value}${route === 'bahasa' && name === 'subject' ? `<small class="meta" style="display:block">${curriculumNotes[value]}</small>` : ''}</span></label>`).join('');
  main.innerHTML = `<section class="section catalog">${directSubject ? `<div class="path-heading"><div><a href="#${route}">${language ? 'Semua bahasa' : 'Semua materi SMA'}</a><h1>${directSubject}</h1>${language ? `<p class="meta">${curriculumNotes[directSubject]}</p>` : ''}<p>Ikuti urutan modul atau cari topik yang ingin dipelajari.</p></div><span aria-hidden="true">${target.mark}</span></div>` : `<h1>${language ? 'Belajar Bahasa' : 'Materi SMA'}</h1>`}
    <form class="catalog-filters"><fieldset ${directSubject ? 'hidden' : ''}><legend>Pilih mata pelajaran</legend><div class="catalog-options">${options(subjects,'subject')}</div></fieldset>
    <fieldset data-refine hidden><legend>Cari dan saring modul</legend><label for="module-search">Cari topik atau judul</label><input id="module-search" type="search" placeholder="Contoh: ${language ? 'sapaan' : 'energi'}">
    <fieldset><legend>${language ? 'Tingkat' : 'Kelas'} (opsional)</legend><div class="catalog-options">${options(ready[route],'level')}</div></fieldset>
    <button type="button" data-clear>Hapus pencarian dan filter</button></fieldset></form>
    <p class="meta" role="status" data-status></p><div class="catalog-timelines" data-results></div></section>`;
  const form = main.querySelector('form');
  const search = form.querySelector('#module-search');
  const refine = form.querySelector('[data-refine]');
  const status = main.querySelector('[data-status]');
  const results = main.querySelector('[data-results]');
  const checked = name => [...form.querySelectorAll(`[name="${name}"]:checked`)].map(input => input.value);
  for (const input of form.querySelectorAll('[name="subject"]')) input.checked = state.subjects.includes(input.value);
  for (const input of form.querySelectorAll('[name="level"]')) input.checked = state.levels.includes(input.value);
  search.value = state.query;
  function update() {
    state.subjects = checked('subject');
    state.levels = checked('level');
    state.query = search.value;
    refine.hidden = !state.subjects.length;
    const matches = filterModules(collection, state.subjects, state.levels, state.query);
    const available = matches.filter(lesson => !lesson.pending).length;
    const pending = matches.length - available;
    status.textContent = !state.subjects.length ? 'Centang mata pelajaran untuk melihat modul.' : matches.length
      ? `${available} modul bisa dibuka · ${pending} dalam persiapan.`
      : state.query.trim() ? 'Tidak ada hasil. Coba kata kunci lain atau longgarkan filter.'
      : 'Belum ada modul terbit untuk pilihan ini. Coba kelas, tingkat, atau mata pelajaran lain.';
    results.innerHTML = state.subjects.flatMap(subject => ready[route].map(level =>
      timeline(subject, level, timelineSteps(collection, matches, subject, level), learningTrack(collection,subject,level)))).join('');
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', update);
  form.querySelector('[data-clear]').addEventListener('click', () => {
    search.value = '';
    for (const input of form.querySelectorAll('[name="level"]')) input.checked = false;
    update();
    search.focus();
  });
  update();
  if (directSubject && fromCover) {
    main.querySelector('.path-heading').classList.add('path-arrival');
  }
}

function renderLesson(lesson) {
  const practice = lesson.practice;
  const toneRecording = lesson.id === 'mandarin' ? '<div class="tone-recording"><p><strong>Dengarkan empat nada berurutan</strong><br><span lang="zh-Latn">mā · má · mǎ · mà</span></p><audio controls preload="none" aria-label="Rekaman empat nada Mandarin"><source src="mandarin-empat-nada.ogg" type="audio/ogg"></audio><p class="meta">Rekaman: <a href="https://commons.wikimedia.org/wiki/File:Zh-pinyin_tones_with_ma.ogg">Peter Isotalo, Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · berkas disajikan tanpa perubahan.</p></div>' : '';
  const track = lesson.audio ? 'bahasa' : 'sma';
  const suggested = nextLesson(lessons, lesson.id);
  const sequence = learningTrack(lessons,lesson.subject,lesson.level);
  const previous = sequence[sequence.indexOf(lesson)-1];
  const ruler = lesson.id === 'fisika' ? `<section class="ruler"><h2>Geser posisi pita</h2><p>Ubah posisi ujung kiri atau kanan dan amati panjangnya.</p><svg viewBox="0 0 420 84" aria-hidden="true"><rect x="20" y="39" width="380" height="38" rx="5" fill="#e7f3ec"/><g fill="#17392f" stroke="none" text-anchor="middle" font-size="12">${Array.from({length: 9}, (_, i) => `<path d="M${20 + i*47.5} 39v13" stroke="#17392f"/><text x="${20 + i*47.5}" y="69">${i}</text>`).join('')}</g><rect data-tape y="13" height="14" rx="3" fill="#21563e"/></svg><div class="ruler-controls"><label>Ujung kiri <span data-left></span><input aria-label="Ujung kiri" type="range" data-start min="0" max="54" value="20"></label><label>Ujung kanan <span data-right></span><input aria-label="Ujung kanan" type="range" data-end min="20" max="80" value="54"></label></div><output data-length></output></section>` : '';
  const guided = lesson.examples ? `<section class="guided"><h2 id="guided-heading" tabindex="-1">Soal terbimbing</h2><p class="meta">Coba kerjakan sendiri dulu, lalu buka pembahasannya.</p>${lesson.examples.map(([question, steps], i) => `<details class="worked"><summary><span>Soal ${i + 1}</span>${question}</summary><ol>${steps.map(step => `<li>${step}</li>`).join('')}</ol></details>`).join('')}</section>` : '';
  const keyPoints = lesson.summary ? `<section class="key-points"><h2 id="summary-heading" tabindex="-1">Intinya</h2><ul>${lesson.summary.map(point => `<li>${point}</li>`).join('')}</ul></section>` : '';
  main.innerHTML = `<article class="lesson"><nav class="trail" aria-label="Lokasi modul"><a href="#${lesson.audio ? 'bahasa' : 'sma'}">${lesson.audio ? 'Bahasa' : 'Materi SMA'}</a><span aria-hidden="true">/</span><span>${lesson.level}</span><span aria-hidden="true">/</span><span class="subject-tag ${lesson.audio ? 'language' : 'school'}">${lesson.subject}</span></nav><h1>${lesson.title}</h1>
    <p class="lesson-goal">${lesson.goal}</p>
    ${previous ? `<p class="meta">Kalau perlu bekal: <a href="#modul/${previous.id}">${previous.title}</a></p>` : ''}
    <div class="lesson-jumps" role="group" aria-label="Bagian modul"><button type="button" data-jump="example-heading">Lihat contoh</button>${practice ? '<button type="button" data-jump="practice-heading">Coba latihan</button>' : ''}<button type="button" data-jump="quiz-heading">Buka kuis</button></div>
    <section><h2>Materi</h2>${lesson.material.map(text => `<p>${text}</p>`).join('')}</section>
    <section><h2 id="example-heading" tabindex="-1">Contoh langkah demi langkah</h2><p class="example">${lesson.example}</p>${lesson.id === 'fisika' ? '<img class="diagram" src="penggaris.svg" alt="Pita mulai dari 2,0 cm dan berakhir di 5,4 cm pada penggaris.">' : ''}
    ${lesson.steps ? `<ol>${lesson.steps.map(step => `<li><p>${step}</p></li>`).join('')}</ol>` : ''}
    ${lesson.pitfall ? `<aside class="example"><strong>Kesalahan umum</strong><p>${lesson.pitfall}</p></aside>` : ''}</section>
    ${guided}
    ${ruler}
    ${lesson.audio ? `<section><h2>Dengarkan contoh</h2>${toneRecording}<ul class="listening ${lesson.id === 'mandarin' ? 'tone-grid' : ''}">${lesson.audio.map(([label,line],i) => `<li><div><strong lang="${lesson.lang}">${line}</strong><span>${lesson.id === 'mandarin' ? `<span lang="zh-Latn">${label}</span> · ${toneDirections[i]}` : label}</span></div>${lesson.id === 'mandarin' ? `<svg viewBox="0 0 40 32" aria-hidden="true"><path d="${toneLines[i]}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.5"/></svg>` : ''}<button type="button" data-audio="${i}" aria-label="Putar ${label}">Putar</button></li>`).join('')}</ul><p class="meta" id="audio-feedback" role="status">Audio sintetis mengikuti ketersediaan suara di browser.</p></section>` : ''}
    ${lesson.id === 'kimia' ? '<section><h2>Simulasi penyaringan</h2><div class="animation"><output class="demo-state" aria-live="polite">Pasir + air</output><p class="demo-text">Siapkan campuran yang akan dipisahkan.</p><button type="button" id="demo">Langkah berikutnya</button></div></section>' : ''}
    ${practice ? `<section id="practice"><h2 id="practice-heading" tabindex="-1">Coba dulu</h2>${lesson.id === 'fisika' ? '<img class="diagram" src="latihan-penggaris.svg" alt="Pita menutupi skala penggaris dari 3,0 sampai 7,5 sentimeter.">' : ''}<fieldset class="question"><legend>${practice[0]}</legend><div class="audio">${choiceOrder(practice[1].length).map(i => `<button type="button" data-practice="${i}" aria-pressed="false">${practice[1][i]}</button>`).join('')}</div><p class="feedback" role="status"></p><button type="button" data-continue hidden>Lanjut ke kuis</button></fieldset></section>` : ''}
    ${keyPoints}
    <section><h2 id="quiz-heading" tabindex="-1">Kuis</h2><form>${lesson.quiz.map(([question, choices], i) => `<fieldset class="question"><legend>${i+1}. ${question}</legend>${choiceOrder(choices.length).map(j => `<label><input type="radio" name="q${i}" value="${j}" required> ${choices[j]}</label>`).join('')}<p class="feedback"></p></fieldset>`).join('')}<button class="primary">Periksa jawaban</button><p role="status" id="score"></p></form></section>
    <section class="after-quiz" aria-labelledby="after-title" hidden><h2 id="after-title">Mau lanjut ke mana?</h2><div class="after-actions"><button type="button" data-retry-wrong hidden>Ulangi soal yang keliru</button><button type="button" data-retry>Ulangi kuis</button>${suggested ? `<a href="#modul/${suggested.id}">Lanjut: ${suggested.title}</a>` : ''}<a href="#${track}">Kembali ke daftar modul</a></div></section>
  </article>`;
  for (const jump of main.querySelectorAll('[data-jump]')) {
    jump.addEventListener('click', () => document.getElementById(jump.dataset.jump).focus());
  }
  if (ruler) {
    const demo = main.querySelector('.ruler');
    const start = demo.querySelector('[data-start]');
    const end = demo.querySelector('[data-end]');
    const showCm = value => (value / 10).toLocaleString('id-ID', {minimumFractionDigits:1}) + ' cm';
    function updateRuler() {
      const position = measureTape(Number(start.value), Number(end.value));
      start.max = position.end;
      end.min = position.start;
      demo.querySelector('[data-left]').textContent = showCm(position.start);
      demo.querySelector('[data-right]').textContent = showCm(position.end);
      start.setAttribute('aria-valuetext', showCm(position.start));
      end.setAttribute('aria-valuetext', showCm(position.end));
      const tape = demo.querySelector('[data-tape]');
      tape.setAttribute('x', 20 + position.start * 4.75);
      tape.setAttribute('width', position.length * 4.75);
      demo.querySelector('[data-length]').textContent = showCm(position.end) + ' − ' + showCm(position.start) + ' = ' + showCm(position.length);
    }
    demo.addEventListener('input', updateRuler);
    updateRuler();
  }
  const activity = main.querySelector('#practice');
  if (activity) {
    const choices = activity.querySelectorAll('[data-practice]');
    const feedback = activity.querySelector('[role="status"]');
    const next = activity.querySelector('[data-continue]');
    next.addEventListener('click', () => main.querySelector('#quiz-heading').focus());
    for (const button of choices) button.addEventListener('click', () => {
      const choice = Number(button.dataset.practice);
      for (const option of choices) option.setAttribute('aria-pressed', String(option === button));
      const correct = choice === practice[3];
      feedback.dataset.result = correct ? 'correct' : 'retry';
      feedback.textContent = correct ? practice[2][choice] : 'Coba lagi. ' + practice[2][choice];
      next.hidden = !correct;
    });
  }
  const form = main.querySelector('form');
  const afterQuiz = main.querySelector('.after-quiz');
  const questions = [...form.querySelectorAll('fieldset')];
  const retryWrong = afterQuiz.querySelector('[data-retry-wrong]');
  const scoreLine = form.querySelector('#score');
  let currentAttempt = null;
  function showAttempt(attempt, restored = false) {
    currentAttempt = attempt;
    for (const [index, field] of questions.entries()) {
      field.hidden = false;
      const message = field.querySelector('.feedback');
      const wrong = attempt.wrong.includes(index);
      message.dataset.quizResult = wrong ? 'retry' : 'correct';
      message.textContent = (wrong ? 'Belum tepat. ' : 'Benar. ') + lesson.quiz[index][3];
      if (wrong) {
        const example = document.createElement('button');
        example.type = 'button';
        example.textContent = 'Lihat contoh';
        example.addEventListener('click', () => main.querySelector('#example-heading').focus());
        message.append(' ', example);
      }
    }
    scoreLine.textContent = `${restored ? 'Skor terakhir' : 'Skor'}: ${attempt.score} dari ${lesson.quiz.length} benar.`;
    retryWrong.hidden = !attempt.wrong.length;
    afterQuiz.hidden = false;
  }
  function resetQuiz(onlyWrong) {
    for (const [index, field] of questions.entries()) {
      const redo = !onlyWrong || currentAttempt.wrong.includes(index);
      field.hidden = !redo;
      if (redo) for (const input of field.querySelectorAll('input')) input.checked = false;
      const feedback = field.querySelector('.feedback');
      feedback.textContent = '';
      delete feedback.dataset.quizResult;
    }
    scoreLine.textContent = onlyWrong ? 'Jawab kembali soal yang keliru. Jawaban benar tetap tersimpan.' : '';
    main.querySelector('#quiz-heading').focus();
    afterQuiz.hidden = true;
  }
  retryWrong.addEventListener('click', () => resetQuiz(true));
  afterQuiz.querySelector('[data-retry]').addEventListener('click', () => resetQuiz(false));
  form.addEventListener('change', () => {
    if (afterQuiz.hidden) return;
    scoreLine.textContent = '';
    for (const feedback of form.querySelectorAll('.feedback')) {
      feedback.textContent = '';
      delete feedback.dataset.quizResult;
    }
    afterQuiz.hidden = true;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    const attempt = gradeQuiz(lesson.quiz,questions.map((_,i) => answers.get('q'+i)));
    saveProgress(lesson.id,true,attempt);
    showAttempt(attempt);
  });
  const saved = progress.attempts?.[lesson.id]?.answers;
  if (Array.isArray(saved) && saved.length === questions.length &&
      saved.every((value,index) => [...questions[index].querySelectorAll('input')].some(input => input.value === value))) {
    questions.forEach((field,index) => {
      for (const input of field.querySelectorAll('input')) input.checked = input.value === saved[index];
    });
    showAttempt(gradeQuiz(lesson.quiz,saved),true);
  }
  if (lesson.audio) {
    const status = main.querySelector('#audio-feedback');
    for (const button of main.querySelectorAll('[data-audio]')) button.addEventListener('click', () => {
      if (!window.speechSynthesis) {
        status.textContent = 'Audio sintetis tidak tersedia di browser ini. Gunakan transkrip di atas.';
        return;
      }
      const speech = new SpeechSynthesisUtterance(lesson.audio[Number(button.dataset.audio)][1]);
      speech.lang = lesson.lang;
      speech.rate = 0.82;
      const voices = speechSynthesis.getVoices();
      const voice = voices.find(item => item.lang.toLowerCase() === lesson.lang.toLowerCase()) ??
        voices.find(item => item.lang.toLowerCase().split('-')[0] === lesson.lang.split('-')[0]);
      if (voices.length && !voice) {
        status.textContent = 'Suara untuk bahasa ini belum tersedia di perangkat. Gunakan transkrip di atas.';
        return;
      }
      if (voice) speech.voice = voice;
      speech.onerror = event => {
        if (!['canceled','interrupted'].includes(event.error)) status.textContent = 'Audio gagal diputar. Gunakan transkrip di atas.';
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(speech);
    });
  }
  const demo = main.querySelector('#demo');
  if (demo) {
    const steps = [
      ['Pasir + air','Siapkan campuran yang akan dipisahkan.'],
      ['Campuran → penyaring','Tuang campuran melalui penyaring.'],
      ['Pasir tertahan · Air lolos','Pasir tertahan sebagai residu. Air yang lolos disebut filtrat.']
    ];
    let step = 0;
    demo.addEventListener('click', () => {
      step = (step + 1) % steps.length;
      main.querySelector('.demo-state').textContent = steps[step][0];
      main.querySelector('.demo-text').textContent = steps[step][1];
      demo.textContent = step === steps.length - 1 ? 'Ulangi simulasi' : 'Langkah berikutnya';
    });
  }
}

function render(event) {
  window.speechSynthesis?.cancel();
  const route = location.hash.slice(1);
  const lesson = lessons.find(item => route === 'modul/' + item.id);
  const section = lesson ? (lesson.audio ? 'bahasa' : 'sma') : resolveCatalog(route)?.group ?? (route === 'daftarku' ? route : 'beranda');
  document.body.classList.toggle('browse-home', !lesson && (!route || route === 'beranda'));
  document.body.classList.toggle('lesson-view', Boolean(lesson));
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === section) link.setAttribute('aria-current', lesson ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }
  if (lesson) {
    saveProgress(lesson.id);
    renderLesson(lesson);
  }
  else if (route.startsWith('modul/')) main.innerHTML = '<section class="section"><h1>Modul belum ditemukan</h1><p><a href="#beranda">Kembali ke beranda</a></p></section>';
  else if (route === 'daftarku' && typeof renderSaved === 'function') renderSaved();
  else if (route === 'tentang') main.innerHTML = '<section class="section"><h1>Tentang Dikit Dulu</h1><p>Materi bahasa dan SMA dengan contoh, latihan, dan kuis. Progres serta Daftarku disimpan di browser ini.</p></section>';
  else renderHome(route);
  selectedCover = '';
  document.title = lesson ? lesson.title + ' · Dikit Dulu' : 'Dikit Dulu';
  if (typeof enhanceDesign === 'function') enhanceDesign(route,lesson);
  const heading = main.querySelector('h1,h2');
  if (heading && event) {
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}

window.addEventListener('hashchange', render);
render();
