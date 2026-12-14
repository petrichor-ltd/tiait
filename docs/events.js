'use strict';

const dinner = document.getElementById('doctoral-dinner');
const archiveAfter = Date.parse(dinner.dataset.archiveAfter);

function archiveDinner() {
  if (Date.now() >= archiveAfter) {
    document.getElementById('activity-archive').prepend(dinner);
    document.getElementById('upcoming-events').hidden = true;
    document.removeEventListener('visibilitychange', archiveDinner);
    window.removeEventListener('focus', archiveDinner);
  }
}

document.addEventListener('visibilitychange', archiveDinner);
window.addEventListener('focus', archiveDinner);
archiveDinner();
