/**
 * KNR Before & After — knr-before-after.js
 * - Draggable before/after image comparison (mouse + touch)
 * - Prev/next navigation between testimonial slides
 * - Re-inits on Shopify theme editor section reload
 */

class KnrBeforeAfter {
  constructor(section) {
    this.section = section;
    this.slides = Array.from(section.querySelectorAll('.knr-before-after__slide'));
    this.prevBtn = section.querySelector('.knr-before-after__prev');
    this.nextBtn = section.querySelector('.knr-before-after__next');
    this.current = 0;
    this.isDragging = false;
    this.activeViewer = null;

    this.initAllViewers();
    this.initNavigation();
    this.bindDragEvents();
  }

  /* ---- Comparison viewer ---- */

  initAllViewers() {
    this.section.querySelectorAll('[data-before-after]').forEach(viewer => {
      this.setPosition(viewer, 50);
    });
  }

  setPosition(viewer, pct) {
    pct = Math.max(0, Math.min(100, pct));
    var before = viewer.querySelector('.knr-before-after__before-img, .knr-before-after__img-placeholder--before');
    var divider = viewer.querySelector('.knr-before-after__divider');
    if (before) before.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
    if (divider) divider.style.left = pct + '%';
  }

  getPct(viewer, clientX) {
    var rect = viewer.getBoundingClientRect();
    return (clientX - rect.left) / rect.width * 100;
  }

  bindDragEvents() {
    var self = this;

    this.section.addEventListener('mousedown', function (e) {
      var viewer = e.target.closest('[data-before-after]');
      if (!viewer) return;
      self.isDragging = true;
      self.activeViewer = viewer;
      self.setPosition(viewer, self.getPct(viewer, e.clientX));
      e.preventDefault();
    });

    document.addEventListener('mousemove', function (e) {
      if (!self.isDragging || !self.activeViewer) return;
      self.setPosition(self.activeViewer, self.getPct(self.activeViewer, e.clientX));
    });

    document.addEventListener('mouseup', function () {
      self.isDragging = false;
      self.activeViewer = null;
    });

    this.section.addEventListener('touchstart', function (e) {
      var viewer = e.target.closest('[data-before-after]');
      if (!viewer) return;
      self.isDragging = true;
      self.activeViewer = viewer;
      self.setPosition(viewer, self.getPct(viewer, e.touches[0].clientX));
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
      if (!self.isDragging || !self.activeViewer) return;
      self.setPosition(self.activeViewer, self.getPct(self.activeViewer, e.touches[0].clientX));
    }, { passive: true });

    document.addEventListener('touchend', function () {
      self.isDragging = false;
      self.activeViewer = null;
    });
  }

  /* ---- Slide navigation ---- */

  initNavigation() {
    var self = this;
    if (this.prevBtn) this.prevBtn.addEventListener('click', function () { self.goTo(self.current - 1); });
    if (this.nextBtn) this.nextBtn.addEventListener('click', function () { self.goTo(self.current + 1); });
    this.updateNav();
  }

  goTo(index) {
    if (index < 0 || index >= this.slides.length) return;
    this.slides[this.current].classList.remove('knr-before-after__slide--active');
    this.current = index;
    this.slides[this.current].classList.add('knr-before-after__slide--active');

    /* Reset the newly visible comparison to 50% */
    var viewer = this.slides[this.current].querySelector('[data-before-after]');
    if (viewer) this.setPosition(viewer, 50);

    this.updateNav();
  }

  updateNav() {
    if (this.prevBtn) this.prevBtn.disabled = this.current === 0;
    if (this.nextBtn) this.nextBtn.disabled = this.current === this.slides.length - 1;
  }
}

/* ---- Boot ---- */

function initKnrBeforeAfter(root) {
  var sectionEl = root.classList && root.classList.contains('knr-before-after')
    ? root
    : root.querySelector('.knr-before-after');
  if (sectionEl) new KnrBeforeAfter(sectionEl);
}

document.querySelectorAll('.knr-before-after').forEach(function (el) {
  new KnrBeforeAfter(el);
});

document.addEventListener('shopify:section:load', function (e) {
  initKnrBeforeAfter(e.target);
});
