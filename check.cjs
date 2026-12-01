const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('nine starter lessons have unique links and a valid quiz', () => {
  const path = require('node:path').join(__dirname, 'lessons.js');
  assert.ok(fs.existsSync(path), 'lesson catalog is missing');
  const context = vm.createContext({});
  vm.runInContext(fs.readFileSync(path, 'utf8'), context);
  const lessons = vm.runInContext('lessons', context);
  assert.equal(lessons.length, 9);
  assert.equal(new Set(lessons.map(l => l.id)).size, 9);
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
