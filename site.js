'use strict';
const main = document.querySelector('#main');
const ready = {bahasa:['Pemula','Menengah','Lanjutan'],sma:['Kelas 10','Kelas 11','Kelas 12']};
const languageLessons = lessons.filter(lesson => lesson.audio);
const schoolLessons = lessons.filter(lesson => !lesson.audio);
const toneDirections = ['Tinggi dan datar', 'Naik', 'Turun lalu naik', 'Turun tajam'];
const entryLinks = '<div class="entry-links"><a class="entry language" href="#bahasa"><strong>Belajar Bahasa</strong><span>Mandarin, Inggris, dan Prancis</span></a><a class="entry school" href="#sma"><strong>Materi SMA</strong><span>Informatika, Matematika, Fisika, dan lainnya</span></a></div>';
const cards = collection => collection.map(lesson => `<article class="card"><p class="meta">${lesson.subject} · ${lesson.level}</p><h3>${lesson.title}</h3><p>${lesson.goal}</p><a href="#modul/${lesson.id}">Buka modul<span class="sr-label">: ${lesson.title}</span></a></article>`).join('');

function renderHome(route) {
  const group = Object.hasOwn(ready, route) ? route : '';
  const groups = group ? [group] : ['bahasa','sma'];
  const headingTag = group ? 'h1' : 'h2';
  main.innerHTML = `${group ? '' : '<section class="hero"><h1>Satu topik tiap kali.</h1><p>Belajar bahasa dan materi SMA dengan contoh singkat dan latihan yang langsung dibahas.</p>' + entryLinks + '</section>'}
    ${groups.map(key => `<section class="section"><${headingTag}>${key === 'bahasa' ? 'Belajar Bahasa' : 'Materi SMA'}</${headingTag}><div class="filters" role="group" aria-label="Pilih tingkat">${ready[key].map((label,i) => `<button type="button" aria-pressed="${i === 0}" data-level="${label}">${label}</button>`).join('')}</div><p class="meta" role="status" data-status></p><div class="grid" data-grid="${key}">${cards(key === 'bahasa' ? languageLessons : schoolLessons)}</div></section>`).join('')}`;
  for (const section of main.querySelectorAll('.section')) {
    section.querySelector('.filters').addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      for (const item of section.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item === button));
      const grid = section.querySelector('[data-grid]');
      const collection = grid.dataset.grid === 'bahasa' ? languageLessons : schoolLessons;
      const filtered = collection.filter(lesson => lesson.level === button.dataset.level);
      const hasAdvancedMath = grid.dataset.grid === 'sma' && button.dataset.level !== 'Kelas 10';
      section.querySelector('[data-status]').textContent = filtered.length ? `${filtered.length} modul tersedia.` : `${button.dataset.level} · Dalam persiapan. Pilih ${grid.dataset.grid === 'bahasa' ? 'Pemula' : 'Kelas 10'} untuk membuka modul yang tersedia.`;
      grid.innerHTML = cards(filtered) + (hasAdvancedMath ? `<article class="card"><p class="meta">${button.dataset.level} · Mata pelajaran pilihan</p><h3>Matematika Tingkat Lanjut</h3><p>Modul dalam rencana.</p></article>` : '');
    });
  }
}

