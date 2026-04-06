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
    // title:
    //description:
    //array.items [] ----- look into `references` for todos so maybe only one of the arrays 'contains' them, the other just references them?
    //id:
];



const todoItemsArray = [
    // {
    //     description:
    //     dueDate:
    //     priority:
    //     id
    // }
];




function addNewProject(title, description) {
    const newItem = new ProjectItem(title, description);
    projectItemsArray.push(newItem);
    console.log(projectItemsArray);
}



function addNewTodo(description, dueDate, priority) {
    const newTodo = new TodoItem(description, dueDate, priority);
    todoItemsArray.push(newTodo);
    return newTodo;
}

function deleteTodo() { }

export { addNewProject, projectItemsArray, addNewTodo, todoItemsArray }