/**
 * KNR Latest Articles — knr-latest-articles.js
 * Syncs dash-style dot pagination with the mobile peek slider scroll position.
 * Desktop uses CSS grid — no JS needed.
 */

function initKnrLatestArticles(section) {
  var grid = section.querySelector('.knr-latest-articles__grid');
  var dots = Array.from(section.querySelectorAll('.knr-latest-articles__dot'));

  if (!grid || dots.length === 0) return;

  function getCardWidth() {
    var firstItem = grid.querySelector('.knr-latest-articles__item');
    if (!firstItem) return 0;
    var gap = parseInt(getComputedStyle(grid).columnGap) || 16;
    return firstItem.offsetWidth + gap;
  }

  function syncDots() {
    var cardWidth = getCardWidth();
    if (cardWidth === 0) return;
    var index = Math.round(grid.scrollLeft / cardWidth);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('knr-latest-articles__dot--active', i === index);
    });
  }

  grid.addEventListener('scroll', syncDots, { passive: true });

  /* Dot click: scroll to that card */
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      var cardWidth = getCardWidth();
      grid.scrollTo({ left: cardWidth * i, behavior: 'smooth' });
    });
  });

  syncDots();
}

document.querySelectorAll('.knr-latest-articles').forEach(initKnrLatestArticles);

document.addEventListener('shopify:section:load', function (e) {
  var section = e.target.querySelector('.knr-latest-articles');
  if (section) initKnrLatestArticles(section);
});
