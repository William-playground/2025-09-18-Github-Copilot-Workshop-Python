// タイマーの初期値（25分）
let timer = 25 * 60;
let interval = null;

function updateTimerDisplay() {
    const min = String(Math.floor(timer / 60)).padStart(2, '0');
    const sec = String(timer % 60).padStart(2, '0');
    document.getElementById('timer').textContent = `${min}:${sec}`;
}

function startTimer() {
    if (interval) return;
    interval = setInterval(() => {
        if (timer > 0) {
            timer--;
            updateTimerDisplay();
        } else {
            clearInterval(interval);
            interval = null;
            // タイマー終了時の処理（今は何もしない）
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(interval);
    interval = null;
    timer = 25 * 60;
    updateTimerDisplay();
}

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('reset').addEventListener('click', resetTimer);

updateTimerDisplay();
