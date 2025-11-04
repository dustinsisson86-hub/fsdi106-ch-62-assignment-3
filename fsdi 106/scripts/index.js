// Your unique identifier
const CURRENT_USER = "Dustin Sisson"; // Change this to your actual name or ID
// Server configuration
const SERVER_URL = "https://106api-b0bnggbsgnezbzcz.westus3-01.azurewebsites.net/api/tasks";

//Array to store all tasks
let tasks = [];
// Function to get all tasks from server
function getAllTasks() {
  $.ajax({
    url: SERVER_URL,
    type: "GET",
    success: function(response) {
      console.log("Tasks loaded from server:", response);
      $("#list .pending-task").empty();
      tasks = [];
      
      response.forEach(taskData => {
        // ← NEW: Check if task belongs to current user
        if (taskData.createdBy === CURRENT_USER) {
          let task = new Task(
            taskData.title,
            taskData.description,
            taskData.color,
            taskData.date,
            taskData.status,
            taskData.budget,
            taskData.createdBy  // ← NEW: Pass createdBy to constructor
          );
          task.id = taskData._id || taskData.id;
          tasks.push(task);
          displayTask(task);
        }  // ← NEW: Closing bracket for if statement
      });
      console.log(`Loaded ${tasks.length} tasks for ${CURRENT_USER}`);  // ← NEW: Log how many tasks loaded
    },
    error: function(error) {
      console.error("Error loading tasks:", error);
      alert("Could not load tasks from server");
    }
  });
}

// Function to save task to server
function saveTaskToServer(task) {
  $.ajax({
    url: SERVER_URL,
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(task),
    success: function(response) {
      console.log("Task saved to server:", response);
      task.id = response._id || response.id;
    },
    error: function(error) {
      console.error("Error saving task:", error);
      alert("Could not save task to server");
    }
  });
}
// Function to delete task from server
function deleteTaskFromServer(taskId) {
  $.ajax({
    url: `${SERVER_URL}/${taskId}`,
    type: "DELETE",
    success: function(response) {
      console.log("Task deleted from server:", response);
    },
    error: function(error) {
      console.error("Error deleting task:", error);
    }
  });
}
//function to read form and values and create a task object
function readContent(){
    //Gets values from the form inputs
  let title = $("#txtTitle").val().trim();
  let desc = $("#txtDescription").val().trim();
  let color = $("#selColor").val();
  let date = $("#selDate").val();
  let status = $("#selStatus").val();
  let budget = $("#numBudget").val();
  
 
//validates required fields
  if (!title || !desc || !date || !budget) {
    alert("Please fill out all of the required fields.");
    return;
  }

  //Creates new task object
  let task = new Task(title, desc, color, date, status, budget, CURRENT_USER);

  saveTaskToServer(task); 
tasks.push(task);       

  //Displays task on the screen
  displayTask(task);
  //Clears the form after saving
  $("#txtTitle").val("");
  $("#txtDescription").val("");
  $("#selColor").val("#000000");
  $("#selDate").val("");
  $("#selStatus").val("New");
  $("#numBudget").val("");
}

function displayTask(task) {
    let card = `
    <div class="card m-2 border-start border-5" style="border-color:${task.color};" data-id="${task.id}">
      <div class="card-body">
        <h5 class="card-title">${task.title}
          <button class="btn btn-sm btn-danger float-end delete-btn" data-id="${task.id}">Delete</button>
        </h5>
        <p class="card-text">${task.description}</p>
        <p><strong>Status:</strong> ${task.status}</p>
        <p><strong>Date:</strong> ${task.date}</p>
        <p><strong>Budget:</strong> $${task.budget}</p>
      </div>
    </div>
  `;
  $("#list .pending-task").append(card);
}

// Function to delete a task
function deleteTask(taskId) {
  deleteTaskFromServer(taskId);
  tasks = tasks.filter(task => task.id !== taskId);
  $(`.card[data-id="${taskId}"]`).remove();
}

function init(){
    console.log("App initialized");
    getAllTasks();
    $("#btnSave").click(readContent);
    
    $("#list").on("click", ".delete-btn", function() {
        let taskId = $(this).data("id");
        deleteTask(taskId);
    });
}

//run init when the page loads
window.onload = init;