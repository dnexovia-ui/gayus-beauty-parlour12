/**
 * GAYATHRI – ELEGANCE BRIDAL & MAKEUP STUDIO
 * Customer Gallery — Interactive Stacked 3D Flip Photo Cards & Janani's Review
 *
 * Uses only the 3 authentic customer photographs provided by the studio owner.
 * No Expand button, no lightbox viewer, no AI/stock photos.
 */

const GALLERY_CUSTOMER_NAME = "Janani";

const FLIP_CARDS = [
  {
    id: "card-left",
    slotClass: "flip-slot-left",
    front: {
      src: "assets/images/gallery/janani-makeup-session.jpg",
      alt: "Makeup artist Gayathri applying eyeliner during Janani's makeover session",
      label: "Getting Ready",
    },
    back: {
      src: "assets/images/gallery/janani-full-bridal-look.jpg",
      alt: "Janani's full traditional saree and jewelry look at Gayathri Elegance Bridal & Makeup Studio",
      label: "Complete Look",
    },
  },
  {
    id: "card-main",
    slotClass: "flip-slot-main",
    front: {
      src: "assets/images/gallery/bridal-look-portrait.jpg",
      alt: "Janani's bridal makeup, mehandi, garland, and saree portrait at Gayathri Elegance Bridal & Makeup Studio",
      label: "Bridal Portrait",
    },
    back: {
      src: "assets/images/gallery/janani-makeup-session.jpg",
      alt: "Makeup artist Gayathri applying eyeliner during Janani's makeover session",
      label: "Getting Ready",
    },
  },
  {
    id: "card-right",
    slotClass: "flip-slot-right",
    front: {
      src: "assets/images/gallery/janani-full-bridal-look.jpg",
      alt: "Janani's full traditional saree and jewelry look at Gayathri Elegance Bridal & Makeup Studio",
      label: "Complete Look",
    },
    back: {
      src: "assets/images/gallery/bridal-look-portrait.jpg",
      alt: "Janani's bridal makeup, mehandi, garland, and saree portrait at Gayathri Elegance Bridal & Makeup Studio",
      label: "Bridal Portrait",
    },
  },
];

const CUSTOMER_REVIEW = {
  customerName: "Janani",
  rating: 5,
  quote:
    "I really loved the makeup and the overall service! The pricing was affordable, and I personally loved the final look. The service was wonderful, and I had a very good experience. Highly recommended!",
};

document.addEventListener("DOMContentLoaded", () => {
  renderFlipGallery();
});

function renderFlipGallery() {
  const container = document.getElementById("galleryContainer");
  if (!container) return;

  const cardsHtml = FLIP_CARDS.map(
    (card) => `
      <div class="flip-slot ${card.slotClass}">
        <div
          class="flip-card"
          role="button"
          tabindex="0"
          aria-pressed="false"
          aria-label="Flip photo card: ${escapeGalleryAttr(card.front.label)} and ${escapeGalleryAttr(card.back.label)}"
        >
          <div class="flip-card-inner">
            <div class="flip-face flip-front">
              <div class="flip-photo-wrap">
                <img
                  src="${escapeGalleryAttr(card.front.src)}"
                  alt="${escapeGalleryAttr(card.front.alt)}"
                  class="flip-photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span class="flip-caption">${escapeGalleryHtml(card.front.label)}</span>
            </div>

            <div class="flip-face flip-back">
              <div class="flip-photo-wrap">
                <img
                  src="${escapeGalleryAttr(card.back.src)}"
                  alt="${escapeGalleryAttr(card.back.alt)}"
                  class="flip-photo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span class="flip-caption">${escapeGalleryHtml(card.back.label)}</span>
            </div>
          </div>
        </div>
      </div>
    `
  ).join("");

  const starsHtml = Array.from({ length: CUSTOMER_REVIEW.rating })
    .map(
      () => `
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" class="review-star">
          <path
            d="M12 2.4L14.95 8.38L21.55 9.34L16.77 14L17.9 20.58L12 17.47L6.1 20.58L7.23 14L2.45 9.34L9.05 8.38L12 2.4Z"
            fill="#A66D60"
            stroke="#A66D60"
            stroke-width="0.6"
            stroke-linejoin="round"
          />
        </svg>
      `
    )
    .join("");

  container.innerHTML = `
    <div class="gallery-portfolio-pack mx-auto">
      <div class="gallery-pack-header text-center mb-3">
        <span class="gallery-pack-badge">Featured Client</span>
        <h3 class="gallery-client-name">${escapeGalleryHtml(GALLERY_CUSTOMER_NAME)}</h3>
      </div>

      <div class="flip-stack-stage" aria-label="Interactive bridal photo cards">
        ${cardsHtml}
      </div>

      <p class="flip-hint text-center mb-0">
        Hover on desktop or tap any card on mobile to flip
      </p>

      <article class="gallery-review-card mx-auto mt-4" aria-label="Customer review from ${escapeGalleryAttr(CUSTOMER_REVIEW.customerName)}">
        <div class="gallery-review-inner text-center">
          <span class="review-quote-mark" aria-hidden="true">&ldquo;</span>
          <div class="review-stars d-flex justify-content-center gap-1 mb-3" role="img" aria-label="5 out of 5 stars">
            ${starsHtml}
          </div>
          <blockquote class="review-quote mb-3">
            &ldquo;${escapeGalleryHtml(CUSTOMER_REVIEW.quote)}&rdquo;
          </blockquote>
          <div class="review-rule" aria-hidden="true">
            <span class="rule-diamond"></span>
          </div>
          <p class="review-author mb-0">${escapeGalleryHtml(CUSTOMER_REVIEW.customerName)}</p>
          <span class="review-author-sub">Verified Client Experience</span>
        </div>
      </article>
    </div>
  `;

  // Tap/click or keyboard Enter/Space toggles flip (works smoothly on mobile & desktop)
  container.querySelectorAll(".flip-card").forEach((cardEl) => {
    const toggleFlip = () => {
      const nextState = cardEl.classList.toggle("is-flipped");
      cardEl.setAttribute("aria-pressed", String(nextState));
    };

    cardEl.addEventListener("click", toggleFlip);
    cardEl.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFlip();
      }
    });
  });
}

function escapeGalleryHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeGalleryAttr(value) {
  return escapeGalleryHtml(value).replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
