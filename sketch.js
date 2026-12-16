let buffer1;
let buffer2;
let cooling;
let palette;
let w;
let h;
let ystart = 0.0;

function setup() {
  const holder = document.getElementById("sketch-holder");
  const canvas = createCanvas(holder.clientWidth, holder.clientHeight);
  canvas.parent("sketch-holder");
  pixelDensity(1);
  w = Math.ceil(width / 3);
  h = Math.ceil(height / 3);
  buffer1 = createGraphics(w, h);
  buffer2 = createGraphics(w, h);
  cooling = createImage(w, h);
  palette = makePalette();
}

function windowResized() {
  const holder = document.getElementById("sketch-holder");
  resizeCanvas(holder.clientWidth, holder.clientHeight);
  w = Math.ceil(width / 3);
  h = Math.ceil(height / 3);
  buffer1 = createGraphics(w, h);
  buffer2 = createGraphics(w, h);
  cooling = createImage(w, h);
}

function makePalette() {
  const stops = [
    [3, 3, 3],
    [14, 45, 36],
    [64, 130, 109],
    [110, 170, 140],
    [60, 20, 30],
    [128, 0, 32],
    [190, 20, 50]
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

function cool() {
  cooling.loadPixels();
  let xoff = 0.0;
  const increment = 0.02;
  for (let x = 0; x < w; x++) {
    xoff += increment;
    let yoff = ystart;
    for (let y = 0; y < h; y++) {
      yoff += increment;
      const bright = pow(noise(xoff, yoff), 3) * 255;
      const index = (x + y * w) * 4;
      cooling.pixels[index] = bright;
      cooling.pixels[index + 1] = bright;
      cooling.pixels[index + 2] = bright;
      cooling.pixels[index + 3] = 255;
    }
  }
  cooling.updatePixels();
  ystart += increment;
}

function fire(rows) {
  buffer1.loadPixels();
  for (let x = 0; x < w; x++) {
    for (let j = 0; j < rows; j++) {
      const y = h - (j + 1);
      const index = (x + y * w) * 4;
      buffer1.pixels[index] = 255;
      buffer1.pixels[index + 1] = 255;
      buffer1.pixels[index + 2] = 255;
      buffer1.pixels[index + 3] = 255;
    }
  }
  buffer1.updatePixels();
}

function draw() {
  fire(2);
  if (mouseIsPressed) {
    buffer1.fill(255);
    buffer1.noStroke();
    buffer1.ellipse(mouseX / 3, mouseY / 3, 100, 100);
  }
  cool();
  background(5, 5, 5);
  buffer1.loadPixels();
  buffer2.loadPixels();
  for (let x = 1; x < w - 1; x++) {
    for (let y = 1; y < h - 1; y++) {
      const index0 = (x + y * w) * 4;
      const index1 = (x + 1 + y * w) * 4;
      const index2 = (x - 1 + y * w) * 4;
      const index3 = (x + (y + 1) * w) * 4;
      const index4 = (x + (y - 1) * w) * 4;
      const c1 = buffer1.pixels[index1];
      const c2 = buffer1.pixels[index2];
      const c3 = buffer1.pixels[index3];
      const c4 = buffer1.pixels[index4];
      const c5 = cooling.pixels[index0];
      let newC = (c1 + c2 + c3 + c4) * 0.25 - c5;
      newC = constrain(newC, 0, 255);
      const col = palette[Math.floor(newC)];
      buffer2.pixels[index4] = col[0];
      buffer2.pixels[index4 + 1] = col[1];
      buffer2.pixels[index4 + 2] = col[2];
      buffer2.pixels[index4 + 3] = 255;
    }
  }
  buffer2.updatePixels();
  const temp = buffer1;
  buffer1 = buffer2;
  buffer2 = temp;
  image(buffer1, 0, 0, width, height);
}
