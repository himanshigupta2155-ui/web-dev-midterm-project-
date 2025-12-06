const addBtn = document.querySelector('.add-btn');
const modalCont = document.querySelector('.modal-cont');
const modalTaskArea = document.querySelector('.textArea-cont');
const mainTicketCont = document.querySelector('.main-cont');
const allPriorityColors = document.querySelectorAll('.priority-color');


const colors = ["lightpink", "lightgreen", "lightblue", "black"];

let openedLock = "fa-lock-open";
let closedLock = "fa-lock";

let ticketColor = "lightpink";

const ticketsArr = [];

function init() {
    const LStickets = JSON.parse(localStorage.getItem("myTickets"))|| [];
    LStickets.forEach(function (ticket) {
        generateTicket(ticket.tickedTask, ticket.ticketID, ticket.ticketColor)
    })

}
init();

let modalFlag = false;
addBtn.addEventListener('click', function () {
    if (modalFlag == false) {
        modalCont.style.display = "flex";
        modalFlag = true;
    } else {
        modalCont.style.display = "none";
        modalFlag = false;
    }
})


function generateTicket(task, id, color) {
    const ticketCont = document.createElement('div')
    ticketCont.setAttribute('class', "ticket-cont");
    ticketCont.innerHTML =
        `<div class="ticket-color" style="background-color:${color};" ></div>
             <div class="ticket-id">${id}</div>
             <div contenteditable="false" class="task-area">${task}</div>
              <div class="ticket-lock">
                <i class="fa-solid fa-lock"></i>
    </div>`

    mainTicketCont.appendChild(ticketCont);
    handleLock(ticketCont)
    handleColor(ticketCont)

}
modalCont.addEventListener('keydown', function (e) {
    console.log(e)


    if (e.key == "Shift") {

        const taskFromModal = modalTaskArea.value;
        const id = shortid();
        const color = ticketColor;
        generateTicket(taskFromModal, id, color)
        ticketsArr.push({
            ticketId: id,
            ticketColor: color,
            ticketTask: taskFromModal,
        })
        console.log(ticketsArr);


        localStorage.setItem("myTickets", JSON.stringify(ticketsArr));


        modalCont.style.display = "none";
        modalFlag = false;
        modalTaskArea.value = "";
    }
})

allPriorityColors.forEach(function (colorItems) {
    colorItems.addEventListener('click', function () {
        allPriorityColors.forEach(function (priorityColor) {
            priorityColor.classList.remove("active");
            colorItems.classList.add("active");

        })
        ticketColor = colorItems.classList[0];
    })
})

function handleLock(ticket) {
    const lockContainer = ticket.querySelector('.ticket-lock');
    const lockIcon = lockContainer.children[0];
    const taskArea = ticket.querySelector('.task-area');


    lockIcon.addEventListener('click', function () {
        if (lockIcon.classList.contains(closedLock)) {
            lockIcon.classList.remove(closedLock);
            lockIcon.classList.add(openedLock);
            taskArea.setAttribute('contenteditable', true);
        } else {
            lockIcon.classList.remove(openedLock);
            lockIcon.classList.add(closedLock);
            taskArea.setAttribute('contenteditable', false);
        }
    })
}

//change priority color
function handleColor(ticket) {
    const ticketColorBand = ticket.querySelector('.ticket-color');
    ticketColorBand.addEventListener('click', function () {
        const currentColor = ticketColorBand.style.backgroundColor;
        const currentColorIndex = colors.indexOf(currentColor);
        const newColorIndex = (currentColorIndex + 1) % colors.length;
        const newColor = colors[newColorIndex];
        ticketColorBand.style.backgroundColor = newColor;
    })


}