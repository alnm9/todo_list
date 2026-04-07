class TodoItem {
    constructor(description, dueDate, priority) {
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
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



const todoItemsArray = [

];




function addNewProject(title, description) {
    const newItem = new ProjectItem(title, description);
    projectItemsArray.push(newItem);
    console.log("Added new project!", projectItemsArray);
}

function deleteProject(id) {

    console.log(`Deleting project...`);
    let projectIndex = projectItemsArray.findIndex(project => project.id == id);
    projectItemsArray.splice(projectIndex, 1);
    console.log(projectItemsArray);

}


function addNewTodo(id, description, dueDate, priority) {

    const project = projectItemsArray.find(item => item.id == id);
    const newTodo = new TodoItem(description, dueDate, priority);
    (project.items).push(newTodo);
    console.log(`Added new todo to ${project.title} project!`, project.items);

}



function deleteTodo(projectId, todoId) {

    console.log("Todo about to be deleted...");
    const project = projectItemsArray.find(item => item.id == projectId);
    let todoIndex = (project.items).findIndex(todo => todo.id == todoId);
    (project.items).splice(todoIndex, 1);

}

export { addNewProject, projectItemsArray, addNewTodo, todoItemsArray, deleteProject, deleteTodo }