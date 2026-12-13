const gallery = document.getElementById("gallery");
const images = Array.from(gallery.querySelectorAll("img"));
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const filterButtons = document.querySelectorAll(".filter-btn");

let visibleImages = images.slice();
let currentIndex = 0;

function showImage(index) {
  currentIndex = index;
  lightboxImg.src = visibleImages[currentIndex].src;
  lightboxImg.alt = visibleImages[currentIndex].alt;
}

function openLightbox(index) {
  showImage(index);
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

function nextImage() {
  showImage((currentIndex + 1) % visibleImages.length);
}

function prevImage() {
  showImage((currentIndex - 1 + visibleImages.length) % visibleImages.length);
}

gallery.addEventListener("click", function (event) {
  if (event.target.tagName !== "IMG") return;
  const index = visibleImages.indexOf(event.target);
  if (index !== -1) openLightbox(index);
});

closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") nextImage();
  if (event.key === "ArrowLeft") prevImage();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const filter = button.dataset.filter;

    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    images.forEach(function (img) {
      const show = filter === "all" || img.dataset.category === filter;
      img.classList.toggle("hidden", !show);
    });

    visibleImages = images.filter(function (img) {
      return !img.classList.contains("hidden");
    });
  });
});