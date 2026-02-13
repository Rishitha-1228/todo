
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let activeFilter = "all";

const taskList = document.getElementById("taskList");
const status = document.getElementById("status");
const progress = document.getElementById("progress");

function save(){
  localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateUI(){
  taskList.innerHTML="";

  let filtered = activeFilter==="all"
    ? tasks
    : tasks.filter(t=>t.category===activeFilter);

  filtered.forEach(task=>{
    let div=document.createElement("div");
    div.className="task"+(task.completed?" completed":"");

    div.innerHTML=`
      <input type="checkbox" ${task.completed?"checked":""}>
      <div>
        <span>${task.text}</span>
        ${task.date?`<small>📅 ${formatDate(task.date)}</small>`:""}
      </div>
      <div class="badge ${task.priority}">${task.priority.toUpperCase()}</div>
      <div>${emoji(task.category)}</div>
    `;

    div.querySelector("input").onclick=()=>{
      task.completed=!task.completed;
      save();
      updateUI();
    };

    taskList.appendChild(div);
  });

  let completed=tasks.filter(t=>t.completed).length;
  status.textContent=`${completed} of ${tasks.length} tasks completed`;
  progress.style.width=tasks.length? (completed/tasks.length)*100+"%":"0%";
}

function formatDate(date){
  const d=new Date(date);
  return d.toLocaleDateString("en-US",{month:"short",day:"numeric"});
}

function emoji(cat){
  if(cat==="personal") return "🏠";
  if(cat==="work") return "💼";
  if(cat==="shopping") return "🛒";
}

document.getElementById("addBtn").onclick=()=>{
  const text=document.getElementById("taskInput").value;
  const category=document.getElementById("category").value;
  const priority=document.getElementById("priority").value;
  const date=document.getElementById("dueDate").value;

  if(!text.trim()) return;

  tasks.unshift({
    id:Date.now(),
    text,
    completed:false,
    category,
    priority,
    date
  });

  document.getElementById("taskInput").value="";
  document.getElementById("dueDate").value="";
  save();
  updateUI();
};

document.querySelectorAll(".filter").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter=btn.dataset.filter;
    updateUI();
  };
});

document.getElementById("themeToggle").onclick=()=>{
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark")?"dark":"light");
};

if(localStorage.getItem("theme")==="dark"){
  document.body.classList.add("dark");
}

updateUI();
