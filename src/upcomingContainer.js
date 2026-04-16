import { projectItemsArray, showUpcomingTodos, getTodoFamily } from './objectArrays.js';

const content = document.querySelector(".content");

function renderUpcomingContainer() {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }

    const upcomingArray = showUpcomingTodos();

    const h1 = document.createElement("h1");
    h1.textContent = "All upcoming Todos";

    const upcomingTodos = document.createElement("div")
    upcomingTodos.classList = "upcomingTodos";

    if (upcomingArray.length == 0) {
        upcomingTodos.textContent = "Looks like there are no upcoming todos!";
        content.append(h1, upcomingTodos);
    } else {

        for (const todo of upcomingArray) {
            const todoContainer = document.createElement("div");
            todoContainer.classList = "todoInfoDiv" + " " + todo.priority;

            const info1 = document.createElement("p");
            info1.textContent = todo.description;
            info1.classList = "todoInfo1";


            const info2 = document.createElement("div");
            info2.classList = "todoInfo2";


            const dueDate = document.createElement("p");
            dueDate.textContent = todo.dueDate;

            const projectFamily = document.createElement("p");
            projectFamily.textContent = `From Project: '${getTodoFamily(todo.id)}'`;

            info2.append(dueDate, projectFamily);
            todoContainer.append(info1, info2);
            upcomingTodos.append(todoContainer)
            content.append(h1, upcomingTodos);

        }
    }
}

export { renderUpcomingContainer }