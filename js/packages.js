/**
 * GAYATHRI – ELEGANCE BRIDAL & MAKEUP STUDIO
 * Updated Bridal Makeup Packages (4 Packages) + Combined High-Resolution PNG Poster
 */

const STUDIO_INFO = {
  brandName: "GAYATHRI",
  subtitle: "ELEGANCE BRIDAL & MAKEUP STUDIO",
  contactDisplay: "8072291357",
  instagramHandle: "@_.gayathri_makeup_artist._",
  whatsappNumber: "918072291357",
  floralAsset: "assets/images/floral-corner.jpg",
  logoAsset: "assets/images/gayathri-logo.webp",
};

const PACKAGES_DATA = [
  {
    id: "package-1",
    badge: "Package 1",
    name: "PACKAGE 1",
    price: "₹3,000",
    selectValue: "Package 1 – ₹3,000",
    services: [
      "Makeup",
      "Hairstyle",
      "Saree Draping",
    ],
  },
  {
    id: "package-2",
    badge: "Package 2",
    name: "PACKAGE 2",
    price: "₹6,000",
    selectValue: "Package 2 – ₹6,000",
    services: [
      "Makeup",
      "Hairstyle",
      "Saree Draping",
      "Lenses",
      "Lashes",
    ],
  },
  {
    id: "package-3",
    badge: "Package 3",
    name: "PACKAGE 3",
    price: "₹10,000",
    selectValue: "Package 3 – ₹10,000",
    services: [
      "HD Makeup",
      "Hairstyle",
      "Saree Draping",
      "Lenses",
      "Lashes",
      "Groom Makeup and Hair Set",
    ],
  },
  {
    id: "package-4",
    badge: "Package 4",
    name: "PACKAGE 4",
    price: "₹15,000",
    selectValue: "Package 4 – ₹15,000",
    services: [
      "Glass Skin Makeup",
      "Hairstyle",
      "2 Saree Drapings",
      "Lenses",
      "Lashes",
      "Jewellery",
      "Groom Makeup and Hair Set",
    ],
  },
];

let cachedFloralImage = null;
let cachedLogoImage = null;

document.addEventListener("DOMContentLoaded", () => {
  renderPackageCards();
  initDownloadAllButton();
  preloadFloralImage();
  preloadLogoImage();
});

