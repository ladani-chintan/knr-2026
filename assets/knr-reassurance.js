/**
 * KNR Reassurance slider — dot pagination
 * Syncs active dot to the visible slide on scroll.
 * Clicking a dot scrolls to the corresponding slide.
 * Only active on mobile (dots are hidden via CSS on 750px+).
 */

function initKnrReassurance(section) {
  var grid = section.querySelector('.knr-reassurance__grid');
  var dots = Array.from(section.querySelectorAll('.knr-reassurance__dot'));

  if (!grid || !dots.length) return;

  function syncDots() {
    var index = Math.round(grid.scrollLeft / grid.offsetWidth);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('knr-reassurance__dot--active', i === index);
    });
  }

  grid.addEventListener('scroll', syncDots, { passive: true });

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      grid.scrollTo({ left: i * grid.offsetWidth, behavior: 'smooth' });
    });
  });
}

// Init on page load
document.querySelectorAll('.knr-reassurance').forEach(initKnrReassurance);

// Re-init when Shopify theme editor reloads a section
document.addEventListener('shopify:section:load', function (e) {
  var section = e.target.querySelector('.knr-reassurance');
  if (section) initKnrReassurance(section);
});
