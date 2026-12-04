'use strict';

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
