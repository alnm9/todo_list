import { projectItemsArray } from "./objectArrays.js";

const content = document.querySelector(".content");

function renderContainer(id) {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }
    for (const item of projectItemsArray) {
        if (item.id == id) {
            content.dataset.id = id;
            const prContainer = document.createElement("div");
            const prTitle = document.createElement("h1");
            const prDescription = document.createElement("h2");
            const todosDiv = document.createElement("div");
            const addBtn = document.createElement("button");

            addBtn.textContent = "Add a todo";
            addBtn.classList = "addTodoBtn";
            todosDiv.classList = "todosDiv";
            prTitle.textContent = item.title;
            prDescription.textContent = item.description;


            prContainer.append(prTitle, prDescription, addBtn, todosDiv);
            content.append(prContainer);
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
                const todoDesc = document.createElement("p");
                todoDesc.textContent = todo.description;
                todosDiv.append(todoDesc);
            }
        }
    }
}



export { renderContainer, renderTodos }