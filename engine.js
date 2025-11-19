// engine.js
let searchEngine = localStorage.getItem('searchEngine') || 'https://search.brave.com/search?q=';

function getEngine() {
  return searchEngine;
}
