import { projectItemsArray } from "./objectArrays.js";
import { addWeeks, format } from "date-fns";

const newArray = [
    {
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi aperiam, eum porro aut in cupiditate optio tempora, saepe, minus dolore veritatis! Laboriosam, ipsam animi. Iste error natus labore exercitationem aliquid?",
        id: "1",
        items: [
            { description: "Some very important task", dueDate: format(new Date(), "d MMM yyyy"), priority: "high", completed: "no", id: "11" },
            { description: "A not so important task", dueDate: format(new Date(), "d MMM yyyy"), priority: "low", completed: "no", id: "12" },
            { description: "A medium priority task", dueDate: format(addWeeks(new Date(), 10), "d MMM yyyy"), priority: "medium", completed: "no", id: "13" }],
        title: "Demo1"
    },
    {
        description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis aliquid similique modi provident corrupti quidem neque a praesentium impedit repudiandae officiis consequatur assumenda, beatae obcaecati molestias itaque tenetur vero aperiam.",
        id: "2",
        items: [
            { description: "Another very important task", dueDate: format(addWeeks(new Date(), 5), "d MMM yyyy"), priority: "high", completed: "no", id: "21" },
            { description: "Can be completed anytime", dueDate: format(new Date(), "d MMM yyyy"), priority: "low", completed: "no", id: "22" },
            { description: "Another medium priority task", dueDate: format(addWeeks(new Date(), 7), "d MMM yyyy"), priority: "medium", completed: "no", id: "23" },
            { description: "A low priority task", dueDate: format(addWeeks(new Date(), 2), "d MMM yyyy"), priority: "low", completed: "no", id: "24" },
            { description: "Another important but overdue task", dueDate: format(new Date(2026, 3, 4), "d MMM yyyy"), priority: "high", completed: "no", id: "25" }],
        title: "Demo2"
    }
];

function populateStorage() {
    localStorage.setItem("projectItemsArray", JSON.stringify(projectItemsArray));
}

function updateArray() {
    if (!localStorage.getItem("projectItemsArray")) {
        return newArray;
    } else {
        return JSON.parse(localStorage.getItem("projectItemsArray"));
    }
}

export { populateStorage, updateArray }