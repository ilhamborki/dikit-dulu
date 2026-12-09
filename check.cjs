const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('quiz attempts survive reopening and expose only mistaken answers for review', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'learning.js'),'utf8'), context);
  vm.runInContext("const quiz=[['a',[],0,''],['b',[],1,'']]; const attempt=gradeQuiz(quiz,['0','0']); const progressSaved=recordProgress(recordProgress({},'fisika',true,attempt),'fisika')", context);
  assert.equal(vm.runInContext("progressSaved.attempts.fisika.score", context),1);
  assert.equal(vm.runInContext("progressSaved.attempts.fisika.wrong.join()", context),'1');
  assert.equal(vm.runInContext("trackProgress([{id:'fisika'},{id:'gerak'}],progressSaved).next.id", context),'gerak');
  assert.equal(vm.runInContext("trackProgress([{id:'fisika'},{id:'gerak'}],progressSaved).completed", context),1);
});
test('answer options are shuffled for display without changing their values', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'learning.js'),'utf8'), context);
  for (const count of [2,3,4]) {
    const seen = new Set();
    for (let run = 0; run < 200; run++) {
      const order = vm.runInContext(`choiceOrder(${count})`, context);
      assert.deepEqual([...order].sort((a,b) => a-b), Array.from({length:count}, (_,index) => index));
      seen.add(order[0]);
    }
    assert.equal(seen.size, count, 'every option can appear first when there are ' + count + ' options');
  }
  assert.equal(vm.runInContext('choiceOrder(2, () => 0).join()', context), '1,0');
  assert.equal(vm.runInContext('choiceOrder(2, () => 0.99).join()', context), '0,1');
  const site = fs.readFileSync(require('node:path').join(__dirname,'site.js'),'utf8');
  assert.ok(site.includes('choiceOrder(practice[1].length)'), 'practice options must use choiceOrder');
  assert.ok(site.includes('choiceOrder(choices.length)'), 'quiz options must use choiceOrder');
});
test('curriculum additions are placed after their prerequisites', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','remaining-language.js','remaining-school.js','module-notes.js','complete-roadmap.js','learning.js']) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  for (const [before, added] of [
    ['kimia-perubahan','kimia-kelas-10-partikel-penyusun-materi'],
    ['kimia-ikatan','kimia-kelas-11-gaya-antarmolekul'],
    ['kimia-kelas-12-kelarutan','kimia-kelas-12-sifat-koligatif-larutan'],
    ['biologi','biologi-kelas-10-virus-bakteri-dan-jamur'],
    ['fisika-kelas-12-listrik-dan-magnet','fisika-kelas-12-teori-dasar-digital'],
    ['matematika-wajib-kelas-10-persamaan-dan-pertidaksamaan','matematika-wajib-kelas-10-sistem-pertidaksamaan-linear-dua-variabel'],
    ['matematika-wajib-kelas-10-statistika-dan-peluang-dasar','matematika-wajib-kelas-10-kuartil-dan-box-plot'],
    ['matematika-wajib-kelas-12-aturan-pencacahan','matematika-wajib-kelas-12-peluang-dasar'],
    ['mtl-distribusi-peluang','matematika-tingkat-lanjut-kelas-12-distribusi-binomial'],
    ['matematika-tingkat-lanjut-kelas-12-distribusi-binomial','matematika-tingkat-lanjut-kelas-12-distribusi-normal']
  ]) {
    assert.equal(vm.runInContext(`nextLesson(lessons, '${before}').id`, context), added);
  }
  assert.equal(vm.runInContext("lessons.find(l => l.id === 'matematika-wajib-kelas-10-statistika-dan-peluang-dasar').title", context), 'Statistika dasar');
  assert.equal(vm.runInContext("lessons.filter(l => /^Pelajari /.test(l.goal)).length", context), 0);
});
test('shelf navigation detects both edges and tolerates fractional scrolling', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'learning.js'),'utf8'), context);
  assert.equal(vm.runInContext('shelfEdges(0, 300, 650).previous',context), false);
  assert.equal(vm.runInContext('shelfEdges(120, 300, 650).next',context), true);
  assert.equal(vm.runInContext('shelfEdges(349.5, 300, 650).next',context), false);
});
test('all 105 remaining topics have exactly one complete learnable module', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','remaining-language.js','remaining-school.js','module-notes.js','complete-roadmap.js']) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  assert.equal(vm.runInContext('lessons.length', context), 174);
  assert.equal(vm.runInContext('roadmapTopics.length', context), 0);
  assert.equal(vm.runInContext("lessons.filter(item => item.subject === 'Fisika' && item.level === 'Kelas 10').sort((a,b) => a.order-b.order)[0].id", context), 'fisika');
  const added = vm.runInContext('lessons.slice(69)', context);
  for (const lesson of added) {
    assert.ok(lesson.id && lesson.material[0] && lesson.example && lesson.pitfall);
    assert.equal(lesson.steps.length,3);
    assert.equal(lesson.quiz.length,2);
    assert.ok(lesson.practice[2].every(Boolean));
    for (const [question, choices, answer, explanation] of lesson.quiz) {
      assert.ok(question && explanation && choices[answer] && choices[0] !== choices[1]);
    }
  }
});
test('French beginner path has seven modules and no pending topics', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','learning.js']) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  assert.equal(vm.runInContext("learningTrack(lessons, 'Prancis', 'Pemula').length", context), 7);
  assert.equal(vm.runInContext("learningTrack(roadmapTopics, 'Prancis', 'Pemula').length", context), 0);
  assert.equal(vm.runInContext("nextLesson(lessons, 'prancis-etre-avoir').id", context), 'prancis-rutinitas');
});
test('English beginner path is complete and ends with everyday situations', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','learning.js']) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  assert.equal(vm.runInContext("learningTrack(lessons, 'Inggris', 'Pemula').length", context), 6);
  assert.equal(vm.runInContext("learningTrack(roadmapTopics, 'Inggris', 'Pemula').length", context), 0);
  assert.equal(vm.runInContext("nextLesson(lessons, 'inggris-jadwal').id", context), 'inggris-arah');
  assert.equal(vm.runInContext("nextLesson(lessons, 'inggris-arah').id", context), 'inggris-belanja');
});
test('Mandarin beginner path covers eight modules and has no pending topics', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','learning.js']) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  assert.equal(vm.runInContext("learningTrack(lessons, 'Mandarin', 'Pemula').length", context), 8);
  assert.equal(vm.runInContext("learningTrack(roadmapTopics, 'Mandarin', 'Pemula').length", context), 0);
  assert.equal(vm.runInContext("nextLesson(lessons, 'mandarin-makanan').id", context), 'mandarin-arah');
  const audio = fs.readFileSync(require('node:path').join(__dirname, 'mandarin-empat-nada.ogg'));
  assert.equal(audio.subarray(0, 4).toString(), 'OggS');
});
test('a subject deep link opens the matching catalog and rejects unknown subjects', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  assert.equal(vm.runInContext("resolveCatalog('sma/kimia').subject", context), 'Kimia');
  assert.equal(vm.runInContext("resolveCatalog('bahasa/kimia')", context), undefined);
  assert.equal(vm.runInContext("resolveCatalog('bahasa').group", context), 'bahasa');
});
test('search preserves timeline position and planned topics follow available modules', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  const positions = vm.runInContext(`(() => {
    const course = [{id:'b',subject:'Fisika',level:'Kelas 10',order:2},{id:'a',subject:'Fisika',level:'Kelas 10',order:1},{pending:true,subject:'Fisika',level:'Kelas 10'}];
    return timelineSteps(course, [course[0],course[2]], 'Fisika', 'Kelas 10').map(step => step.position).join(',');
  })()`, context);
  assert.equal(positions, '2,3');
});
test('guided navigation stops at the end of a subject and honors explicit order', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  vm.runInContext("const track = [{id:'b',subject:'Fisika',level:'Kelas 10',order:2},{id:'a',subject:'Fisika',level:'Kelas 10',order:1},{id:'c',subject:'Kimia',level:'Kelas 10',order:3}]", context);
  assert.equal(vm.runInContext("nextLesson(track, 'a').id", context), 'b');
  assert.equal(vm.runInContext("nextLesson(track, 'b')", context), undefined);
});
test('every agreed subject has materials at all planned levels', () => {
  const context = vm.createContext({});
  for (const file of ['lessons.js','curriculum.js','roadmap.js','remaining-language.js','remaining-school.js','module-notes.js','complete-roadmap.js']) {
    const path = require('node:path').join(__dirname, file);
    assert.ok(fs.existsSync(path), file + ' is missing');
    vm.runInContext(fs.readFileSync(path, 'utf8'), context);
  }
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  const lessons = vm.runInContext('lessons', context);
  assert.equal(vm.runInContext("nextLesson(lessons, 'kimia-atom').id", context), 'kimia-ikatan');
  assert.equal(vm.runInContext("nextLesson(lessons, 'kimia-kelas-10-hukum-dasar-kimia').id", context), 'kimia-stoikiometri');
  assert.equal(vm.runInContext("nextLesson(lessons, 'fisika-kelas-10-membaca-grafik-hasil-pengukuran').id", context), 'fisika-vektor-gerak');
  assert.equal(vm.runInContext("learningTrack(lessons, 'Matematika Wajib', 'Kelas 11').slice(0,2).map(l => l.id).join(',')", context), 'matematika-barisan,matematika-bunga');
  assert.equal(vm.runInContext("lessons.find(l => l.id === 'matematika-wajib-kelas-11-matriks-untuk-penyajian-data').level", context), 'Kelas 10');
  for (const id of ['mandarin-hanzi','inggris-rutinitas','prancis-artikel','informatika-variabel','ekonomi-bank','matematika-trigonometri','mtl-elips','biologi-jaring','fisika-terbarukan','kimia-persamaan']) {
    assert.ok(lessons.some(lesson => lesson.id === id), id + ' is missing');
  }
  assert.ok(lessons.some(lesson => lesson.id === 'mtl-trigonometri' && lesson.level === 'Kelas 11'));
  assert.ok(lessons.some(lesson => lesson.id === 'mtl-distribusi-peluang' && lesson.level === 'Kelas 12'));
  const tracks = [
    [['Mandarin','Inggris','Prancis'], ['Pemula','Menengah','Lanjutan']],
    [['Informatika','Ekonomi','Matematika Wajib','Biologi','Fisika','Kimia'], ['Kelas 10','Kelas 11','Kelas 12']],
    [['Matematika Tingkat Lanjut'], ['Kelas 11','Kelas 12']]
  ];
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length);
  for (const lesson of lessons) {
    assert.ok(lesson.goal && lesson.material.length && lesson.example && lesson.steps.length >= 3 && lesson.pitfall);
    assert.ok(lesson.practice && lesson.quiz.length >= 2);
  }
  const missing = tracks.flatMap(([subjects, levels]) => subjects.flatMap(subject =>
    levels.filter(level => !lessons.some(lesson => lesson.subject === subject && lesson.level === level))
      .map(level => subject + ' ' + level)));
  assert.deepEqual(missing, [], 'Jalur yang belum memiliki modul');
});
test('catalog requires a subject and combines class with multiword search', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  vm.runInContext("const sample = [{subject:'Fisika',level:'Kelas 10',title:'Energi dan perubahannya',goal:''},{subject:'Kimia',level:'Kelas 11',title:'Energi reaksi',goal:''}]", context);
  assert.equal(vm.runInContext("filterModules(sample, [], [], 'energi').length", context), 0);
  assert.equal(vm.runInContext("filterModules(sample, ['Fisika','Kimia'], ['Kelas 10'], 'perubahannya ENERGI')[0].subject", context), 'Fisika');
  assert.equal(vm.runInContext("filterModules(sample, ['Fisika'], ['Kelas 11'], '').length", context), 0);
});
test('next lesson stays within the current learning track', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  assert.equal(vm.runInContext("nextLesson([{id:'m',subject:'Mandarin'},{id:'f',subject:'Fisika'},{id:'p',subject:'Mandarin'}], 'm').id", context), 'p');
  assert.equal(vm.runInContext("nextLesson([{id:'m',audio:[]},{id:'f'}], 'f')", context), undefined);
});
test('ruler uses distance between endpoints and keeps handles in order', () => {
  const path = require('node:path').join(__dirname, 'learning.js');
  assert.ok(fs.existsSync(path), 'learning interactions missing');
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path, 'utf8'), context);
  assert.equal(vm.runInContext('measureTape(20, 54).length', context), 34);
  assert.equal(vm.runInContext('measureTape(70, 40).start', context), 40);
});
test('finishing a module preserves completion when it is reopened', () => {
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  assert.equal(vm.runInContext("recordProgress(recordProgress({}, 'fisika', true), 'fisika').status.fisika", context), 'done');
  assert.equal(vm.runInContext("recordProgress({}, 'mandarin').last", context), 'mandarin');
});
test('all lessons have unique links, complete activities, and language continuations', () => {
  const path = require('node:path').join(__dirname, 'lessons.js');
  assert.ok(fs.existsSync(path), 'lesson catalog is missing');
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path, 'utf8'), context);
  const lessons = vm.runInContext('lessons', context);
  for (const id of ['informatika-algoritma','ekonomi-prioritas','biologi-ekosistem','mandarin-jam']) {
    assert.ok(lessons.some(lesson => lesson.id === id), id + ' is missing');
  }
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname, 'learning.js'), 'utf8'), context);
  for (const [first, second] of [['mandarin','mandarin-sapaan'],['inggris','inggris-keluarga'],['prancis','prancis-angka'],['fisika','fisika-energi'],['kimia','kimia-perubahan']]) {
    assert.equal(vm.runInContext(`nextLesson(lessons, '${first}').id`, context), second);
  }
  for (const l of lessons) {
    assert.ok(l.goal && l.material.length && l.example && l.quiz.length >= 2);
    assert.ok(l.steps?.length >= 3, l.id + ' needs a worked example');
    assert.ok(l.pitfall, l.id + ' needs a misconception to avoid');
    assert.ok(l.practice?.[0] && l.practice[1].length === 2 && l.practice[2].every(Boolean), l.id + ' needs an interactive practice with feedback for each choice');
    for (const [, choices, answer, explanation] of l.quiz) {
      assert.ok(Number.isInteger(answer) && choices[answer] && explanation);
      assert.equal(new Set(choices).size, choices.length);
    }
  }
});

