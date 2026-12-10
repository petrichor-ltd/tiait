'use strict';

const dinner = document.getElementById('doctoral-dinner');

if (Date.now() >= Date.parse(dinner.dataset.archiveAfter)) {
  document.getElementById('activity-archive').prepend(dinner);
  document.getElementById('upcoming-events').hidden = true;
}
