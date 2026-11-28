const timeDisplay = document.getElementById('time-display');
const startButton = document.getElementById('start-button');
const resetButton = document.getElementById('reset-button');
const skipButton = document.getElementById('skip-button');
const modeLabel = document.getElementById('mode-label');
const focusModeButton = document.getElementById('focus-mode-button');
const shortBreakButton = document.getElementById('short-break-button');
const longBreakButton = document.getElementById('long-break-button');
const systemButtons = document.querySelectorAll('.system-button');
const taskSelect = document.getElementById('task-select');
const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
const activeTasks = savedTasks.filter(t => !t.done);
const progressRing = document.getElementById('progress-ring');
const dots = document.querySelectorAll('.dot');

let timeleft = 25 * 60;
let timerInterval = null;
let focusMinutes = 25;
let shortBreakMinutes = 5;
let longBreakMinutes = 15;
let currentMode = 'Focus';
let focusCount = 0;
let shortBreakCount = 0;

function updateDisplay(){
    const mins = Math.floor(timeleft/60);
    const secs = timeleft % 60;

    let total = focusMinutes * 60;

    timeDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    if (currentMode === 'Short break'){
        total = shortBreakMinutes * 60;
    }

    if (currentMode === 'Long break'){
        total = longBreakMinutes * 60;
    }

    const percent = (timeleft/total) * 100;
    
    const offset = 1005 - (percent / 100) * 1005;
    progressRing.style.strokeDashoffset = -offset;

}

function updateDots(){
    dots.forEach((dots, index) =>{
        if (index < shortBreakCount){
            dots.classList.add('completed');
        }
        else{
            dots.classList.remove('completed');
        }
    });
}

function switchMode(mode){
    clearInterval(timerInterval);
    timerInterval = null;
    startButton.textContent = 'Start';
    currentMode = mode;
    modeLabel.textContent = mode;

    if (mode === 'Focus'){
        timeleft = focusMinutes * 60;
    }

    if (mode === 'Short break'){
        timeleft = shortBreakMinutes * 60;
    }

    if (mode === 'Long break'){
        timeleft = longBreakMinutes * 60;
    }

    if (mode === 'Focus') progressRing.style.stroke = '#e53935';
    if (mode === 'Short break') progressRing.style.stroke = '#43a047';
    if (mode === 'Long break') progressRing.style.stroke = '#1e88e5';

    updateDisplay();

    focusModeButton.classList.remove('active');
    shortBreakButton.classList.remove('active');
    longBreakButton.classList.remove('active');

    if(mode === 'Focus'){
        focusModeButton.classList.add('active');
    }
    if(mode === 'Short break'){
        shortBreakButton.classList.add('active');
    }
    if(mode === 'Long break'){
        longBreakButton.classList.add('active');
    }
}

function nextSession(){
    if(currentMode === 'Focus'){
        if(shortBreakCount === 3) {
            switchMode('Long break');
        }
        else {
            switchMode('Short break');
        }
    }

    else if (currentMode === 'Short break'){
        shortBreakCount++;
        updateDots();
        switchMode('Focus');
    }

    else{
        shortBreakCount = 0;
        updateDots();
        switchMode('Focus');
    }
}

function recordSession(minutes){
    const today = new Date().toISOString().split('T')[0];
    let history = JSON.parse(localStorage.getItem('focusHistory')) || {};

    if (!history[today]){
        history[today] = {minutes: 0, pomodoros: 0};
    }

    history[today].minutes += Number(minutes);
    history[today].pomodoros += 1;

    localStorage.setItem('focusHistory', JSON.stringify(history));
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
            if (timeleft <= 0) {
                if(currentMode === 'Focus'){
                    recordSession(focusMinutes);
                }

                nextSession();
            }
        }, 1000);
    }
});

resetButton.addEventListener('click', () => {
    switchMode(currentMode);
});

skipButton.addEventListener('click', () => {
    nextSession();
});

focusModeButton.addEventListener('click', () => switchMode('Focus'));
shortBreakButton.addEventListener('click', () => switchMode('Short break'));
longBreakButton.addEventListener('click', () => switchMode('Long break'));

systemButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        systemButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        focusMinutes = btn.dataset.focus;
        shortBreakMinutes = btn.dataset.short;
        longBreakMinutes = btn.dataset.long;
        switchMode('Focus');
    });
});

if (activeTasks.length > 0){
    taskSelect.innerHTML = '<option value = "">Choose a task</option>';
    activeTasks.forEach(task => {
        const option = document.createElement('option');
        option.value = task.text;
        option.textContent = task.text;
        taskSelect.appendChild(option);
    });
}