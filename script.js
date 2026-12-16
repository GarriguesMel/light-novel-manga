const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".toile").forEach((figure) => {
  figure.addEventListener("click", () => {
    const img = figure.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = figure.querySelector("figcaption").textContent;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});

function anneeCourante() {
  return new Date().getFullYear();
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = anneeCourante();
}

const bigName = document.getElementById("footer-name");
if (bigName) {
  const nodes = Array.from(bigName.childNodes);
  bigName.textContent = "";
  nodes.forEach((node) => {
    if (node.nodeType === 1 && node.tagName === "BR") {
      bigName.appendChild(document.createElement("br"));
      return;
    }
    const cls = node.nodeType === 1 ? node.className : "";
    node.textContent.split("").forEach((ch) => {
      const s = document.createElement("span");
      s.className = ("ltr " + cls).trim();
      s.textContent = ch === " " ? " " : ch;
      bigName.appendChild(s);
    });
  });

  setInterval(() => {
    const letters = bigName.querySelectorAll(".ltr");
    if (!letters.length) return;
    const ltr = letters[Math.floor(Math.random() * letters.length)];
    ltr.classList.add("melting");
    setTimeout(() => ltr.classList.remove("melting"), 700);
  }, 1600);
}
