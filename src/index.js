import "./styles.css";
import { addNewProject, addNewTodo, projectItemsArray, deleteProject, deleteTodo } from "./objectArrays.js";
import { renderNewProject, renderContainer, renderTodos } from "./projectContainer.js";
import { renderTodayContainer } from "./todayContainer.js";


// import { format } from "date-fns";



const projectBtn = document.querySelector("#addProjectBtn");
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
const closeBtns = document.querySelectorAll(".closeBtn");
const todayText = document.querySelector("#todayText");


content.addEventListener("click", (e) => {
    if (e.target.closest(".addTodoBtn")) {
        todoDialog.showModal();
    };
    if (e.target.closest(".todoContainer > button")) {
        const projectId = content.dataset.id;
        const todoId = e.target.closest(".todoContainer").dataset.id;
        deleteTodo(projectId, todoId);
        renderTodos(projectId);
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


closeBtns.forEach((btn => {
    btn.addEventListener("click", () => {
        todoDialog.close();
        prDialog.close();
    })
}))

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

        //clear content area if the deleted item is rendered on content
        if (itemId == content.dataset.id) {
            while (content.hasChildNodes()) {
                content.removeChild(content.firstChild);
            }
        }
    }
})

todayText.addEventListener("click", () => {
    renderTodayContainer();
})





