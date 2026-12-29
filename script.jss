
// GET LOGGED-IN USER

const currentUser = JSON.parse(
    sessionStorage.getItem("loggedInUser")
);

// CHECK LOGIN

if (!currentUser) {
    window.location.replace("login.html");
} else {

    // DISPLAY USER ROLE

    document.getElementById("welcomeUser").textContent =
        "Welcome, " + currentUser.role;

    // LOAD USER TASKS

    let tasks = JSON.parse(
        localStorage.getItem("tasks_" + currentUser.username)
    ) || [];

    // SAVE TASKS

    function saveTasks() {

        localStorage.setItem(
            "tasks_" + currentUser.username,
            JSON.stringify(tasks)
        );

    }

    // ADD TASK

    function addTask(event) {

        event.preventDefault();

        const name = document.getElementById("taskName").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const deadline = document.getElementById("deadline").value;
        const priority = document.getElementById("priority").value;

        if (!name || !subject || !deadline) {
            alert("Please fill all fields!");
            return;
        }

        const newTask = {

            id: Date.now(),

            name: name,

            subject: subject,

            deadline: deadline,

            priority: priority,

            completed: false

        };

        tasks.push(newTask);

        saveTasks();

        displayTasks();

        document.getElementById("taskForm").reset();

        alert("Task added successfully!");

    }

    // DISPLAY TASKS

    function displayTasks() {

        const taskList = document.getElementById("taskList");

        taskList.innerHTML = "";

        if (tasks.length === 0) {

            taskList.innerHTML =
                '<p class="empty-message">No tasks added yet.</p>';

        }

        tasks.forEach(function(task) {

            const div = document.createElement("div");

            div.className = "task-item";

            const details = document.createElement("div");

            const title = document.createElement("h3");

            title.textContent = task.name;

            if (task.completed) {
                title.classList.add("done");
            }

            const info = document.createElement("p");

            info.textContent =
                "Subject: " + task.subject +
                " | Deadline: " + task.deadline +
                " | Priority: " + task.priority;

            details.appendChild(title);

            details.appendChild(info);

            const actions = document.createElement("div");

            // COMPLETE BUTTON

            const completeBtn = document.createElement("button");

            completeBtn.textContent =
                task.completed ? "Undo" : "Complete";

            completeBtn.onclick = function() {

                completeTask(task.id);

            };

            // EDIT BUTTON

            const editBtn = document.createElement("button");

            editBtn.textContent = "Edit";

            editBtn.onclick = function() {

                editTask(task.id);

            };

            // DELETE BUTTON

            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";

            deleteBtn.onclick = function() {

                deleteTask(task.id);

            };

            actions.appendChild(completeBtn);

            actions.appendChild(editBtn);

            actions.appendChild(deleteBtn);

            div.appendChild(details);

            div.appendChild(actions);

            taskList.appendChild(div);

        });

        // UPDATE STATISTICS

        document.getElementById("total").textContent =
            tasks.length;

        document.getElementById("completed").textContent =
            tasks.filter(task => task.completed).length;

        document.getElementById("pending").textContent =
            tasks.filter(task => !task.completed).length;

    }

    // COMPLETE TASK

    function completeTask(id) {

        tasks = tasks.map(task => {

            if (task.id === id) {

                task.completed = !task.completed;

            }

            return task;

        });

        saveTasks();

        displayTasks();

    }

    // DELETE TASK

    function deleteTask(id) {

        if (!confirm("Are you sure you want to delete this task?")) {
            return;
        }

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        displayTasks();

    }

    // EDIT TASK

    function editTask(id) {

        const task = tasks.find(task => task.id === id);

        if (!task) return;

        const newName = prompt("Enter new task name:", task.name);

        if (newName && newName.trim()) {

            task.name = newName.trim();

            saveTasks();

            displayTasks();

        }

    }

    // LOGOUT

    function logout() {

        sessionStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    }

    // FORM SUBMISSION

    document.getElementById("taskForm").addEventListener(
        "submit",
        addTask
        console.log("TASK FORM CONNECTED SUCCESSFULLY");
    );

    // SHOW SAVED TASKS WHEN PAGE OPENS

    displayTasks();

}


