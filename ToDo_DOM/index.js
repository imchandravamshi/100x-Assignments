const addBtn  = document.getElementById("addbtn");
const input = document.getElementById("field");
const parent = document.getElementById("taskContent");


const mainDiv = document.createElement("div");
const newDiv = document.createElement("div");
const editButton = document.createElement("button");
const deleteButton = document.createElement("button");



let count = 0;
let todos = [];

function addTask() {
  if (input.value.trim() === "") {
    alert("Please enter a task");
    return;
  }
  todos.push({
    todoId: "todo-input" + count,
    title: input.value,
    editId: "edit-" + count,
    deleteId: "delete-" + count,
    isEditing: false,
    isCompleted: false,
  });
  count++;
  newfunction();
  renderTodos(todos);
  
}



function newfunction() {
  const Task = document.getElementById("field").value;
  if (Task === "") {
    alert("Please enter a task.");
    return;
  }
  
  
  mainDiv.appendChild(newDiv);
  mainDiv.appendChild(editButton);
  mainDiv.appendChild(deleteButton);
  document.getElementById("taskList").appendChild(mainDiv);
  input.value = "";

}