test('deepened modules have explanations, guided examples, summaries, and five valid quiz questions', () => {
  const html = fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
  const scripts = [...html.matchAll(/<script defer src="([^"?]+)/g)].map(match => match[1]);
  assert.ok(scripts.indexOf('module-depth.js') > scripts.indexOf('complete-roadmap.js'), 'module-depth.js must load after complete-roadmap.js');
  const context = vm.createContext({});
  for (const file of scripts.filter(file => !['site.js','design.js'].includes(file))) {
    vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,file),'utf8'), context);
  }
  const lessons = vm.runInContext('lessons', context);
  const deep = lessons.filter(lesson => lesson.depthAdded);
  assert.ok(deep.length >= 19, 'at least the Matematika Wajib modules are deepened');
  for (const subject of ['Matematika Wajib']) {
    assert.ok(lessons.filter(lesson => lesson.subject === subject).every(lesson => lesson.depthAdded), subject + ' modules are all deepened');
  }
  for (const lesson of deep) {
    assert.ok(lesson.material.length >= 3, lesson.id + ' has at least three explanation paragraphs');
    assert.ok(Array.isArray(lesson.examples) && lesson.examples.length >= 2, lesson.id + ' has guided examples');
    for (const [question, steps] of lesson.examples) assert.ok(question && Array.isArray(steps) && steps.length >= 2 && steps.every(Boolean), lesson.id + ' guided example is complete');
    assert.ok(Array.isArray(lesson.summary) && lesson.summary.length >= 3, lesson.id + ' has a summary');
    assert.ok(lesson.quiz.length >= 5, lesson.id + ' has at least five quiz questions');
    for (const [question, choices, answer, explanation] of lesson.quiz) {
      assert.ok(question && explanation, lesson.id + ' quiz has question and explanation');
      assert.equal(new Set(choices).size, choices.length, lesson.id + ' quiz choices are unique: ' + question);
      assert.ok(Number.isInteger(answer) && answer >= 0 && answer < choices.length, lesson.id + ' quiz answer index is valid: ' + question);
    }
  }
});
