'use strict';

const dinner = document.getElementById('doctoral-dinner');
const archiveAfter = Date.parse(dinner.dataset.archiveAfter);
const maxTimerDelay = 2_147_483_647;
let archiveTimer;

function updateDinnerArchive() {
  window.clearTimeout(archiveTimer);
  const remaining = archiveAfter - Date.now();

  if (remaining > 0) {
    archiveTimer = window.setTimeout(updateDinnerArchive, Math.min(remaining, maxTimerDelay));
    return;
  }

  document.getElementById('activity-archive').prepend(dinner);
  document.getElementById('upcoming-events').hidden = true;
  dinner.querySelector('.event-status').hidden = false;
  document.removeEventListener('visibilitychange', updateDinnerArchive);
  window.removeEventListener('focus', updateDinnerArchive);
}

if (Number.isFinite(archiveAfter)) {
  document.addEventListener('visibilitychange', updateDinnerArchive);
  window.addEventListener('focus', updateDinnerArchive);
  updateDinnerArchive();
}
