/**
 * GAYATHRI – ELEGANCE BRIDAL & MAKEUP STUDIO
 * Step 6: Contact Form, WhatsApp Integration & QR Code Download
 */

const CONTACT_INFO = {
  brandName: "GAYATHRI",
  subtitle: "ELEGANCE BRIDAL & MAKEUP STUDIO",
  whatsappNumber: "918072291357",
  phoneDisplay: "8072291357",
  qrAsset: "assets/images/whatsapp-qr-original.jpg",
  logoAsset: "assets/images/gayathri-logo.webp",
  qrUrl: "https://wa.me/918072291357",
};

document.addEventListener("DOMContentLoaded", () => {
  initAppointmentForm();
  initQrDownload();
  setMinAppointmentDate();
});

/**
 * Sets today as the minimum selectable preferred appointment date.
 */
function setMinAppointmentDate() {
  const dateInput = document.getElementById("preferredDate");
  if (!dateInput) return;

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

/**
 * Resolves the appointments backend base URL:
 * - Same-origin `/api` when served behind Nginx/Docker (:8080 or production)
 * - Direct `http://localhost:3000/api` when opened via file:// or Live Server (:5500)
 */
function getApiBaseUrl() {
  if (window.location.protocol === "file:") {
    return "http://localhost:3000";
  }
  const port = window.location.port;
  if (port === "5500" || port === "5501") {
    return "http://localhost:3000";
  }
  return "";
}

/**
 * Validates the appointment enquiry form, saves the booking securely via the
 * backend API (SQLite + Excel export), and opens WhatsApp ONLY after the
 * booking is successfully saved.
 */
function initAppointmentForm() {
  const form = document.getElementById("appointmentForm");
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.getElementById("formStatusMessage");

  const setFormStatus = (text, isError = false) => {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.classList.toggle("is-error", isError);
    statusEl.classList.toggle("is-success", !isError);
    statusEl.style.display = text ? "block" : "none";
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    setFormStatus("");

    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("requiredService").value.trim();
    const date = document.getElementById("preferredDate").value.trim();
    const message = document.getElementById("additionalMessage").value.trim();
    const consentEl = document.getElementById("whatsappConsent");
    const whatsappConsent = consentEl ? consentEl.checked : false;

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving Enquiry...";
    }

    try {
      const apiUrl = `${getApiBaseUrl()}/api/appointments`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          requiredService: service,
          preferredDate: date,
          additionalMessage: message,
          whatsappConsent,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success || !result.booking?.bookingId) {
        throw new Error(
          result.error || "Unable to save your appointment enquiry right now. Please try again."
        );
      }

      const bookingId = result.booking.bookingId;
      const formattedDate = formatDateForMessage(date);
      const lines = [
        "Hello Gayathri Elegance Bridal & Makeup Studio,",
        "I would like to send an appointment enquiry:",
        "",
        `Booking ID: ${bookingId}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        `Preferred Date: ${formattedDate}`,
      ];

      if (message) {
        lines.push(`Message: ${message}`);
      }

      lines.push("", "Please share availability and confirm my booking. Thank you!");

      const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
        lines.join("\n")
      )}`;

      setFormStatus(
        `Enquiry saved (${bookingId}). Opening WhatsApp — your appointment is confirmed only after studio approval.`,
        false
      );
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      showContactToast(
        `Booking ${bookingId} saved. WhatsApp opened with your enquiry.`
      );
    } catch (error) {
      // Do NOT open WhatsApp or show success if saving failed
      const isNetworkError =
        error instanceof TypeError || /failed to fetch|networkerror/i.test(error?.message || "");
      const friendlyMessage = isNetworkError
        ? "Cannot reach the booking server right now. Please make sure the backend server (node backend/server.js or Docker Compose) is running, or message us on WhatsApp at +91 8072291357."
        : error.message || "Could not save your booking. Please try again or call +91 8072291357.";

      setFormStatus(friendlyMessage, true);
      showContactToast("Booking not saved — backend server is unreachable.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  });
}

/**
 * Generates and downloads a high-resolution, branded PNG containing the
 * crisp, scannable white-background WhatsApp QR code.
 */
function initQrDownload() {
  const btn = document.getElementById("downloadQrBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = "Preparing QR...";

    try {
      const qrImg = await loadImage(CONTACT_INFO.qrAsset);
      const canvas = document.createElement("canvas");
      const W = 900;
      const H = 1080;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Ivory background (#F7F4EC)
      ctx.fillStyle = "#F7F4EC";
      ctx.fillRect(0, 0, W, H);

      // Double rose-gold border frame
      ctx.strokeStyle = "rgba(166, 109, 96, 0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.strokeStyle = "rgba(166, 109, 96, 0.28)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(50, 50, W - 100, H - 100);

      // Brand header using official uploaded logo (aspect ratio preserved)
      const cx = W / 2;
      ctx.textAlign = "center";
      try {
        const logoImg = await loadImage(CONTACT_INFO.logoAsset);
        const targetW = 360;
        const targetH = Math.round(targetW * (logoImg.naturalHeight / logoImg.naturalWidth));
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(logoImg, cx - targetW / 2, 66, targetW, targetH);
        ctx.restore();
      } catch (_) {
        ctx.fillStyle = "#A66D60";
        ctx.font = '500 58px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(CONTACT_INFO.brandName, cx, 145);

        ctx.fillStyle = "#89947F";
        ctx.font = '500 18px "Montserrat", Arial, sans-serif';
        ctx.fillText(CONTACT_INFO.subtitle, cx, 188);
      }

      // Crisp white QR box for reliable camera scanning
      const qrBoxSize = 510;
      const qrBoxX = cx - qrBoxSize / 2;
      const qrBoxY = 285;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize);
      ctx.strokeStyle = "#A66D60";
      ctx.lineWidth = 2;
      ctx.strokeRect(qrBoxX - 10, qrBoxY - 10, qrBoxSize + 20, qrBoxSize + 20);

      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(qrImg, qrBoxX + 24, qrBoxY + 24, qrBoxSize - 48, qrBoxSize - 48);

      // Label & contact number
      ctx.fillStyle = "#A66D60";
      ctx.font = '600 22px "Montserrat", Arial, sans-serif';
      ctx.fillText("SCAN TO CHAT ON WHATSAPP", cx, 855);

      ctx.fillStyle = "#563A35";
      ctx.font = '500 34px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(CONTACT_INFO.phoneDisplay, cx, 912);

      ctx.fillStyle = "#89947F";
      ctx.font = '400 17px "Montserrat", Arial, sans-serif';
      ctx.fillText("Instagram: @_.gayathri_makeup_artist._", cx, 958);

      // Verify clean canvas & export high-quality PNG
      ctx.getImageData(0, 0, 1, 1);
      await new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error("Empty QR blob"));
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "gayathri-whatsapp-qr.png";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 1500);
          resolve();
        }, "image/png", 1.0);
      });

      showContactToast("WhatsApp QR code downloaded as PNG.");
    } catch (_) {
      // Fallback for file:// origin: download the original high-res QR PNG directly
      const fallbackLink = document.createElement("a");
      fallbackLink.href = CONTACT_INFO.qrAsset;
      fallbackLink.download = "gayathri-whatsapp-qr.png";
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
      showContactToast("WhatsApp QR code downloaded.");
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalHtml;
    }
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function formatDateForMessage(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function showContactToast(message) {
  const toastEl = document.getElementById("sectionToast");
  const toastTextEl = document.getElementById("sectionToastText");
  if (toastEl && toastTextEl && typeof bootstrap !== "undefined") {
    toastTextEl.textContent = message;
    bootstrap.Toast.getOrCreateInstance(toastEl).show();
  }
}
