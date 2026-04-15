import { projectItemsArray, getTodoFamily } from "./objectArrays.js";

const content = document.querySelector(".content")


function renderCompletedTodos() {
    while (content.hasChildNodes()) {
        content.removeChild(content.firstChild);
    }
    const h1 = document.createElement("h1");
    h1.textContent = "Completed Todos";

    const completedTodos = document.createElement("div")
    completedTodos.classList = "completedTodos";

    for (const project of projectItemsArray) {
        for (const todo of project.items) {
            if (todo.completed == "yes") {
                const todoContainer = document.createElement("div");
                todoContainer.classList = "todoInfoDiv" + " " + "completed";

                const info1 = document.createElement("p");
                info1.textContent = todo.description;
                info1.classList = "todoInfo1";

                const info2 = document.createElement("p");
                info2.textContent = `From Project: '${getTodoFamily(todo.id)}'`;
                info2.classList = "todoInfo2";

                todoContainer.append(info1, info2);
                completedTodos.append(todoContainer)
                content.append(h1, completedTodos);

            }
        }
    }
}

export { renderCompletedTodos }