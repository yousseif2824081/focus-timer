const timeDisplay = document.getElementById('time-display');
const startButton = document.getElementById('start-button');
const resetButton = document.getElementById('reset-button');

let timeleft = 25 * 60;
let timerInterval = null;

function updateDisplay(){
    const mins = Math.floor(timeleft/60);
    const secs = timeleft % 60;
    timeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

startButton.addEventListener('click', () => {
    if (timerInterval){
        clearInterval(timerInterval);
        timerInterval = null;
        startButton.textContent = 'Start';
    }
    else{
        startButton.textContent = 'Pause';
        timerInterval = setInterval (() => {
            timeleft--;
            updateDisplay();
        }, 1000);
    }
});

resetButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    startButton.textContent = 'Start';
    timeleft = 25*60;
    updateDisplay();
});