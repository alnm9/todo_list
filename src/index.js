import "./styles.css";
import { addNewProject, addNewTodo, projectItemsArray, changeTodoStatus, deleteProject, deleteTodo } from "./objectArrays.js";
import { renderNewProject, renderContainer, renderTodos } from "./projectContainer.js";
import { renderTodayContainer } from "./todayContainer.js";
import { renderCompletedTodos } from "./completedContainer.js";
import { renderUpcomingContainer } from "./upcomingContainer.js";


const content = document.querySelector(".content");

const projectBtn = document.querySelector("#addProjectBtn");
const projectList = document.querySelector("#projectList");
const projectForm = document.querySelector("#projectForm");
const projectDialog = document.querySelector("#projectDialog");
const todoDialog = document.querySelector("#todoDialog");
const todoForm = document.querySelector("#todoForm");
const closeBtns = document.querySelectorAll(".closeBtn");

const todayText = document.querySelector("#todayText");
const upcomingText = document.querySelector("#upcomingText");
const completedText = document.querySelector("#completedText");



content.addEventListener("click", (e) => {
    const projectId = content.dataset.id;

    if (e.target.closest(".addTodoBtn")) {
        todoDialog.showModal();
        console.log(priority.value);
    };

    if (e.target.closest(".todoContainer > button")) {
        const todoId = e.target.closest(".todoContainer").dataset.id;
        deleteTodo(projectId, todoId);
        renderTodos(projectId);
    }

    if (e.target.closest(".todoContainer > .statusBox")) {
        const statusBox = e.target.closest(".statusBox");
        if (statusBox.checked) {
            const todoId = e.target.closest(".todoContainer").dataset.id;
            changeTodoStatus(projectId, todoId);
            renderTodos(projectId);
        }
    }
});

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const description = document.querySelector("#todoDescription").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;

    const itemID = content.dataset.id;

    addNewTodo(itemID, description, dueDate, priority);
    renderTodos(itemID);
    todoDialog.close();
});


projectBtn.addEventListener("click", () => {
    projectDialog.showModal();
})

projectForm.addEventListener("submit", (e) => {
    const title = document.querySelector("#projectTitle").value;
    const description = document.querySelector("#projectDescription").value;

    e.preventDefault();
    addNewProject(title, description);
    renderNewProject();
    projectDialog.close();
});




closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        todoDialog.close();
        projectDialog.close();
    })
});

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
});

todayText.addEventListener("click", () => {
    renderTodayContainer();
})

upcomingText.addEventListener("click", () => {
    renderUpcomingContainer();
})

completedText.addEventListener("click", () => {
    renderCompletedTodos();
})






