class TodoItem {
    constructor(description, priority, dueDate, projectName) {
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        // this.listFamily = listFamily;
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
    //array.items []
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
    console.log(newItem);
    projectItemsArray.push(newItem);
    console.log(projectItemsArray);
}

export { addNewProject, projectItemsArray }