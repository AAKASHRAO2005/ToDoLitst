document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskText;

    // Action Buttons (Edit & Delete)
    let actionDiv = document.createElement("div");
    actionDiv.className = "action-btns";

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = function () {
        let newText = prompt("Edit your task:", li.firstChild.textContent);
        if (newText !== null && newText.trim() !== "") {
            li.firstChild.textContent = newText;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function () {
        li.remove();
    };

    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(deleteBtn);
    li.appendChild(document.createElement("span")); // To separate text + buttons
    li.appendChild(actionDiv);

    document.getElementById("taskList").appendChild(li);
    taskInput.value = ""; // Clear input box
}
