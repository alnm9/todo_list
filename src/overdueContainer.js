import { projectItemsArray, showOverdueDates, getTodoFamily } from "./objectArrays.js";

const content = document.querySelector(".content");


function renderOverdueContainer() {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }

    const overdueArray = showOverdueDates();

    const h1 = document.createElement("h1");
    h1.textContent = "Overdue Todos";

    const overdueTodos = document.createElement("div")
    overdueTodos.classList = "overdueTodos";

    if (overdueArray.length == 0) {
        overdueTodos.textContent = "Looks like there are no forgotten Todos yet!";
        content.append(h1, overdueTodos);
    } else {

        for (const todo of overdueArray) {
            const todoContainer = document.createElement("div");
            todoContainer.classList = "todoInfoDiv" + " " + todo.priority;

            const info1 = document.createElement("p");
            info1.textContent = todo.description;
            info1.classList = "todoInfo1";

            const info2 = document.createElement("p");
            info2.textContent = `From Project: '${getTodoFamily(todo.id)}'`;
            info2.classList = "todoInfo2";

            todoContainer.append(info1, info2);
            overdueTodos.append(todoContainer)
            content.append(h1, overdueTodos);

        }
    }
}

export { renderOverdueContainer }