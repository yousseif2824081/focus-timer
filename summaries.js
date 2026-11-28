const dailyTimeEl = document.getElementById('daily-time');
const dailyPomodorosEl = document.getElementById('daily-pomodoros');
const dailyTasksEl = document.getElementById('daily-tasks');

const weeklyTimeEl = document.getElementById('weekly-time');
const weeklyPomodorosEl = document.getElementById('weekly-pomodoros');
const weeklyTasksEl = document.getElementById('weekly-tasks');

const history = JSON.parse(localStorage.getItem('focusHistory')) || {};
const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const completedTasks = tasks.filter(t => t.done);

const todayStr = new Date().toISOString().split('T')[0];
const todayData = history[todayStr] || { minutes: 0, pomodoros: 0 };

dailyTimeEl.textContent = todayData.minutes;
dailyPomodorosEl.textContent = todayData.pomodoros;
dailyTasksEl.textContent = completedTasks.length;

let weeklyMinutes = 0;
let WeeklyPomodoros = 0;

for (let i = 0; i < 7; i++){
    let d = new Date();
    d.setDate(d.getDate()-i);
    let dateStr = d.toISOString().split('T')[0];

    if(history[dateStr]){
        weeklyMinutes += history[dateStr].minutes;
        WeeklyPomodoros += history[dateStr].pomodoros;
    }
}

weeklyTimeEl.textContent = weeklyMinutes;
weeklyPomodorosEl.textContent = WeeklyPomodoros;
weeklyTasksEl.textContent = completedTasks.length;