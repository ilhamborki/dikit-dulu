'use strict';

function shelfEdges(left, width, total) {
  return {previous:left > 1, next:left + width < total - 1};
}

const catalogSubjects = {
  bahasa: [['mandarin','Mandarin','你好'],['inggris','Inggris','Hello'],['prancis','Prancis','Bonjour']],
  sma: [['informatika','Informatika','{ }'],['ekonomi','Ekonomi','Rp'],['matematika','Matematika Wajib','x²'],['matematika-lanjut','Matematika Tingkat Lanjut','∫'],['biologi','Biologi','DNA'],['fisika','Fisika','F = ma'],['kimia','Kimia','H₂O']]
};

function resolveCatalog(route) {
  const [group, slug, extra] = route.split('/');
  if (!Object.hasOwn(catalogSubjects, group) || extra !== undefined) return undefined;
  if (!slug) return {group};
  const item = catalogSubjects[group].find(([id]) => id === slug);
  return item ? {group, subject:item[1], mark:item[2]} : undefined;
}

function filterModules(catalog, subjects, levels, query) {
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('id');
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return catalog.filter(lesson => subjects.includes(lesson.subject) &&
    (!levels.length || levels.includes(lesson.level)) &&
    terms.every(term => normalize([lesson.title, lesson.goal, lesson.subject].join(' ')).includes(term)));
}

// Endpoints and length are expressed in millimetres.
function measureTape(start, end) {
  const left = Math.min(start, end);
  return {start: left, end, length: end - left};
}

// Display order only: each option keeps its original index as its value.
function choiceOrder(count, random = Math.random) {
  const order = Array.from({length:count}, (_,index) => index);
  for (let index = count - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [order[index], order[swap]] = [order[swap], order[index]];
  }
  return order;
}

function gradeQuiz(quiz, answers) {
  const wrong = quiz.flatMap((item,index) => answers[index] === String(item[2]) ? [] : [index]);
  return {answers,wrong,score:quiz.length - wrong.length};
}

function recordProgress(progress, id, finished = false, attempt) {
  const status = {...progress.status};
  status[id] = finished || status[id] === 'done' ? 'done' : 'started';
  const attempts = {...progress.attempts};
  if (attempt) attempts[id] = attempt;
  return {last:id,status,attempts};
}

function trackProgress(track, progress) {
  const available = track.filter(lesson => !lesson.pending);
  const completed = available.filter(lesson => progress.status?.[lesson.id] === 'done').length;
  return {completed,total:available.length,next:available.find(lesson => progress.status?.[lesson.id] !== 'done')};
}

function learningTrack(catalog, subject, level) {
  return catalog.filter(lesson => lesson.subject === subject && lesson.level === level)
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
}

function timelineSteps(catalog, matches, subject, level) {
  const visible = new Set(matches);
  return learningTrack(catalog, subject, level)
    .map((lesson, index) => ({lesson, position:index + 1}))
    .filter(step => visible.has(step.lesson));
}

function nextLesson(catalog, id) {
  const current = catalog.find(lesson => lesson.id === id);
  if (!current) return undefined;
  const track = learningTrack(catalog, current.subject, current.level);
  return track[track.indexOf(current) + 1];
}
