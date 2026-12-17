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

document.querySelectorAll(".melt-target").forEach((target) => {
  const nodes = Array.from(target.childNodes);
  target.textContent = "";
  nodes.forEach((node) => {
    if (node.nodeType === 1 && node.tagName === "BR") {
      target.appendChild(document.createElement("br"));
      return;
    }
    const cls = node.nodeType === 1 ? node.className : "";
    node.textContent.split("").forEach((ch) => {
      const s = document.createElement("span");
      s.className = ("ltr " + cls).trim();
      s.textContent = ch === " " ? " " : ch;
      target.appendChild(s);
    });
  });
});

setInterval(() => {
  const letters = document.querySelectorAll(".melt-target .ltr");
  if (!letters.length) return;
  const ltr = letters[Math.floor(Math.random() * letters.length)];
  ltr.classList.add("melting");
  setTimeout(() => ltr.classList.remove("melting"), 700);
}, 1600);

const faviconLink = document.querySelector('link[rel="icon"]');
if (faviconLink) {
  const shades = ["#e0244f", "#c21a40", "#a4123f", "#86102f", "#6b0a24", "#52061A", "#3a0512", "#20030a"];
  let shadeIndex = 0;
  setInterval(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = shades[shadeIndex % shades.length];
    ctx.fillRect(0, 0, 64, 64);
    faviconLink.href = c.toDataURL("image/png");
    shadeIndex++;
  }, 1500);
}

const toiles = document.querySelectorAll(".toile");
if (toiles.length) {
  const hues = ["hue-bordeaux", "hue-violet", "hue-vert"];
  const trigger = () => {
    const t = toiles[Math.floor(Math.random() * toiles.length)];
    const hue = hues[Math.floor(Math.random() * hues.length)];
    t.classList.add(hue);
    setTimeout(() => t.classList.remove(hue), 5000);
    setTimeout(trigger, 40000 + Math.random() * 60000);
  };
  setTimeout(trigger, 30000 + Math.random() * 30000);
}
