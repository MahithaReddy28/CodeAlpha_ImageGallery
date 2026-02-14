let images = document.querySelectorAll(".gallery img");
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  document.getElementById("lightbox").style.display = "block";
  document.getElementById("lightbox-img").src = images[index].src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function next() {
  currentIndex = (currentIndex + 1) % images.length;
  openLightbox(currentIndex);
}

function prev() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openLightbox(currentIndex);
}

function filterImages(category) {
  images.forEach(img => {
    if (category === 'all' || img.classList.contains(category)) {
      img.style.display="block";
    } else {
      img.style.display="none";
    }
  });
}