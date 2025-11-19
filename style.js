// style.js

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    // create inner wrapper + shine
    const inner = document.createElement("div");
    inner.classList.add("card__inner");
    while (card.firstChild) inner.appendChild(card.firstChild);
    const shine = document.createElement("div");
    shine.classList.add("card__shine");
    card.append(inner, shine);

    // mousemove tilt
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      const rotateX = ((y - midY) / midY) * 10;
      const rotateY = ((x - midX) / midX) * -10;

      inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05,1.05,1.05)`;

      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      shine.style.opacity = "0.25";
      shine.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.7), transparent 60%)`;
    });

    // reset on leave
    card.addEventListener("mouseleave", () => {
      inner.style.transform = "";
      shine.style.opacity = "0";
    });

    // click to explode animation
    card.addEventListener("click", () => {
      if (card.classList.contains("exploding")) return;
      card.classList.add("exploding");

      const clone = card.cloneNode(true);
      clone.classList.add("card-clone");
      const overlay = document.createElement("div");
      overlay.classList.add("shatter-overlay");
      document.body.appendChild(overlay);

      const rect = card.getBoundingClientRect();
      const pieces = 20;
      for (let i = 0; i < pieces; i++) {
        const piece = document.createElement("div");
        piece.classList.add("shatter-piece");
        const fragment = clone.cloneNode(true);
        piece.appendChild(fragment);
        piece.style.left = rect.left + "px";
        piece.style.top = rect.top + "px";
        overlay.appendChild(piece);

        const dx = (Math.random() - 0.5) * 500;
        const dy = (Math.random() - 0.5) * 500;
        const rot = (Math.random() - 0.5) * 720;

        fragment.animate(
          [
            { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity: 0 }
          ],
          { duration: 1200, easing: "ease-out", fill: "forwards" }
        );
      }

      setTimeout(() => {
        overlay.remove();
        card.classList.remove("exploding");
      }, 1300);
    });
  });
});
