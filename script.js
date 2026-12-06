const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }

function render() {
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    if (t.done) li.className = 'done';
    const span = document.createElement('span');
    span.textContent = t.text;
    span.onclick = () => { t.done = !t.done; save(); render(); };
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => { tasks.splice(i, 1); save(); render(); };
    li.append(span, del);
    list.append(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  tasks.push({ text: input.value.trim(), done: false });
  input.value = '';
  save();
  render();
});

render();




























