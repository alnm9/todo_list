import { format, isToday, isFuture } from "date-fns";

class TodoItem {
    constructor(description, dueDate, priority) {
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.completed = "no";
        this.id = crypto.randomUUID();
    }
}

class ProjectItem {
    constructor(title, description) {
        this.title = title;
        this.description = description;
        this.items = new Array();
        this.id = crypto.randomUUID();
    }
}



const projectItemsArray = [

];



function addNewProject(title, description) {
    const newItem = new ProjectItem(title, description);
    if (title !== "" && description !== "") {
        projectItemsArray.push(newItem);
        console.log("Added new project!", projectItemsArray);
    }
}


function deleteProject(id) {

    console.log(`Deleting project...`);
    let projectIndex = projectItemsArray.findIndex(project => project.id == id);
    projectItemsArray.splice(projectIndex, 1);
    console.log(projectItemsArray);

}


function addNewTodo(id, description, dueDate, priority) {
    dueDate = format(new Date(dueDate), "d MMM yyyy");

    const project = projectItemsArray.find(item => item.id == id);
    const newTodo = new TodoItem(description, dueDate, priority);

    if (description !== "") {
        (project.items).push(newTodo);
        console.log(`Added new todo to ${project.title} project!`, project.items);
    }
}


function changeTodoStatus(projectId, todoId) {
    const project = projectItemsArray.find(item => item.id == projectId);
    const todo = (project.items).find(item => item.id == todoId);
    todo.completed = "yes";
}


function deleteTodo(projectId, todoId) {

    console.log("Todo about to be deleted...");
    const project = projectItemsArray.find(item => item.id == projectId);
    let todoIndex = (project.items).findIndex(todo => todo.id == todoId);
    (project.items).splice(todoIndex, 1);

}


function allTodayTodos() { // change name
    const today = [];
    for (const project of projectItemsArray) {
        for (const todo of project.items) {

            let todoDate = new Date(todo.dueDate);
            if (isToday(todoDate) && todo.completed == "no") {
                today.push(todo);
            }

        }
    }
    return today;
}


function showUpcomingTodos() {
    const upcoming = [];
    for (const project of projectItemsArray) {
        for (const todo of project.items) {
            let todoDate = new Date(todo.dueDate);
            if (isFuture(todoDate) && todo.completed == "no") {
                upcoming.push(todo);
            }
        }
    }
    return upcoming;
}


function getTodoInfo(id) {
    let projectFamily = "";
    let description;
    let dueDate;
    let priority;


    for (const project of projectItemsArray) {
        for (const todo of project.items) {
            if (todo.id == id) {
                projectFamily = project.title;
                description = todo.description;
                dueDate = todo.dueDate;
                priority = todo.priority;
            }

        }
    }

    return { projectFamily, description, dueDate, priority };
}

function getTodoFamily(id) {

    let projectFamily = "";

    for (const project of projectItemsArray) {
        for (const todo of project.items) {
            if (todo.id == id) {
                projectFamily = project.title;
            }

        }
    }
    return projectFamily;
}

function changeTodoInfo(projectId, todoId, description, dueDate, priority) {
    dueDate = format(new Date(dueDate), "d MMM yyyy");

    const project = projectItemsArray.find(item => item.id == projectId);
    const todoIndex = (project.items).findIndex(todo => todo.id == todoId);
    (project.items)[todoIndex].description = description;
    (project.items)[todoIndex].dueDate = dueDate;
    (project.items)[todoIndex].priority = priority;
}


export {
    addNewProject, projectItemsArray, addNewTodo, deleteProject,
    deleteTodo, changeTodoStatus, allTodayTodos, showUpcomingTodos,
    getTodoFamily, changeTodoInfo, getTodoInfo
}