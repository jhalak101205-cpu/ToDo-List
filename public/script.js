let ul = document.querySelector('ul')
let addTask = document.querySelector('.addTask')
let input = document.querySelector('input')

addTask.addEventListener("click", async () => {

   let task = input.value; 

   if(task === "")return;

   const data = await axios.post('/addTask', { work: task }); 
   console.log(data.data);

   input.value = "";
   display();
})

let btns = document.querySelector('.btns')

btns.addEventListener("click", (e) => {

    if (e.target.tagName !== "BUTTON") return;

    let prev_active = document.querySelector('.active');
    prev_active.classList.remove('active'); 

    e.target.classList.add('active');

    display();
})

function display() {
    let active = document.querySelector('.active');
    let type = active.innerText.toLowerCase();

    if (type === 'all') {
        axios.get('/allTask')
            .then((data) => attach(data.data))
    }

    else if (type === 'pending') {
        axios.get('/pendingTask')
            .then((data) => attach(data.data))
    }

    else if (type === 'completed') {
        axios.get('/completedTask')
            .then((data) => attach(data.data))
    }
}

function attach(data) {
    ul.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        let li = document.createElement('li');

        li.innerText = data[i].task;

        // completed → green
        if (data[i].status === true) {
            li.classList.add('completed');
        }

        //  select task on click
        li.addEventListener("click", () => {

            // remove previous selection
            let prev = document.querySelector('.selected');
            if (prev) prev.classList.remove('selected');

            li.classList.add('selected');

            selectedTask = data[i].task;
        });

        ul.appendChild(li);
    }
}
document.addEventListener("keydown", async (e) => {

    if (e.key === 'r' || e.key === 'R') {

        if (!selectedTask) {
            alert("No task selected!");
            return;
        }

        await axios.post('/deleteTask', {
            task: selectedTask
        });

        selectedTask = null;

        display();
    }
if (e.key === 'd' || e.key === 'D') {

    if (!selectedTask) {
        alert("No task selected!");
        return;
    }

    let selectedEl = document.querySelector('.selected');

    if (selectedEl) {
        selectedEl.classList.add('completed'); 
    }

    await axios.post('/updatedTask', {
        work: selectedTask
    });

    selectedTask = null;

    display(); 
}
});
// initial load
display();