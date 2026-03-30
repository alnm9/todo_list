import "./styles.css";
import { addNewProject, projectItemsArray } from "./objectArrays.js"

const projectBtn = document.querySelector("#addProject");
const projectList = document.querySelector("#projectList");
const prForm = document.querySelector("#projectForm");
const prDialog = document.querySelector("#projectDialog");
const prTitleInput = document.querySelector("#projectTitle");
const prDescriptionInput = document.querySelector("#projectDescription");

projectBtn.addEventListener("click", () => {
    prDialog.showModal();
})

prForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addProjectToArray();
    renderNewProject();
    prDialog.close();
})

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
        projectList.append(para);
    }
}



