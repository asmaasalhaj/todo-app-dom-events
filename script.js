const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// **Add Task**  When the "Add" button is clicked (or Enter key pressed), 
// the task should be added to the list.
function addTask() {
  const taskText = taskInput.value.trim(); 
//Ignore empty inputs.
  if (taskText === '') {
   
    return;
  }

  // <li>
  const li = document.createElement('li');

  // <span>
  const span = document.createElement('span');
  span.textContent = taskText;

  //checkbox 
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('complete-checkbox');

  //deleteBtn
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  li.appendChild(span);
  li.appendChild(checkbox);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  // Clear the input after adding.
  taskInput.value = '';
}

// Event listener for add button
addTaskBtn.addEventListener('click', addTask);

// Event listener for Enter key in input field
taskInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});


//   **Delete Task**
  //- Clicking the "Delete" button should remove that task from the list.
taskList.addEventListener('click', function(event) {
  const target = event.target;

  if (target.classList.contains('delete-btn')) {
    const li = target.parentElement;
    taskList.removeChild(li);
  }
});


//**Mark Task as Complete**
 // - Clicking the "Complete" checkbox should toggle a "completed" style (e.g., strikethrough).

taskList.addEventListener('change', function(event) {
  const target = event.target;

  if (target.classList.contains('complete-checkbox')) {
    const li = target.parentElement;
    li.classList.toggle('completed');
  }
});



