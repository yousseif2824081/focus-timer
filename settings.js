const darkModeToggle = document.getElementById('dark-mode-toggle');
const clearTasksButton = document.getElementById('clear-tasks-button');
const resetAllButton = document.getElementById('reset-all-button');

if (localStorage.getItem('darkmode') === 'enabled'){
    darkModeToggle.checked = true;
}

darkModeToggle.addEventListener('change', () => {
    if (darkModeToggle.checked){
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    }

    else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    }
});

clearTasksButton.addEventListener('click', () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const activeTasks = tasks.filter(t => !t.done);
    localStorage.setItem('tasks', JSON.stringify(activeTasks));
    alert('Completed tasks cleared');
});

resetAllButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all progress?')){
        localStorage.removeItem('focusHistory');
        localStorage.removeItem('tasks');
        alert('All progress has been reset')
    }
});