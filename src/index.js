import "./styles.css";
import {
    addNewProject, addNewTodo, projectItemsArray, changeTodoStatus,
    changeTodoInfo, deleteProject, deleteTodo
} from "./objectArrays.js";
import { renderProjects, renderContainer, renderTodos } from "./projectContainer.js";
import { renderTodayContainer } from "./todayContainer.js";
import { renderUpcomingContainer } from "./upcomingContainer.js";
import { renderOverdueContainer } from "./overdueContainer.js";
import { clearProjectForm, clearTodoForm, renderEditForm } from "./formFunc.js";


const content = document.querySelector(".content");

const projectBtn = document.querySelector("#addProjectBtn");
const projectList = document.querySelector("#projectList");
const projectForm = document.querySelector("#projectForm");
const projectDialog = document.querySelector("#projectDialog");
const todoDialog = document.querySelector("#todoDialog");
const todoForm = document.querySelector("#todoForm");
const todoH2 = document.querySelector("#todoForm h2");
const closeBtns = document.querySelectorAll(".closeBtn");

const todayBtn = document.querySelector("#todayBtn");
const upcomingBtn = document.querySelector("#upcomingBtn");
const overdueBtn = document.querySelector("#overdueBtn");



renderTodayContainer();
renderProjects();


todayBtn.addEventListener("click", () => {
    renderTodayContainer();
});

upcomingBtn.addEventListener("click", () => {
    renderUpcomingContainer();
});

overdueBtn.addEventListener("click", () => {
    renderOverdueContainer();
})


projectBtn.addEventListener("click", () => {
    projectDialog.showModal();
})

projectForm.addEventListener("submit", (e) => {
    const title = document.querySelector("#projectTitle").value;
    const description = document.querySelector("#projectDescription").value;

    e.preventDefault();
    addNewProject(title, description);
    renderProjects();
    projectDialog.close();
    clearProjectForm();
});


projectList.addEventListener("click", (e) => {
    if (e.target.closest(".projectTextBtn")) {
        const itemID = e.target.closest("div").dataset.id;
        renderContainer(itemID);
        renderTodos(itemID);
    }

    if (e.target.closest(".deleteProjectBtn")) {
        const itemId = e.target.closest("div").dataset.id;
        deleteProject(itemId);
        renderProjects();

        if (itemId == content.dataset.id) {
            while (content.hasChildNodes()) {
                content.removeChild(content.firstChild);
            }
        }
    }
});


content.addEventListener("click", (e) => {
    const projectId = content.dataset.id;


    if (e.target.closest(".addTodoBtn")) {
        todoDialog.removeAttribute("data-id");
        todoH2.textContent = "Add a new Todo!";
        todoDialog.showModal();
        todoDialog.dataset.editMode = "no";

    };


    if (e.target.closest(".changeBtn")) {
        const todoId = e.target.closest(".todoContainer").dataset.id;
        todoH2.textContent = "Edit Todo";
        todoDialog.showModal();
        renderEditForm(todoId);
        todoDialog.dataset.id = todoId;
        todoDialog.dataset.editMode = "yes";

    }


    if (e.target.closest(".deleteBtn")) {
        const todoId = e.target.closest(".todoContainer").dataset.id;
        deleteTodo(projectId, todoId);
        renderTodos(projectId);
    }


    if (e.target.closest(".statusBox")) {

        const todoId = e.target.closest(".todoContainer").dataset.id;
        changeTodoStatus(projectId, todoId);
        renderTodos(projectId);

    }
});

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const description = document.querySelector("#todoDescription").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;
    const projectID = content.dataset.id;

    if (todoDialog.dataset.editMode == "no" && !todoDialog.dataset.id) {
        addNewTodo(projectID, description, dueDate, priority);

    } else if (todoDialog.dataset.editMode == "yes" && todoDialog.dataset.id) {
        const todoID = todoDialog.dataset.id;
        changeTodoInfo(projectID, todoID, description, dueDate, priority);
    }

    renderTodos(projectID);
    clearTodoForm();
    todoDialog.close();

});


closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        todoDialog.close();
        projectDialog.close();
        clearTodoForm();
        clearProjectForm();
    })
});
