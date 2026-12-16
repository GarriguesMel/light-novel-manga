let t = 0;
const stars = [];

function setup() {
  const holder = document.getElementById("sketch-holder");
  const canvas = createCanvas(holder.clientWidth, holder.clientHeight);
  canvas.parent("sketch-holder");
  for (let i = 0; i < 70; i++) {
    stars.push({ x: random(width), y: random(height), r: random(0.6, 2.2), s: random(0.1, 0.6) });
  }
}

function windowResized() {
  const holder = document.getElementById("sketch-holder");
  resizeCanvas(holder.clientWidth, holder.clientHeight);
}

function bone(x1, y1, x2, y2) {
  line(x1, y1, x2, y2);
  push();
  noStroke();
  fill(250, 246, 239);
  circle(x2, y2, 7);
  pop();
}

function arm(sx, sy, swing) {
  const a1 = HALF_PI + swing;
  const ex = sx + cos(a1) * 55;
  const ey = sy + sin(a1) * 55;
  const a2 = a1 + 0.7 + sin(t * 1.3 + swing) * 0.4;
  const hx = ex + cos(a2) * 50;
  const hy = ey + sin(a2) * 50;
  bone(sx, sy, ex, ey);
  bone(ex, ey, hx, hy);
}

function leg(hx, hy, swing) {
  const a1 = HALF_PI + swing;
  const kx = hx + cos(a1) * 60;
  const ky = hy + sin(a1) * 60;
  const a2 = a1 + 0.55 + sin(t * 2 + swing) * 0.25;
  const fx = kx + cos(a2) * 65;
  const fy = ky + sin(a2) * 65;
  bone(hx, hy, kx, ky);
  bone(kx, ky, fx, fy);
}

function draw() {
  background(22, 27, 38);
  t += 0.02;

  noStroke();
  for (const st of stars) {
    st.y -= st.s;
    if (st.y < 0) st.y = height;
    fill(250, 246, 239, 110);
    circle(st.x, st.y, st.r * 2);
  }

  const s = min(width, height) / 480;
  push();
  translate(width / 2, height / 2 + 30);
  scale(s);

  drawingContext.shadowColor = "rgba(232, 196, 184, 0.7)";
  drawingContext.shadowBlur = 16;
  stroke(250, 246, 239);
  strokeWeight(5);
  strokeCap(ROUND);
  noFill();

  const sway = sin(t * 0.8) * 5;
  const neckX = sway;
  const neckY = -60;
  const hipX = -sway * 0.6;
  const hipY = 80;

  for (let i = 0; i < 5; i++) {
    const y1 = hipY - i * 28;
    const y2 = hipY - (i + 1) * 28;
    const x1 = hipX + (neckX - hipX) * (i / 5) + sin(t + i) * 2;
    const x2 = hipX + (neckX - hipX) * ((i + 1) / 5) + sin(t + i + 1) * 2;
    line(x1, y1, x2, y2);
  }

  for (let i = 0; i < 4; i++) {
    const ry = -32 - i * 12;
    const rx = neckX + (hipX - neckX) * ((ry + 60) / 140);
    const w = 36 - i * 5;
    arc(rx, ry, w * 2, 16, 0, PI);
  }

  line(neckX - 34, neckY + 8, neckX + 34, neckY + 8);
  line(hipX - 18, hipY, hipX + 18, hipY);
  arc(hipX, hipY + 4, 40, 18, 0, PI);

  arm(neckX - 34, neckY + 10, sin(t) * 0.5);
  arm(neckX + 34, neckY + 10, sin(t + PI) * 0.5);

  leg(hipX - 10, hipY + 6, sin(t + PI) * 0.45);
  leg(hipX + 10, hipY + 6, sin(t) * 0.45);

  push();
  translate(neckX, neckY - 36);
  circle(0, 0, 54);
  noStroke();
  fill(22, 27, 38);
  circle(-11, -5, 13);
  circle(11, -5, 13);
  noFill();
  stroke(250, 246, 239);
  strokeWeight(4);
  line(-8, 12, 8, 12);
  pop();

  pop();
}
