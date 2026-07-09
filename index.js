let tasks = [];
let id = 1;


// To Add Task
function addTask(taskName) {

    let task = {
        id: id,
        name: taskName,
        completed: false
    };

    tasks.push(task);
    id++;

    console.log("Task Added Successfully");
}


// To Get All Tasks 
function getTask() {

    console.log("All Tasks:");

    tasks.forEach(function(task) {

        console.log(
            task.id + ". " + task.name + 
            " - " + (task.completed ? "Completed" : "Pending")
        );

    });
}


// To Complete the Task 
function completeTask(taskId) {

    let task = tasks.find(function(task) {
        return task.id === taskId;
    });


    if(task) {
        task.completed = true;
        console.log("Task Completed:", task.name);
    }
    else {
        console.log("Task Not Found");
    }
}


// Delete Task
function deleteTask(taskId) {

    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    console.log("Task Deleted");
}



// Testing

addTask("i have Learned js fundamntals");
addTask("i will learn js advance");



getTask();


completeTask(2);


getTask();


deleteTask(1);


getTask();