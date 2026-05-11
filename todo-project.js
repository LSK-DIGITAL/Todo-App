let todo = JSON.parse(localStorage.getItem("save")) || [];
let userInput = document.querySelector(".js-userInput");
let add = document.querySelector(".js-addTodo");
let showInput = document.querySelector(".js-showInput");
let numberOfTask = document.querySelector(".js-numberOfTask");
let clearAll = document.querySelector(".js-clearAll");
const lists = document.querySelectorAll(".list");
const pendingBtn = document.querySelector(".js-pending");
const doneBtn = document.querySelector(".js-done");
const allBtn = document.querySelector(".all");

render();

let addToDo = () => {
  if (userInput.value !== "") {
    todo.unshift({ name: userInput.value, completed: false });
    localStorage.setItem("save", JSON.stringify(todo));
    render();
  }
  userInput.value = "";
};

add.addEventListener("click", addToDo);

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addToDo();
  }
});

let clearAllData = () => {
  localStorage.removeItem("save");
  window.location.href = "index.html";
};

clearAll.addEventListener("click", clearAllData);
let taskDone = "";
function render() {
  let list = "";

  todo.forEach((value, index) => {
    let html = ` <p class="list js-checkboxId-${index}" >
                <input type="checkbox"  class="checkbox" 
                data-checkboxId="checkboxId-${index}"
                />
                ${value.name}
                <i class="fas fa-trash" 
                onclick="
                todo.splice(${index} , 1)
                localStorage.setItem('save' ,  JSON.stringify(todo))
                render()"></i>
                </p>`;
    list += html;
  });

            localStorage.setItem("save", JSON.stringify(todo));
            numberOfTask.innerHTML = `${todo.length} tasks`;

  if (todo.length === 0) {
            showInput.innerHTML = `<div class="js-empty-state">
                            <i class="fas fa-clipboard-list empty-icon"></i>
                            <p>No tasks yet</p>
                            <small>Add a task to begin</small>
                            </div>`;

            allBtn.addEventListener("click", () => {
            showInput.innerHTML = `<div class="js-empty-state">
                            <i class="fas fa-clipboard-list empty-icon"></i>
                            <p>No tasks yet</p>
                            <small>Add a task to begin</small>
                            </div>`;
            });
        } 
        
    else {
        showInput.innerHTML = list;
        allBtn.addEventListener("click", () => {
        showInput.innerHTML = list;
        toggleCheckbox();
    });
  }
}

function toggleCheckbox() {
    const checkboxes = document.querySelectorAll(".checkbox");
    checkboxes.forEach((checkbox, index) => {
    const checkboxParent = document.querySelector(
        `.js-${checkbox.dataset.checkboxid}`,
        );

    checkbox.addEventListener("click", () => {
      checkboxParent.classList.toggle("taskdone");
      if (checkboxParent.classList.contains("taskdone")) {
        todo[index].completed = true;
        localStorage.setItem("save", JSON.stringify(todo));
      } else {
        todo[index].completed = false;
        localStorage.setItem("save", JSON.stringify(todo));
      }
    });

    if (todo[index].completed === true) {
      checkboxParent.classList.add("taskdone");
    }
  });
}

        toggleCheckbox();
        pendingTask();
        doneTask();
        filterBtnColor();

    function pendingTask() {
        pendingBtn.addEventListener("click", () => {
            let undoneTask = "";
            const pendingTasks = todo.filter((task) => {
                            if (task.completed === false) {
                                return task;
                    }
                    });

    pendingTasks.forEach((pendingTask) => {
      undoneTask += ` <p class="doneList"> ${pendingTask.name} 
                      <i class="fas fa-clock"></i>
                     `;
    });

    if (pendingTasks.length === 0) {
      showInput.innerHTML = `<div class="js-empty-state">

                      <i class="fas fa-clipboard-list empty-icon"></i>
                      <p>No Pending Task.</p>

                      <small>Add a task to begin</small>

                      </div>`;
    } else {
      showInput.innerHTML = undoneTask;
    }
  });
}

    function doneTask() {
      doneBtn.addEventListener("click", () => {
        let doneTask = "";
        const doneTasks = todo.filter((task) => {
                        if (task.completed === true) {
                            return task;
                        }
                        });

    doneTasks.forEach((Task) => {
      doneTask += ` <p class="doneList"> ${Task.name} 
                    <i class="fas fa-check"></i></p>
                   `;
    });

    if (doneTasks.length === 0) {
      showInput.innerHTML = `<div class="js-empty-state">
                              <i class="fas fa-clipboard-list empty-icon"></i>
                              <p>No Completed Task.</p>
                              <small>Add a task to begin</small>
                              </div>`;
    } else {
      showInput.innerHTML = doneTask;
    }
  });
}

        function filterBtnColor() {
            allBtn.classList.add("activeBtn");

            allBtn.addEventListener("click", () => {

            allBtn.classList.add("activeBtn");

            pendingBtn.classList.remove("activeBtn");

            doneBtn.classList.remove("activeBtn");
        });

            pendingBtn.addEventListener("click", () => {

            pendingBtn.classList.add("activeBtn");

            doneBtn.classList.remove("activeBtn");

            allBtn.classList.remove("activeBtn");
        });

            doneBtn.addEventListener("click", () => {

            doneBtn.classList.add("activeBtn");

            pendingBtn.classList.remove("activeBtn");
            
            allBtn.classList.remove("activeBtn");
        });
        }
