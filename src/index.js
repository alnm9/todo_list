import "./styles.css";
import { addNewProject, addNewTodo, projectItemsArray, deleteProject } from "./objectArrays.js";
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


content.addEventListener("click", (e) => {
    if (e.target.closest("button")) {
        todoDialog.showModal();
    }
})

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const itemID = content.dataset.id;
    addNewTodo(itemID, todoDescription.value, todoDate.value, todoPrio.value);
    renderTodos(itemID);
    todoDialog.close();
})

projectBtn.addEventListener("click", () => {
    prDialog.showModal();
})

prForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addNewProject(prTitleInput.value, prDescriptionInput.value);
    renderNewProject();
    prDialog.close();
})

projectList.addEventListener("click", (e) => {
    if (e.target.closest("p")) {
        const itemID = e.target.closest("div").dataset.id;
        renderContainer(itemID);
        renderTodos(itemID);
    }

    if (e.target.closest("button")) {
        const itemId = e.target.closest("div").dataset.id;
        deleteProject(itemId);
        renderNewProject();
    }
})


function renderNewProject() {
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



