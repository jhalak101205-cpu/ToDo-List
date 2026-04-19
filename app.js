const express = require('express')
const app = express();
const path = require('path')

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")));

let tasks = [];

// serve frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
})

// add task
app.post('/addTask', (req, res) => {

  const { work } = req.body;

//duplicate check kar rahe hai 
  for (let i of tasks) {
    if (i.task === work) {
      return res.send("Task already added..")
    }
  }

  const newTask = {
    task: work,
    status: false,
    multiTask: []
  }

  tasks.push(newTask)

  res.send(newTask)
});

// get all tasks
app.get('/allTask', (req, res) => {
  res.send(tasks)
})

// update task (mark complete)
app.post('/updatedTask', (req, res) => {
  const { work } = req.body;

  let idx = -1;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].task === work) {
      tasks[i].status = true;
      idx = i;
      break;
    }
  }

  res.send({
    val: tasks[idx],
    update: "updated successfully"
  })
})

// pending
app.get('/pendingTask', (req, res) => {
  let pending = tasks.filter((i) => i.status === false)
  res.send(pending)
})

// completed
app.get('/completedTask', (req, res) => {
  let completed = tasks.filter((i) => i.status === true)
  res.send(completed)
})

// delete
app.post('/deleteTask', (req, res) => {
  const { task } = req.body;

  tasks = tasks.filter((i) => i.task !== task)

  res.send(tasks)
})

app.listen(4000, () => {
  console.log("Server has started now")
})