function renderLesson(lesson) {
  const practice = lesson.practice;
  main.innerHTML = `<article class="lesson"><nav class="trail" aria-label="Lokasi modul"><a href="#${lesson.audio ? 'bahasa' : 'sma'}">${lesson.audio ? 'Bahasa' : 'Materi SMA'}</a><span aria-hidden="true">/</span><span>${lesson.level}</span><span aria-hidden="true">/</span><span class="subject-tag ${lesson.audio ? 'language' : 'school'}">${lesson.subject}</span></nav><h1>${lesson.title}</h1>
    <section><h2>Tujuan belajar</h2><p>${lesson.goal}</p></section>
    <section><h2>Materi singkat</h2>${lesson.material.map(text => `<p>${text}</p>`).join('')}</section>
    <section><h2>Contoh langkah demi langkah</h2><p class="example">${lesson.example}</p>${lesson.id === 'fisika' ? '<img class="diagram" src="penggaris.svg" alt="Pita mulai dari 2,0 cm dan berakhir di 5,4 cm pada penggaris.">' : ''}
    ${lesson.steps ? `<ol>${lesson.steps.map(step => `<li><p>${step}</p></li>`).join('')}</ol>` : ''}
    ${lesson.pitfall ? `<aside class="example"><strong>Kesalahan umum</strong><p>${lesson.pitfall}</p></aside>` : ''}</section>
    ${lesson.audio ? `<section><h2>Dengarkan contoh</h2><ul class="listening">${lesson.audio.map(([label,line],i) => `<li><div><strong lang="${lesson.lang}">${line}</strong><span>${lesson.id === 'mandarin' ? `<span lang="zh-Latn">${label}</span> · ${toneDirections[i]}` : label}</span></div><button type="button" data-audio="${i}" aria-label="Putar ${label}">Putar</button></li>`).join('')}</ul><p class="meta" id="audio-feedback" role="status">Audio sintetis mengikuti ketersediaan suara di browser.</p></section>` : ''}
    ${lesson.id === 'kimia' ? '<section><h2>Simulasi penyaringan</h2><div class="animation"><output class="demo-state" aria-live="polite">Pasir + air</output><p class="demo-text">Siapkan campuran yang akan dipisahkan.</p><button type="button" id="demo">Langkah berikutnya</button></div></section>' : ''}
    ${practice ? `<section id="practice"><h2>Coba dulu</h2>${lesson.id === 'fisika' ? '<img class="diagram" src="latihan-penggaris.svg" alt="Pita menutupi skala penggaris dari 3,0 sampai 7,5 sentimeter.">' : ''}<fieldset class="question"><legend>${practice[0]}</legend><div class="audio">${practice[1].map((choice, i) => `<button type="button" data-practice="${i}" aria-pressed="false">${choice}</button>`).join('')}</div><p class="feedback" role="status"></p><button type="button" data-continue hidden>Lanjut ke kuis</button></fieldset></section>` : ''}
    <section><h2 id="quiz-heading" tabindex="-1">Kuis</h2><form>${lesson.quiz.map(([question, choices], i) => `<fieldset class="question"><legend>${i+1}. ${question}</legend>${choices.map((choice,j) => `<label><input type="radio" name="q${i}" value="${j}" required> ${choice}</label>`).join('')}<p class="feedback"></p></fieldset>`).join('')}<button class="primary">Periksa jawaban</button><p role="status" id="score"></p></form></section>
  </article>`;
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
  form.addEventListener('change', () => {
    if (!form.querySelector('#score').textContent) return;
    form.querySelector('#score').textContent = '';
    for (const feedback of form.querySelectorAll('.feedback')) feedback.textContent = '';
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answers = new FormData(form);
    let score = 0;
    form.querySelectorAll('.feedback').forEach((feedback,i) => {
      const [, , correct, explanation] = lesson.quiz[i];
      const right = answers.get('q' + i) === String(correct);
      if (right) score++;
      feedback.textContent = (right ? 'Benar. ' : 'Belum tepat. ') + explanation;
    });
    main.querySelector('#score').textContent = `Skor: ${score} dari ${lesson.quiz.length} benar.`;
  });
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

function render() {
  window.speechSynthesis?.cancel();
  const route = location.hash.slice(1);
  const lesson = lessons.find(item => route === 'modul/' + item.id);
  const section = lesson ? (lesson.audio ? 'bahasa' : 'sma') : Object.hasOwn(ready, route) ? route : 'beranda';
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === section) link.setAttribute('aria-current', lesson ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }
  if (lesson) renderLesson(lesson);
  else if (route.startsWith('modul/')) main.innerHTML = '<section class="section"><h1>Modul belum ditemukan</h1><p><a href="#beranda">Kembali ke beranda</a></p></section>';
  else renderHome(route);
  document.title = lesson ? lesson.title + ' · Dikit Dulu' : 'Dikit Dulu';
  const heading = main.querySelector('h1,h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  window.scrollTo(0,0);
}

window.addEventListener('hashchange', render);
render();
