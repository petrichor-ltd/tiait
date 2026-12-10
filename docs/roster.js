'use strict';

const rosterSummary = document.getElementById('roster-summary');
const rosterLink = document.querySelector('a[href="#roster-summary"]');

rosterLink.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  rosterSummary.parentElement.open = true;
});

if (location.hash === '#roster-summary') {
  rosterSummary.parentElement.open = true;
}
