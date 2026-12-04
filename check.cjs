const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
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
  assert.equal(vm.runInContext("nextLesson([{id:'m',audio:[]},{id:'f'},{id:'p',audio:[]}], 'm').id", context), 'p');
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
  for (const [first, second] of [['mandarin','mandarin-sapaan'],['inggris','inggris-keluarga'],['prancis','prancis-angka'],['matematika','matematika-barisan'],['fisika','fisika-energi'],['kimia','kimia-perubahan']]) {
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
