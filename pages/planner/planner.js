const addButton = document.getElementById("addTask");

const taskInput = document.getElementById("taskInput");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");

const completedTasks = document.getElementById("completedTasks");



addButton.addEventListener("click", addTask);



taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        addTask();
       

    }

});



function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){

                alert("Please enter a task.");

        return;

    }

    // Create the list item
    const taskItem = document.createElement("li");

    taskItem.className = "task";

    // Create the task text
    const taskSpan = document.createElement("span");

    taskSpan.textContent = taskText;

    // Create a container for the buttons
    const buttonContainer = document.createElement("div");

    buttonContainer.className = "buttons";

    // Complete button
    const completeButton = document.createElement("button");

    completeButton.textContent = "Complete";

    completeButton.className = "completeBtn";

    // Delete button
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.className = "deleteBtn";

    // Mark task as completed
    completeButton.addEventListener("click", function () {

        taskItem.classList.toggle("completed");

        if (taskItem.classList.contains("completed")) {

            completeButton.textContent = "Undo";

        } else {

            completeButton.textContent = "Complete";

        }
        updateStats();

    });

    // Delete task
    deleteButton.addEventListener("click", function () {

        taskItem.remove();
        updateStats();

    });

    // Assemble the task item
    buttonContainer.appendChild(completeButton);

    buttonContainer.appendChild(deleteButton);

    taskItem.appendChild(taskSpan);

    taskItem.appendChild(buttonContainer);

    taskList.appendChild(taskItem);

    // Clear the input field
    taskInput.value = "";

    // Return focus to the input
    taskInput.focus();

    updateStats();

}

function updateStats() {

    const allTasks = document.querySelectorAll(".task");

    const completed = document.querySelectorAll(".completed");

    totalTasks.textContent = allTasks.length;

    completedTasks.textContent = completed.length;

}