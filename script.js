document.addEventListener("DOMContentLoaded", function () {
  // Animação para cards
  const cards = document.querySelectorAll(".fade-in");
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, 200 + i * 180);
  });
  // Animação para o topo
  const top = document.querySelector(".fade-in-top");
  if (top) {
    setTimeout(() => {
      top.classList.add("visible");
    }, 100);
  }
});