// Motion for Daily Goods. Hover and press states live in style.css.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function play(el, frames, options) {
  if (el && el.animate && !reduceMotion.matches) el.animate(frames, options);
}

// Cards fade in when the list changes (called by displayProducts)
window.animateCards = function () {
  document.querySelectorAll(".card-col").forEach((card) =>
    play(
      card,
      [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 180, easing: "cubic-bezier(.2,0,0,1)" },
    ),
  );
};

// Small cart count pulse after adding
document.addEventListener("click", (e) => {
  if (e.target.closest('[data-act="add"]'))
    play(
      document.getElementById("count"),
      [
        { transform: "scale(1)" },
        { transform: "scale(1.25)" },
        { transform: "scale(1)" },
      ],
      { duration: 200 },
    );
});
