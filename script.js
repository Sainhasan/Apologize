var box = document.getElementById("kuda"),
  colors = [
    "#ff0000",
    "#ff4000",
    "#ff8000",
    "#ffbf00",
    "#ffff00",
    "#bfff00",
    "#80ff00",
    "#40ff00",
    "#00ff00",
    "#00ff40",
    "#00ff80",
    "#00ffbf",
    "#00ffff",
    "#00bfff",
    "#0080ff",
    "#0040ff",
    "#0000ff",
    "#4000ff",
    "#8000ff",
    "#bf00ff",
    "#ff00ff",
    "#ff00bf",
    "#ff0080",
    "#ff0040",
    "#ff0000",
  ],
  currentColor = Math.floor(Math.random() * colors.length),
  win = window,
  ww = win.innerWidth,
  wh = win.innerHeight,
  translateX = Math.floor(Math.random() * ww),
  translateY = Math.floor(Math.random() * wh),
  boxWidth = box.offsetWidth,
  boxHeight = box.offsetHeight,
  xMin = 0,
  yMin = 0,
  xMax = ww - boxWidth,
  yMax = wh - boxHeight,
  direction = "se",
  speed = 4;

function init() {
  move();
  requestAnimationFrame(init);
}

function move() {
  setDirection();
  box.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
}

function setDirection() {
  switch (direction) {
    case "ne":
      translateX += speed;
      translateY -= speed;
      break;
    case "nw":
      translateX -= speed;
      translateY -= speed;
      break;
    case "se":
      translateX += speed;
      translateY += speed;
      break;
    case "sw":
      translateX -= speed;
      translateY += speed;
      break;
  }
  checkCollision();
}

function checkCollision() {
  if (translateY <= yMin) {
    direction = direction === "nw" ? "sw" : "se";
    switchColor();
  }
  if (translateY >= yMax) {
    direction = direction === "se" ? "ne" : "nw";
    switchColor();
  }
  if (translateX <= xMin) {
    direction = direction === "nw" ? "ne" : "se";
    switchColor();
  }
  if (translateX >= xMax) {
    direction = direction === "ne" ? "nw" : "sw";
    switchColor();
  }
}

function switchColor() {
  let color;
  do {
    color = Math.floor(Math.random() * colors.length);
  } while (color === currentColor);

  box.style.color = colors[color];
  currentColor = color;
}

window.addEventListener("resize", () => {
  ww = win.innerWidth;
  wh = win.innerHeight;
  xMax = ww - box.offsetWidth;
  yMax = wh - box.offsetHeight;
});

init();
