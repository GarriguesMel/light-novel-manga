let buffer;
let heat;
let palette;
let fw;
let fh;

function setup() {
  const holder = document.getElementById("sketch-holder");
  const canvas = createCanvas(holder.clientWidth, holder.clientHeight);
  canvas.parent("sketch-holder");
  pixelDensity(1);
  fw = Math.ceil(width / 3);
  fh = Math.ceil(height / 3);
  buffer = createGraphics(fw, fh);
  buffer.pixelDensity(1);
  heat = new Array(fw * fh).fill(0);
  palette = makePalette();
}

function windowResized() {
  const holder = document.getElementById("sketch-holder");
  resizeCanvas(holder.clientWidth, holder.clientHeight);
  fw = Math.ceil(width / 3);
  fh = Math.ceil(height / 3);
  buffer = createGraphics(fw, fh);
  buffer.pixelDensity(1);
  heat = new Array(fw * fh).fill(0);
}

function makePalette() {
  const stops = [
    [0, 0, 0],
    [20, 5, 5],
    [80, 15, 0],
    [160, 50, 0],
    [210, 110, 5],
    [245, 180, 20],
    [255, 230, 90],
    [255, 255, 220]
  ];
  const p = [];
  for (let i = 0; i < 256; i++) {
    const t = (i / 255) * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(t));
    const local = t - idx;
    p.push(stops[idx].map((v, k) => Math.round(v + (stops[idx + 1][k] - v) * local)));
  }
  return p;
}

function draw() {
  background(5, 5, 5);

  for (let x = 0; x < fw; x++) {
    heat[(fh - 1) * fw + x] = Math.floor(random(190, 256));
  }

  for (let y = 1; y < fh; y++) {
    for (let x = 0; x < fw; x++) {
      const src = y * fw + x;
      const cooling = Math.floor(random(0, 4));
      let h = heat[src] - cooling;
      if (h < 0) h = 0;
      const drift = Math.floor(random(-1, 2));
      const dx = Math.min(fw - 1, Math.max(0, x + drift));
      heat[(y - 1) * fw + dx] = h;
    }
  }

  buffer.loadPixels();
  for (let i = 0; i < fw * fh; i++) {
    const c = palette[heat[i]];
    const p = i * 4;
    buffer.pixels[p] = c[0];
    buffer.pixels[p + 1] = c[1];
    buffer.pixels[p + 2] = c[2];
    buffer.pixels[p + 3] = 255;
  }
  buffer.updatePixels();

  image(buffer, 0, 0, width, height);
}
