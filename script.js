const addInput = document.querySelector(".add-input");
const addBtn = document.querySelector(".add-btn");
const listItems = document.querySelector(".list-items");

let inputVal = "";
let todoList = [];

window.onload = () => {
  if (!localStorage.getItem("todoList"))
    localStorage.setItem("todoList", JSON.stringify(todoList));
  todoList = JSON.parse(localStorage.getItem("todoList"));
  renderTodo();
};
function renderWelcomeMessage() {
  const el = document.createElement("div");
  el.classList.add("welcome");
  el.innerHTML = `
    <h2 class="welcome-heading">Welcome! Back</h2>
    <p class="desc">your todos appears here</p>
  `;
  listItems.appendChild(el);
}
const renderTodo = () => {
  listItems.innerHTML = "";
  if (todoList.length == 0) renderWelcomeMessage();
  todoList.map((todo) => {
    const item = document.createElement("div");
    item.classList.add("item");
    if (todo.completed) item.classList.add("completed");
    item.id = todo.id;
    item.innerHTML = `
    <div class="left">
      <input type="checkbox" class="item-checkbox" ${
        todo.completed ? "checked" : ""
      } >
      <label for="1">${todo.todo}</label>
    </div>
    <div class="right" >
      <button class="delete"><img src="./assets/delete.png" alt="delete"></button>
    </div>
    </div>
  `;
    listItems.appendChild(item);
  });
  const deleteBtns = document.querySelectorAll(".delete");
  deleteBtns.forEach((deleteBtn) => {
    deleteBtn.addEventListener("click", () => {
      handleDelete(deleteBtn.parentElement.parentElement.id);
    });
  });

  // mark completed eventlisten
  const left = document.querySelectorAll(".left");

  left.forEach((el) => {
    el.addEventListener("click", () => {
      handleCompleted(el.parentElement.id);
    });
  });
};

const handleCompleted = (id) => {
  todoList.forEach((todo) => {
    if (todo.id == id) {
      todo.completed = !todo.completed;
    }
  });
  localStorage.setItem("todoList", JSON.stringify(todoList));
  renderTodo();
};
const handleDelete = (id) => {
  todoList = todoList.filter((todo) => todo.id != id);
  localStorage.setItem("todoList", JSON.stringify(todoList));
  renderTodo();
};

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  inputVal = addInput.value;
  addInput.value = "";
  if (!inputVal) return;
  const currTodo = {
    todo: inputVal,
    id: Date.now(),
    completed: false,
  };
  todoList.reverse();

  todoList.push(currTodo);
  todoList.reverse();
  localStorage.setItem("todoList", JSON.stringify(todoList));
  renderTodo();
});
