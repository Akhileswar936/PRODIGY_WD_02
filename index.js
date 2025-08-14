const buttons = document.querySelectorAll(".btn button");
const time = document.getElementById("time");
let timer = null;
let startTime = null;
let elapsed = 0;

buttons.forEach((btn) => {
  btn.addEventListener("click", (b) => {
    const ele = b.currentTarget.classList;

    if (ele.contains('start')) {
      if (timer) return;
      startTime = Date.now() - elapsed;
      timer = setInterval(() => {
        elapsed = Date.now() - startTime;
        updateTime();
      }, 10); 
    } else if (ele.contains('pause')) {
      clearInterval(timer);
      timer = null;
    } else { 
      clearInterval(timer);
      timer = null;
      elapsed = 0;
      updateTime();
    }
  })
})

function updateTime() {
  let ms = Math.floor((elapsed % 1000) / 10);
  let sec = Math.floor((elapsed / 1000) % 60);
  let min = Math.floor(elapsed / 60000);

  time.textContent = 
    `${min.toString().padStart(2, '0')}:` +
    `${sec.toString().padStart(2, '0')}:` +
    `${ms.toString().padStart(2, '0')}`;
}
