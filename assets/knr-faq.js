/**
 * KNR FAQ — knr-faq.js
 * Toggles knr-faq__item--open class and aria-expanded on trigger click.
 * CSS handles the grid-template-rows animation.
 */

function initKnrFaq(section) {
  section.querySelectorAll('.knr-faq__trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.knr-faq__item');
      var isOpen = item.classList.contains('knr-faq__item--open');

      if (isOpen) {
        item.classList.remove('knr-faq__item--open');
        btn.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('knr-faq__item--open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

document.querySelectorAll('.knr-faq').forEach(initKnrFaq);

document.addEventListener('shopify:section:load', function (e) {
  var section = e.target.querySelector('.knr-faq');
  if (section) initKnrFaq(section);
});
