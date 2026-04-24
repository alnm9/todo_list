import { projectItemsArray } from "./objectArrays.js";

const content = document.querySelector(".content");
const projectList = document.querySelector("#projectList");


function renderProjects() {
    while (projectList.hasChildNodes()) {
        projectList.removeChild(projectList.firstChild);
    }

    for (const item of projectItemsArray) {
        const div = document.createElement("div");
        const para = document.createElement("p");
        const btn = document.createElement("button");
        btn.textContent = "Delete"
        para.textContent = item.title;
        div.dataset.id = item.id;
        div.classList = "projectDiv";

        div.append(para, btn);
        projectList.append(div);
    }
}


function renderContainer(id) {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }
    for (const item of projectItemsArray) {
        if (item.id == id) {
            content.dataset.id = id;
            const prTitle = document.createElement("h1");
            const prDescription = document.createElement("h2");
            const todosDiv = document.createElement("div");
            const addBtn = document.createElement("button");

            addBtn.textContent = "Add a todo";
            addBtn.classList = "addTodoBtn";
            todosDiv.classList = "todosDiv";
            prTitle.textContent = item.title;
            prDescription.textContent = item.description;


            content.append(prTitle, prDescription, addBtn, todosDiv);
        }
    }
}


function renderTodos(id) {
    const todosDiv = content.querySelector(".todosDiv");
    while (todosDiv.hasChildNodes()) {
        todosDiv.removeChild(todosDiv.firstChild);
    }


    for (const project of projectItemsArray) {
        if (project.id == id) {
            for (const todo of project.items) {

                const todoContainer = document.createElement("div");
                todoContainer.dataset.id = todo.id;

                const checkBox = document.createElement("input");
                checkBox.type = "checkbox";
                checkBox.classList = "statusBox";

                if (todo.completed == "yes") {
                    checkBox.checked = true;
                    todoContainer.classList = "todoContainer" + " " + "completed";

                } else {
                    checkBox.checked = false;
                    todoContainer.classList = "todoContainer";
                }


                const changeBtn = document.createElement("button");
                changeBtn.textContent = "Change Info";
                changeBtn.classList = "changeBtn";

                const deleteBtn = document.createElement("button");
                deleteBtn.textContent = "Delete Todo";
                deleteBtn.classList = "deleteBtn";

                const todoInfoDiv = document.createElement("div");
                todoInfoDiv.classList = "todoInfoDiv" + " " + todo.priority;

                const info1 = document.createElement("p");
                info1.classList = "todoInfo1";
                info1.textContent = todo.description;

                const info2 = document.createElement("div");
                info2.classList = "todoInfo2";


                const dueDate = document.createElement("p");
                dueDate.textContent = todo.dueDate;
                dueDate.classList = "dateInfo"

                const prioText = document.createElement("p");
                prioText.textContent = todo.priority;
                prioText.classList = prioText.textContent;



                info2.append(dueDate, prioText);
                todoInfoDiv.append(info1, info2);
                todoContainer.append(checkBox, todoInfoDiv, changeBtn, deleteBtn);
                todosDiv.append(todoContainer);

            }
        }
    }
}



export { renderProjects, renderContainer, renderTodos }