function updateClock() {
  const now = new Date();

  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = now.getMinutes() + seconds / 60;
  const hours = now.getHours() % 12 + minutes / 60;

  const secondDeg = seconds * 6;        // 360° / 60
  const minuteDeg = minutes * 6;        // 360° / 60
  const hourDeg = hours * 30;           // 360° / 12

  document.querySelector(".second").style.transform = `rotate(${secondDeg}deg)`;
  document.querySelector(".minute").style.transform = `rotate(${minuteDeg}deg)`;
  document.querySelector(".hour").style.transform = `rotate(${hourDeg}deg)`;

  requestAnimationFrame(updateClock);
}

updateClock();
