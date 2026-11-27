const surpriseBtn = document.querySelector("#surpriseBtn");
const note = document.querySelector("#note");
const toast = document.querySelector("#toast");

surpriseBtn.addEventListener("click", () => {
  note.scrollIntoView({ behavior: "smooth", block: "center" });
  surpriseBtn.textContent = "A little note, just for you ♡";
});

document.querySelectorAll(".cat-card").forEach((card) => {
  card.addEventListener("click", () => {
    toast.textContent = card.dataset.message;
    toast.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
