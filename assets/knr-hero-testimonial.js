/**
 * KNR Hero Testimonial — knr-hero-testimonial.js
 * Custom element: variant selection syncs hidden form input + displayed price.
 */

class KnrHeroProductCard extends HTMLElement {
  connectedCallback() {
    this.variantBtns = Array.from(this.querySelectorAll('.knr-hero-testimonial__variant-btn'));
    this.variantInput = this.querySelector('.knr-hero-testimonial__variant-input');
    this.priceEl = this.querySelector('.knr-hero-testimonial__product-price');

    this.variantBtns.forEach(btn => {
      btn.addEventListener('click', () => this.selectVariant(btn));
    });
  }

  selectVariant(btn) {
    if (btn.disabled) return;

    this.variantBtns.forEach(b => {
      b.classList.remove('knr-hero-testimonial__variant-btn--active');
    });
    btn.classList.add('knr-hero-testimonial__variant-btn--active');

    if (this.variantInput) {
      this.variantInput.value = btn.dataset.variantId;
    }

    if (this.priceEl && btn.dataset.price) {
      this.priceEl.textContent = btn.dataset.price;
    }
  }
}

if (!customElements.get('knr-hero-product-card')) {
  customElements.define('knr-hero-product-card', KnrHeroProductCard);
}
