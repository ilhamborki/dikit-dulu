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

function recordProgress(progress, id, finished = false) {
  const status = {...progress.status};
  status[id] = finished || status[id] === 'done' ? 'done' : 'started';
  return {last: id, status};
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
