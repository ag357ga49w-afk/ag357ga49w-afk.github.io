function smoothClock() {
  const now = new Date();

  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr  = now.getHours() + min / 60;

  document.querySelector('.second').style.transform =
    `translateX(-50%) rotate(${sec * 6}deg)`;

  document.querySelector('.minute').style.transform =
    `translateX(-50%) rotate(${min * 6}deg)`;

  document.querySelector('.hour').style.transform =
    `translateX(-50%) rotate(${hr * 30}deg)`;

  requestAnimationFrame(smoothClock);
}

smoothClock();
