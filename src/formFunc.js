import { getTodoInfo } from "./objectArrays.js"
import { format } from "date-fns";

function clearProjectForm() {
    const title = document.querySelector("#projectTitle");
    const description = document.querySelector("#projectDescription");

    title.value = "";
    description.value = "";
}

function clearTodoForm() {
    const description = document.querySelector("#todoDescription");
    const dueDate = document.querySelector("#dueDate");
    const priority = document.querySelector("#priority");

    description.value = "";
    priority.value = "low";
    dueDate.value = "yyyy-MM-dd";
}

function renderEditForm(id) {
    const todoInfo = getTodoInfo(id);
    const description = document.querySelector("#todoDescription");
    const dueDate = document.querySelector("#dueDate");
    const priority = document.querySelector("#priority");

    description.value = todoInfo.description;
    dueDate.value = format(todoInfo.dueDate, "yyyy-MM-dd");
    priority.value = todoInfo.priority;

}

export { clearProjectForm, clearTodoForm, renderEditForm }