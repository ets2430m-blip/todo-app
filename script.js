const input = document.querySelector('#taskInput')
const addBtn = document.querySelector('#addBtn')
const list = document.querySelector('#taskList')
const counter = document.querySelector('#counter')
const clearDoneBtn = document.querySelector('#clearDoneBtn')

let tasks = JSON.parse(localStorage.getItem('tasks')) || []

const render = () => {
  list.innerHTML = ''

  tasks.forEach(task => {
    const li = document.createElement('li')
    const text = document.createElement('span')
    const doneBtn = document.createElement('button')
    const deleteBtn = document.createElement('button')

    text.textContent = task.text
    doneBtn.textContent = '✅'
    deleteBtn.textContent = 'X'
    deleteBtn.classList.add('delete')

    if (task.done) li.classList.add('done')

    doneBtn.addEventListener('click', () => toggleTask(task.id))
    deleteBtn.addEventListener('click', () => deleteTask(task.id))

    li.append(text, doneBtn, deleteBtn)
    list.append(li)
  })

  if (tasks.length === 0) {
    counter.textContent = 'Список пуст'
  } else {
    const remaining = tasks.filter(task => !task.done).length
    counter.textContent = `Осталось задач: ${remaining}`
  }

  localStorage.setItem('tasks', JSON.stringify(tasks))
}

const addTask = () => {
  const text = input.value.trim()
  if (text === '') return

  tasks.push({ id: Date.now(), text, done: false })
  input.value = ''
  render()
}

const toggleTask = id => {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, done: !task.done } : task
  )
  render()
}

const deleteTask = id => {
  tasks = tasks.filter(task => task.id !== id)
  render()
}

const deleteAllDone = () => {
  tasks = tasks.filter(task => !task.done)
  render()
}

addBtn.addEventListener('click', addTask)
clearDoneBtn.addEventListener('click', deleteAllDone)

input.addEventListener('keydown', event => {
  if (event.key === 'Enter') addTask()
})

render()