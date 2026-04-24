import { projectItemsArray, showTodayTodos, getTodoFamily } from "./objectArrays.js";

const content = document.querySelector(".content");


function renderTodayContainer() {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }

    const todayArray = showTodayTodos();

    const h1 = document.createElement("h1");
    h1.textContent = "All todos for Today";

    const todayTodos = document.createElement("div")
    todayTodos.classList = "todayTodos";

    if (todayArray.length == 0) {
        todayTodos.textContent = "Looks like there are no todos for Today!";
        content.append(h1, todayTodos);
    } else {

        for (const todo of todayArray) {
            const todoContainer = document.createElement("div");
            todoContainer.classList = "todoInfoDiv" + " " + todo.priority;

            const info1 = document.createElement("p");
            info1.textContent = todo.description;
            info1.classList = "todoInfo1";

            const info2 = document.createElement("p");
            info2.textContent = `From Project: '${getTodoFamily(todo.id)}'`;
            info2.classList = "todoInfo2";

            todoContainer.append(info1, info2);
            todayTodos.append(todoContainer)
            content.append(h1, todayTodos);

        }
    }
}

export { renderTodayContainer }