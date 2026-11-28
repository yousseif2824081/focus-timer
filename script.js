const input = document.getElementById('Task-input');
const addButton = document.getElementById('add-task-button');
const taskList = document.getElementById('Task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(t => showTask(t));

function showTask(task) {
    const deleteButton = document.createElement('button');
    const br = document.createElement('br');
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    deleteButton.textContent = 'Delete';
    deleteButton.className = 'delete-button';

    checkbox.checked = task.done;
    label.appendChild(checkbox);

    label.appendChild(document.createTextNode(task.text));

    checkbox.addEventListener('change', () => {
        task.done = checkbox.checked;

        if (task.done){
            task.completedDate = new Date().toISOString().split('T')[0];
        }
        else{
            task.completedDate = null;
        }
        
        localStorage.setItem('tasks', JSON.stringify(tasks));
    });

    deleteButton.addEventListener('click', () => {
        label.remove();
        deleteButton.remove();
        br.remove();
        tasks = tasks.filter(t => t !== task);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    });

    taskList.appendChild(label);
    taskList.appendChild(deleteButton);
    taskList.appendChild(br);
}

addButton.addEventListener('click', () => {
    if (input.value === '') return;

    const newTask = {text: input.value, done: false};
    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    showTask(newTask);

    input.value = '';
});