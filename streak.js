const streakCountEl = document.getElementById('streak-count');
const history = JSON.parse(localStorage.getItem('focusHistory')) || {};
const badgeFirst = document.getElementById('badge-first');
const badgeStreak3 = document.getElementById('badge-streak3');
const badgeHours = document.getElementById('badge-hours');
const badgeTasks5 = document.getElementById('badge-tasks5');
const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
const completedTasksCount = tasks.filter(t => t.done).length;

let streak = 0;
let d = new Date();
let todayStr = d.toISOString().split('T')[0];
let totalPomodoros = 0;
let totalMinutes = 0;

if (!history[todayStr] || history[todayStr].pomodoros === 0){
    d.setDate(d.getDate() - 1);
}

while(true){
    let dateStr = d.toISOString().split('T')[0];

    if (history[dateStr] && history[dateStr].pomodoros > 0){
        streak++;
        d.setDate(d.getDate() - 1);
    }

    else{
        break;
    }
}

streakCountEl.textContent = streak;

for (let date in history){
    totalPomodoros += Number(history[date].pomodoros);
    totalMinutes += Number(history[date].minutes);
}

if (totalPomodoros >= 1){
    badgeFirst.classList.add('unlocked');
};

if (streak >= 3) {
    badgeStreak3.classList.add('unlocked');
};

if (totalMinutes >= 100){
    badgeHours.classList.add('unlocked');
};

if (completedTasksCount >= 5){
    badgeTasks5.classList.add('unlocked');
};