function buildWhatsAppUrl(pkg) {
  const message =
    `Hello Gayathri Elegance Bridal & Makeup Studio, I would like to enquire about ` +
    `${pkg.name} (${pkg.price}). Please share availability and booking details.`;
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Renders the 4 bridal makeup packages in a balanced 2x2 desktop / 1-column mobile grid.
 */
function renderPackageCards() {
  const grid = document.getElementById("packagesGrid");
  if (!grid) return;

  grid.innerHTML = PACKAGES_DATA.map((pkg, idx) => {
    const delayClass = `scroll-reveal-delay-${(idx % 2) + 1}`;
    const servicesHtml = pkg.services
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const whatsappUrl = buildWhatsAppUrl(pkg);

    return `
      <div class="col-12 col-md-6 scroll-reveal ${delayClass}">
        <article class="package-card bridal-package-card" data-package-id="${pkg.id}">
          <div class="package-card-inner">
            <span class="package-badge">${escapeHtml(pkg.badge)}</span>
            <h3 class="package-title mb-2">${escapeHtml(pkg.name)}</h3>

            <div class="package-price-box">
              <span class="package-price-label">Package Price</span>
              <span class="package-price-value bridal-price-display">${escapeHtml(pkg.price)}</span>
            </div>

            <div class="package-services-area">
              <h4 class="package-services-heading">Included Services</h4>
              <ul class="package-services-list list-unstyled mb-0">
                ${servicesHtml}
              </ul>
            </div>

            <div class="package-actions">
              <button
                type="button"
                class="btn package-btn package-btn-download"
                data-action="book"
                data-package-id="${pkg.id}"
              >
                Book Now
              </button>
              <a
                href="${whatsappUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn package-btn package-btn-whatsapp"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join("");

  // Smooth scroll-reveal observation
  const newReveals = grid.querySelectorAll(".scroll-reveal");
  if (
    typeof IntersectionObserver !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    newReveals.forEach((el) => observer.observe(el));
  } else {
    newReveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Book Now scrolls smoothly to #contact and pre-selects the exact package
  grid.addEventListener("click", (event) => {
    const btn = event.target.closest('[data-action="book"]');
    if (!btn) return;
    const pkg = PACKAGES_DATA.find((p) => p.id === btn.getAttribute("data-package-id"));
    if (!pkg) return;

    const selectEl = document.getElementById("requiredService");
    if (selectEl) {
      selectEl.value = pkg.selectValue;
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        const nameInput = document.getElementById("customerName");
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    }
    showPackageToast(`${pkg.name} (${pkg.price}) selected in the appointment form.`);
  });
}

function initDownloadAllButton() {
  const btn = document.getElementById("downloadAllPackagesBtn");
  if (!btn) return;

  btn.addEventListener("click", () => handleDownloadAllPackagesPoster(btn));
}

function preloadFloralImage() {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => { cachedFloralImage = img; };
  img.onerror = () => { cachedFloralImage = null; };
  img.src = STUDIO_INFO.floralAsset;
}

function preloadLogoImage() {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => { cachedLogoImage = img; };
  img.onerror = () => { cachedLogoImage = null; };
  img.src = STUDIO_INFO.logoAsset;
}

/**
 * Generates and downloads a single high-resolution PNG poster (1200x1600)
 * containing ALL FOUR bridal makeup packages, prices, services, official logo,
 * home-service badge, and contact info — suitable for WhatsApp & Instagram.
 */
async function handleDownloadAllPackagesPoster(triggerBtn) {
  const originalHtml = triggerBtn.innerHTML;
  triggerBtn.disabled = true;
  triggerBtn.textContent = "Preparing Poster...";

  try {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }

    const canvas = buildAllPackagesPosterCanvas();
    const filename = "gayathri-bridal-packages.png";

    await new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error("Canvas returned empty blob."));
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        resolve();
      }, "image/png", 1.0);
    });

    showPackageToast("All packages poster downloaded as PNG.");
  } catch (err) {
    console.error("All-packages poster export failed:", err);
    showPackageToast("Could not export the poster image. Please try again.");
  } finally {
    triggerBtn.disabled = false;
    triggerBtn.innerHTML = originalHtml;
  }
}

function buildAllPackagesPosterCanvas() {
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // 1. Cream Ivory background (#F7F4EC)
  ctx.fillStyle = "#F7F4EC";
  ctx.fillRect(0, 0, W, H);

  // Subtle blush & sage washes
  const blushGrad = ctx.createRadialGradient(200, 220, 40, 200, 220, 560);
  blushGrad.addColorStop(0, "rgba(232, 184, 180, 0.24)");
  blushGrad.addColorStop(1, "rgba(247, 244, 236, 0)");
  ctx.fillStyle = blushGrad;
  ctx.fillRect(0, 0, W, H);

  const sageGrad = ctx.createRadialGradient(W - 200, H - 220, 40, W - 200, H - 220, 560);
  sageGrad.addColorStop(0, "rgba(137, 148, 127, 0.18)");
  sageGrad.addColorStop(1, "rgba(247, 244, 236, 0)");
  ctx.fillStyle = sageGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. Watercolor Corner Florals (graceful fallback if tainted on file://)
  let floralsDrawn = false;
  if (cachedFloralImage && cachedFloralImage.complete && cachedFloralImage.naturalWidth > 0) {
    try {
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.9;

      ctx.save();
      ctx.translate(210, 210);
      ctx.rotate(Math.PI);
      ctx.drawImage(cachedFloralImage, -250, -250, 500, 500);
      ctx.restore();

      ctx.drawImage(cachedFloralImage, W - 500, H - 500, 510, 510);
      ctx.restore();
      ctx.getImageData(0, 0, 1, 1);
      floralsDrawn = true;
    } catch (_) {
      ctx.fillStyle = "#F7F4EC";
      ctx.fillRect(0, 0, W, H);
    }
  }
  if (!floralsDrawn) {
    drawVectorCornerFlorals(ctx, W, H);
  }

  // 3. Double Rose-Gold Border Frame
  ctx.strokeStyle = "rgba(166, 109, 96, 0.62)";
  ctx.lineWidth = 2.4;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.strokeStyle = "rgba(166, 109, 96, 0.30)";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(58, 58, W - 116, H - 116);

  // 4. Official Uploaded Logo Header
  const cx = W / 2;
  let logoDrawn = false;
  if (cachedLogoImage && cachedLogoImage.complete && cachedLogoImage.naturalWidth > 0) {
    try {
      const targetW = 460;
      const targetH = Math.round(targetW * (cachedLogoImage.naturalHeight / cachedLogoImage.naturalWidth));
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.drawImage(cachedLogoImage, cx - targetW / 2, 84, targetW, targetH);
      ctx.restore();
      ctx.getImageData(0, 0, 1, 1);
      logoDrawn = true;
    } catch (_) {
      logoDrawn = false;
    }
  }
  if (!logoDrawn) {
    ctx.textAlign = "center";
    ctx.fillStyle = "#A66D60";
    ctx.font = '500 72px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(STUDIO_INFO.brandName, cx, 185);
    ctx.fillStyle = "#89947F";
    ctx.font = '500 20px "Montserrat", Arial, sans-serif';
    ctx.fillText(STUDIO_INFO.subtitle, cx, 232);
  }

  // Title Divider
  ctx.textAlign = "center";
  ctx.fillStyle = "#89947F";
  ctx.font = '600 22px "Montserrat", Arial, sans-serif';
  drawTrackedText(ctx, "BRIDAL MAKEUP PACKAGES", cx, 396, 7);
  drawDiamondRule(ctx, cx, 426, 300);

  // 5. 2x2 Grid of ALL 4 Bridal Packages
  const padX = 86;
  const gapX = 36;
  const gapY = 34;
  const cardW = (W - padX * 2 - gapX) / 2;
  const cardH = 445;
  const startY = 468;

  PACKAGES_DATA.forEach((pkg, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = padX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    // Card background & double border
    ctx.fillStyle = "rgba(250, 248, 243, 0.96)";
    ctx.fillRect(x, y, cardW, cardH);
    ctx.strokeStyle = "rgba(166, 109, 96, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x, y, cardW, cardH);
    ctx.strokeStyle = "rgba(232, 184, 180, 0.8)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 8, y + 8, cardW - 16, cardH - 16);

    // Header band inside card
    ctx.fillStyle = "rgba(232, 184, 180, 0.25)";
    ctx.fillRect(x + 8, y + 8, cardW - 16, 114);

    // Package title & price
    const cardCx = x + cardW / 2;
    ctx.textAlign = "center";
    ctx.fillStyle = "#89947F";
    ctx.font = '600 18px "Montserrat", Arial, sans-serif';
    drawTrackedText(ctx, pkg.name, cardCx, y + 48, 4);

    ctx.fillStyle = "#A66D60";
    ctx.font = '600 50px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(pkg.price, cardCx, y + 102);

    // Included services list
    ctx.textAlign = "left";
    let itemY = y + 162;
    const lineStep = pkg.services.length >= 7 ? 38 : 42;
    ctx.font = '400 22px "Montserrat", Arial, sans-serif';

    pkg.services.forEach((service) => {
      // Blush/rose-gold bullet
      ctx.beginPath();
      ctx.arc(x + 42, itemY - 7, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#E8B8B4";
      ctx.fill();
      ctx.strokeStyle = "#A66D60";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#563A35";
      ctx.fillText(service, x + 60, itemY);
      itemY += lineStep;
    });
  });

  // 6. Home Service Available Banner
  const hsY = startY + cardH * 2 + gapY + 26;
  ctx.fillStyle = "rgba(137, 148, 127, 0.16)";
  ctx.fillRect(padX, hsY, W - padX * 2, 58);
  ctx.strokeStyle = "#89947F";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(padX, hsY, W - padX * 2, 58);

  ctx.textAlign = "center";
  ctx.fillStyle = "#563A35";
  ctx.font = '600 20px "Montserrat", Arial, sans-serif';
  drawTrackedText(ctx, "HOME SERVICE AVAILABLE", cx, hsY + 36, 5);

  // 7. Footer Contact Info
  drawDiamondRule(ctx, cx, 1492, 240);
  ctx.fillStyle = "#A66D60";
  ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`WhatsApp / Call: +91 ${STUDIO_INFO.contactDisplay}`, cx, 1528);

  ctx.fillStyle = "#89947F";
  ctx.font = '500 17px "Montserrat", Arial, sans-serif';
  ctx.fillText(`Instagram: ${STUDIO_INFO.instagramHandle}`, cx, 1554);

  return canvas;
}

function drawVectorCornerFlorals(ctx, W, H) {
  const drawBloom = (x, y, r) => {
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(r * 0.55, 0, r * 0.55, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#E8B8B4";
      ctx.globalAlpha = 0.5;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fillStyle = "#A66D60";
    ctx.globalAlpha = 0.7;
    ctx.fill();
    ctx.restore();
  };
  drawBloom(100, 100, 42);
  drawBloom(W - 100, H - 100, 44);
}

function drawDiamondRule(ctx, cx, y, width) {
  ctx.strokeStyle = "rgba(166, 109, 96, 0.45)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - width / 2, y);
  ctx.lineTo(cx - 14, y);
  ctx.moveTo(cx + 14, y);
  ctx.lineTo(cx + width / 2, y);
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = "#E8B8B4";
  ctx.fillRect(-5.5, -5.5, 11, 11);
  ctx.strokeStyle = "#A66D60";
  ctx.lineWidth = 1.1;
  ctx.strokeRect(-5.5, -5.5, 11, 11);
  ctx.restore();
}

function drawTrackedText(ctx, text, cx, y, spacing) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0) + spacing * (chars.length - 1);
  let x = cx - totalWidth / 2;

  ctx.textAlign = "left";
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, x, y);
    x += widths[idx] + spacing;
  });
  ctx.textAlign = "center";
}

function showPackageToast(message) {
  const toastEl = document.getElementById("sectionToast");
  const toastTextEl = document.getElementById("sectionToastText");
  if (toastEl && toastTextEl && typeof bootstrap !== "undefined") {
    toastTextEl.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl).show();
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
