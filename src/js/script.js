const todo = document.querySelector('#to-do');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const tasksData = {}; 
let dragElement = null;
const columns = [todo,progress,done];
//creates task
function addTask(title, desc, column){
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable","true");
    div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
    <button>delete</button>
    `;
    column.appendChild(div);

   div.addEventListener("dragstart",(e)=>{
      dragElement = div;
  })
  const deleteBtn = div.querySelector("button");
  deleteBtn.addEventListener("click",()=>{
    div.remove();
    updateTaskCount();
  })
 return div;
}
//rebuilds json + saves
function updateTaskCount(){
// Object.keys(tasksData).forEach((key)=> delete tasksData[key]); //reset object
     // counter 
      columns.forEach(col =>{
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");
        tasksData[col.id] =Array.from(tasks).map(t=>{
            return{
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        });
        count.innerText = tasks.length;
    });
     localStorage.setItem("tasks",JSON.stringify(tasksData));
}
if(localStorage.getItem("tasks")){

   const data = JSON.parse(localStorage.getItem("tasks"));

   for(const col in data){
      const column = document.querySelector(`#${col}`);
      data[col].forEach(task => {
              addTask(task.title,task.desc,column);
      })
   }
  updateTaskCount();
}
//drag and drop task
function addDragEvent(column){
    column.addEventListener("dragenter",(e)=>{
     e.preventDefault();
      column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
         e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover",(e)=>{
         e.preventDefault();
       
    })
    column.addEventListener("drop",(e)=>{
         e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        updateTaskCount();
       
    })
   
}
// addDragEvent(todo);
// addDragEvent(done);
// addDragEvent(progress);
// instead of
columns.forEach(addDragEvent);


// Modal related logic start
const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector("#modal");
const modalbg= document.querySelector(".modal .bg");
const addTaskButton = document.querySelector("#new-task");

toggleModalButton.addEventListener("click",()=>{
    modal.classList.toggle("active");
})
modalbg.addEventListener("click",()=>{
    modal.classList.remove("active");
})


addTaskButton.addEventListener("click",()=>{

    const taskTitle = document.querySelector("#title-input").value;
    const taskDesc = document.querySelector("#description-input").value;
     
    addTask(taskTitle,taskDesc,todo);
     updateTaskCount();
     modal.classList.remove("active");
     document.querySelector("#title-input").value = "";
     document.querySelector("#description-input").value = "";
  
})
// modal related logic end