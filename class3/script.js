//select elements
const AddBtn = document.querySelector('.add-btn');
const modalBtn = document.querySelector('.modal-cont');
const modalTaskArea=document.querySelector('.textArea-cont');
const mainTicketCont=document.querySelector('.main-cont');
//flags
let modalFlag = false;

//This event opens and closes the modal
AddBtn.addEventListener('click', function () {
//modal pops Up
    if (modalFlag == false) {
        modalBtn.style.display = "flex";
        modalFlag = true;
    } else {
        modalBtn.style.display = "none";
        modalFlag = false;
    }
    //modal hides
})
function generateTicket(task){
    const ticketCont=document.createElement('div');
    ticketCont.setAttribute('class','ticket-cont');
    ticketCont.innerHTML=`<div class="ticket-cont">
            <div class="ticket-color"></div>
            <div class="ticket-ID"></div>
            <div class="ticket-task">${task}</div>
            <div class="ticket-lock"><i class="fa-solid fa-lock"></i></div>
        </div>`;
        mainTicketCont.appendChild( ticketCont);
}

modalBtn.addEventListener('keydown',function(e){
if(e.key=='Shift'){
 const taskFromModal=modalTaskArea.value;
 generateTicket(taskFromModal);
 modalBtn.style.display ="none";
 modalFlag=false;
  modalTaskArea.value='';
}
})


