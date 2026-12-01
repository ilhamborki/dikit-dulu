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
