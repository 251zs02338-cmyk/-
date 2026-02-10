let score = 0;

const field = document.getElementById("field");
const target = document.getElementById("target");

moveTarget();

function hit() {
  score++;
  document.getElementById("score").textContent = score;

  if (score >= 10) {
    document.getElementById("message").textContent = "やるやん";
    target.style.display = "none";
  } else {
    moveTarget();
  }
}

function moveTarget() {
  const maxX = field.clientWidth - target.clientWidth;
  const maxY = field.clientHeight - target.clientHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  target.style.left = x + "px";
  target.style.top = y + "px";
}
