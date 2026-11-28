const streakCountEl = document.getElementById('streak-count');
const history = JSON.parse(localStorage.getItem('focusHistory')) || {};

let streak = 0;
let d = new Date();
let todayStr = d.toISOString().split('T')[0];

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