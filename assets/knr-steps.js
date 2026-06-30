/**
 * KNR Steps slider — dot pagination
 * Syncs active dot to the snapped slide on scroll.
 * Clicking a dot scrolls to the corresponding step.
 * Only active on mobile (dots hidden via CSS on 750px+).
 */

function initKnrSteps(section) {
  var grid = section.querySelector('.knr-steps__grid');
  var dots = Array.from(section.querySelectorAll('.knr-steps__dot'));
  var firstItem = grid && grid.querySelector('.knr-steps__item');

  if (!grid || !dots.length || !firstItem) return;

  function getStepWidth() {
    var gap = parseInt(getComputedStyle(grid).columnGap) || 16;
    return firstItem.offsetWidth + gap;
  }

  function syncDots() {
    var index = Math.round(grid.scrollLeft / getStepWidth());
    dots.forEach(function (dot, i) {
      dot.classList.toggle('knr-steps__dot--active', i === index);
    });
  }

  grid.addEventListener('scroll', syncDots, { passive: true });

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      grid.scrollTo({ left: i * getStepWidth(), behavior: 'smooth' });
    });
  });
}

document.querySelectorAll('.knr-steps').forEach(initKnrSteps);

document.addEventListener('shopify:section:load', function (e) {
  var section = e.target.querySelector('.knr-steps');
  if (section) initKnrSteps(section);
});
