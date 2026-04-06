import "./styles.css";
import { addNewProject, addNewTodo, projectItemsArray } from "./objectArrays.js";
import { renderContainer, renderTodos } from "./projectContainer.js";

const projectBtn = document.querySelector("#addProject");
const projectList = document.querySelector("#projectList");
const prForm = document.querySelector("#projectForm");
const prDialog = document.querySelector("#projectDialog");
const prTitleInput = document.querySelector("#projectTitle");
const prDescriptionInput = document.querySelector("#projectDescription");
const content = document.querySelector(".content");
const todoDialog = document.querySelector("#todoDialog");
const todoForm = document.querySelector("#todoForm");
const todoDescription = document.querySelector("#todoDescription");
const todoDate = document.querySelector("#dueDate");
const todoPrio = document.querySelector("#priority");
// const addTodoBtn = content.querySelector(".addTodoBtn");


content.addEventListener("click", (e) => {
    if (e.target.closest("button")) {
        todoDialog.showModal();
        // todoDialog.dataset.id = content.dataset.id;
    }
})

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const itemID = content.dataset.id;
    addTodoToProject(itemID);
    renderTodos(itemID);
    todoDialog.close();
})

projectBtn.addEventListener("click", () => {
    prDialog.showModal();
})

prForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addProjectToArray();
    renderNewProject();
    prDialog.close();
})

projectList.addEventListener("click", (e) => {
    if (e.target.closest("p")) {
        const itemID = e.target.closest("p").dataset.id;
        renderContainer(itemID);
        renderTodos(itemID);

    }
})



function addTodoToProject(id) {
    for (const project of projectItemsArray) {
        if (project.id == id) {
            (project.items).push(addNewTodo(todoDescription.value, todoDate.value, todoPrio.value));
        }
    }
}


function addProjectToArray() {
    addNewProject(prTitleInput.value, prDescriptionInput.value);
}

function renderNewProject() {
    while (projectList.hasChildNodes()) {
        projectList.removeChild(projectList.firstChild);
    }

    for (const item of projectItemsArray) {
        const para = document.createElement("p");
        para.textContent = item.title;
        para.dataset.id = item.id;
        projectList.append(para);
    }
}



