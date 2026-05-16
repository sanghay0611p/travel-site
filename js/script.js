/* =========================
   LOADER (BUFFER ANIMATION)
========================= */
window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  if (loader) {
    loader.style.display = "none";
  }
});


/* =========================
   PAGE NAVIGATION
========================= */
function goToPage(page) {
  window.location.href = page;
}


/* =========================
   SHARE BUTTON
========================= */
function sharePage() {
  if (navigator.share) {
    navigator.share({
      title: "Fun Tours & Travels",
      text: "Check out this amazing trip!",
      url: window.location.href
    });
  } else {
    alert("Sharing not supported on this device");
  }
}


/* =========================
   LIGHTBOX (FULL IMAGE VIEW)
========================= */
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");

  if (lightbox && img) {
    lightbox.style.display = "flex";
    img.src = src;
  }
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.style.display = "none";
  }
}


/* =========================
   ACCORDION (PREMIUM)
========================= */
function toggleAcc(element) {
  const content = element.nextElementSibling;

  if (content.classList.contains("open")) {
    content.classList.remove("open");
    element.classList.remove("active");
  } else {
    content.classList.add("open");
    element.classList.add("active");
  }
}


/* =========================
   SMOOTH SCROLL (OPTIONAL)
========================= */
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


/* =========================
   BOOK BUTTON (WHATSAPP OPTIONAL)
========================= */
function bookNow() {
  const phone = "9226644530"; // 👉 apna number daalo
  const message = "Hi, I want to book a trip!";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}