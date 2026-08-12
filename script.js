const bikes = {
  "black-brown": { image: "assets/black-brown.webp", label: "Black tank · Brown seat", alt: "Black Old Soren café racer with brown seat" },
  "black-black": { image: "assets/black-black.webp", label: "Black tank · Black seat", alt: "Black Old Soren café racer with black seat" },
  "olive-brown": { image: "assets/olive-brown.webp", label: "Olive tank · Brown seat", alt: "Olive Old Soren café racer with brown seat" },
  "olive-black": { image: "assets/olive-black.webp", label: "Olive tank · Black seat", alt: "Olive Old Soren café racer with black seat" },
  "white-brown": { image: "assets/white-brown.webp", label: "White tank · Brown seat", alt: "White Old Soren café racer with brown seat" },
  "white-black": { image: "assets/white-black.webp", label: "White tank · Black seat", alt: "White Old Soren café racer with black seat" }
};

const bikeImage = document.querySelector("#studio-bike");
const selectedLabel = document.querySelector("#selected-label");
document.querySelectorAll(".swatch").forEach((button) => {
  button.addEventListener("click", () => {
    const bike = bikes[button.dataset.bike];
    document.querySelectorAll(".swatch").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    bikeImage.classList.add("changing");
    window.setTimeout(() => {
      bikeImage.src = bike.image;
      bikeImage.alt = bike.alt;
      selectedLabel.textContent = bike.label;
      bikeImage.classList.remove("changing");
    }, 160);
  });
});

const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#primary-nav");
window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 24), { passive: true });
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
