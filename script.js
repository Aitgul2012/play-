const box = document.getElementById('box');
const game = document.getElementById('game');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');

let score = 0;
let time = 30;
let gameOver = false;

// читать результат из ссылки
const params = new URLSearchParams(window.location.search);
const sharedScore = params.get('score');
if (sharedScore) {
  alert('Рекорд по ссылке: ' + sharedScore + ' очков!');
}

function moveBox() {
  const x = Math.random() * (game.clientWidth - 50);
  const y = Math.random() * (game.clientHeight - 50);
  box.style.left = x + 'px';
  box.style.top = y + 'px';
}

box.onclick = () => {
  if (gameOver) return;
  score++;
  scoreEl.textContent = score;
  moveBox();
};

const timer = setInterval(() => {
  time--;
  timeEl.textContent = time;

  if (time === 0) {
    clearInterval(timer);
    gameOver = true;
    box.style.display = 'none';
  }
}, 1000);

function shareScore() {
  const url = new URL(window.location.href);
  url.searchParams.set('score', score);

  if (navigator.share) {
    navigator.share({
      title: 'Catch the Box',
      text: 'Попробуй побить мой рекорд!',
      url: url.toString()
    });
  } else {
    navigator.clipboard.writeText(url.toString());
    alert('Ссылка скопирована!');
  }
}

moveBox();
