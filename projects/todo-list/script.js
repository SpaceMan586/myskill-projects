var addButton = document.getElementById("add-button");
addButton.addEventListener("click", addToDoItem);

var toDoEntryBox = document.getElementById("todo-entry-box");
var daySelect = document.getElementById("day-select");

var todoListContainer = document.getElementById("todo-list-container");

function newToDoItem(itemText, completed, day) {
  var toDoItem = document.createElement("li");
  var toDoText = document.createTextNode(itemText);
  toDoItem.appendChild(toDoText);

  if (completed) {
    toDoItem.classList.add("completed");
  }

  var dayList = todoListContainer.querySelector("#" + day);
  dayList.appendChild(toDoItem);

  toDoItem.addEventListener("dblclick", toggleToDoItemState);
}

function addToDoItem(event) {
    event.preventDefault(); // prevent the page from refreshing
    var itemText = toDoEntryBox.value;
    var day = daySelect.value;
    var dayList = todoListContainer.querySelector("#" + day);
    var existingItems = dayList.children;
    newToDoItem(itemText, false, day);
    toDoEntryBox.value = "";
  }

function toggleToDoItemState() {
  if (this.classList.contains("completed")) {
    this.classList.remove("completed");
  } else {
    this.classList.add("completed");
  }
}

function clearCompletedToDoItems() {
  var completedItems = todoListContainer.getElementsByClassName("completed");

  while (completedItems.length > 0) {
    completedItems.item(0).remove();
  }
}

function emptyList() {
  var days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

  for (var i = 0; i < days.length; i++) {
    var dayList = todoListContainer.querySelector("#" + days[i]);
    var toDoItems = dayList.children;

    while (toDoItems.length > 0) {
      toDoItems.item(0).remove();
    }
  }
}

var toDoForm = document.getElementById("todo-form");
toDoForm.addEventListener("submit", addToDoItem);

var myArray = JSON.parse(localStorage.getItem('myArray')) || [];
myArray.push("something to store");
myArray.push("something else to store");
localStorage.setItem('myArray', JSON.stringify(myArray));
// alert(myArray[0]);

var toDoInfo = {
  "task": "Thing I need to do",
  "completed": false,
  "day": "monday"
};