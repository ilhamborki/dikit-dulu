'use strict';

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

function nextLesson(catalog, id) {
  const current = catalog.find(lesson => lesson.id === id);
  if (!current) return undefined;
  const track = catalog.filter(lesson => Boolean(lesson.audio) === Boolean(current.audio) && lesson.level === current.level);
  const following = track.slice(track.indexOf(current) + 1);
  return following.find(lesson => lesson.subject === current.subject) ??
    following.find(lesson => lesson.subject !== current.subject);
}
