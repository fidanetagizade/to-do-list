const taskInput = document.getElementById('task1');
const exit = document.getElementById('exit');
const sort = document.getElementById('sort');
const addBtn = document.querySelector('.btn');
const tasklist = document.getElementById('task-list');
const plus = document.querySelector('.plus');

exit.addEventListener('mouseenter', () => {
    exit.src = "Images/exit(purple).svg";
});

exit.addEventListener('click', () => {
    taskInput.value = "";
});

exit.addEventListener('mouseleave', () => {
    exit.src = "Images/exit.svg";
});

let isDescending = true;
sort.addEventListener('mouseenter', () => {
    if (isDescending) {
        sort.src = "Images/sort_down(black).svg";
    } else {
        sort.src = "Images/sort_up(black).svg";
    }
});

sort.addEventListener('mouseleave', () => {
    if (isDescending) {
        sort.src = "Images/sort_down.svg";
    } else {
        sort.src = "Images/sort_up.svg";
    }
});

sort.addEventListener('click', () => {
    isDescending = !isDescending; 
    if (isDescending) {
        sort.src = "Images/sort_down(black).svg";
    } else {
        sort.src = "Images/sort_up(black).svg";
    }
    const tasks = [...tasklist.children];
    if (tasks.length === 0) return;
    tasks.sort((a, b) => {
        const textA = a.querySelector('.task-text').innerText.split(". ")[1];
        const textB = b.querySelector('.task-text').innerText.split(". ")[1];
        if (isDescending) {
            return textA.localeCompare(textB, 'az');
        } else {
            return textB.localeCompare(textA, 'az');
        }
    });

    tasklist.innerHTML = "";
    tasks.forEach((task, index) => {
        const taskTextElement = task.querySelector('.task-text');
        const taskValue = taskTextElement.innerText.split(". ")[1];
        taskTextElement.innerText = `${index + 1}. ${taskValue}`;
        tasklist.appendChild(task);
    });
});

addBtn.addEventListener('click', () => {
   const inputContainer = document.querySelector('.mid');
    if (window.getComputedStyle(inputContainer).display === "none") return;
    const value = taskInput.value.trim();
    if (value === "") {
        taskInput.style.border = "2px solid red";
        return;
    } else {
        taskInput.style.border = "1px solid #C4C4C4";
    }

    const taskItem = document.createElement('div');
    taskItem.className = 'task-item';
    const currentCount = tasklist.children.length + 1;
    taskItem.style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 2vh;
        font-size: 2vw;
        margin-left: 1.1vw;
    `;
    taskItem.innerHTML = `
        <span class="task-text">${currentCount}. ${value}</span>
        <div class="task-icons" style="display: flex; gap: 2.5vw; margin-right: 1vw;">
            <img src="Images/edit.png" class="edit-icon" style="width: 1.8vw; cursor: pointer;">
            <img src="Images/exit.svg" class="delete-icon" style="width: 1.8vw; cursor: pointer;">
        </div>
    `;

    const editBtn = taskItem.querySelector('.edit-icon');
    editBtn.addEventListener('mouseenter', () => {
        editBtn.src = "Images/edit(purple).png";
    });

    editBtn.addEventListener('mouseleave', () => {
        editBtn.src = "Images/edit.png";
    });

    const taskText = taskItem.querySelector('.task-text');
    const addHover = () => {
         editBtn.src = "Images/add(purple-outline).svg"
         };
    const addLeave = () => { 
        editBtn.src = "Images/add.png"
     };

    editBtn.addEventListener('click', function (e) {
        e.stopPropagation();

        let existingInput = taskItem.querySelector('input');
        if (existingInput) {
            let newWord = existingInput.value.trim() || existingInput.defaultValue;
            let parts = taskText.innerText.split(". ");
            taskText.innerText = parts[0] + ". " + newWord;
            existingInput.replaceWith(taskText);
            
            editBtn.src = "Images/edit.png";
            editBtn.removeEventListener('mouseenter', addHover);
            editBtn.removeEventListener('mouseleave', addLeave);
            return;
        }

        let parts = taskText.innerText.split(". ");
        let number = parts[0];
        let oldWord = parts[1];

        let editInput = document.createElement('input');
        editInput.value = oldWord;
        editInput.defaultValue = oldWord;
        editInput.style.cssText = `
            font-size: inherit; 
            border: 1px solid #C4C4C4;
            border-radius: 4px;
            outline: none;
            width: 15vw; 
            padding: 20px 5px;
        `;

        editBtn.src = "Images/add.png";
        editBtn.addEventListener('mouseenter', addHover);
        editBtn.addEventListener('mouseleave', addLeave);

        taskText.replaceWith(editInput);
        editInput.focus();

        function saveInput() {
        
            if (editInput.parentNode) {
                let newWord = editInput.value.trim() || oldWord;
                taskText.innerText = number + ". " + newWord;
                editInput.replaceWith(taskText);

                editBtn.src = "Images/edit.png";
                editBtn.removeEventListener('mouseenter', addHover);
                editBtn.removeEventListener('mouseleave', addLeave);
            }
        }

        editInput.onkeyup = function (e) {
            if (e.key === "Enter") saveInput();
        };

        editInput.onblur = function () {
            setTimeout(saveInput, 200);
        };
    });
    const deleteBtn = taskItem.querySelector('.delete-icon');
    deleteBtn.addEventListener('mouseenter', () => {
        deleteBtn.src = "Images/exit(purple).svg";
    });

    deleteBtn.addEventListener('mouseleave', () => {
        deleteBtn.src = "Images/exit.svg";
    });

    deleteBtn.addEventListener('click', () => {
        taskItem.remove();
        let allTasks = tasklist.querySelectorAll('.task-text');
        for (let i = 0; i < allTasks.length; i++) {
            let taskName = allTasks[i].innerText.split(". ")[1];
            allTasks[i].innerText = (i + 1) + ". " + taskName;
        }
        if (tasklist.children.length === 0) {
            tasklist.style.display = "none";
            document.querySelector('.mid').style.display = "flex";
        }
    });
    tasklist.appendChild(taskItem);
    taskInput.value = "";
    inputContainer.style.display = "none";
});

plus.addEventListener('click', (e) => {
    e.stopPropagation(); 
    const inputContainer = document.querySelector('.mid');
    inputContainer.style.display = "block"; 
    taskInput.focus(); 
});

