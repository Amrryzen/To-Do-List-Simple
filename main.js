const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');


function onFormSubmit(event) {
    event.preventDefault();

    const inputValue = taskInput.value;

    if (!inputValue) return;

    taskList.appendChild(createListTasks(inputValue));

    taskInput.value = '';
}



function createListTasks(inputValue) {
    const task = document.createElement('div');
    task.className = 'task';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.onclick = () => {
        if (checkbox.checked) {
            task.style.textDecoration = 'line-through';
            task.style.color = 'grey';
            task.style.fontStyle = 'italic';
        } else {
            task.style.textDecoration = 'none';
            task.style.color = 'black';
            task.style.fontStyle = 'normal';
        }  
    };

    const span = document.createElement('span');
    span.textContent = inputValue;

    const button = document.createElement('button');
    button.textContent = 'x';
    button.onclick = removeTask;

    task.append(checkbox, span, button);
    return task;
}


function removeTask(event) {
    event.target.parentElement.remove();
}

function sortTask() {
    const tasks = Array.from(taskList.children);

    tasks.sort((a, b) => {
        const textA = a.querySelector('span').textContent.toLowerCase();
        const textB = b.querySelector('span').textContent.toLowerCase();
        return textA.localeCompare(textB);
    });

    tasks.forEach(task => taskList.appendChild(task));
}

function sortByDeadline() {
    const tasks = Array.from(taskList.children);

    tasks.sort((a, b) => {
        return new Date(a.dataset.deadline) - new Date(b.dataset.deadline);
    });

    tasks.forEach(task => taskList.appendChild(task));
}


function clearTask() {
    taskList.innerHTML = '';
}
