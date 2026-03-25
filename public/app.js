// public/app.js

const API_BASE = '/api/todos';

async function fetchTodos() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch todos');
    const todos = await res.json();
    renderTodos(todos);
  } catch (err) {
    console.error('Error fetching todos:', err);
  }
}

function renderTodos(todos) {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) li.classList.add('completed');

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', () => {
      toggleTodo(todo.id, checkbox.checked);
    });

    // Title
    const span = document.createElement('span');
    span.textContent = todo.title;
    span.className = 'todo-title';
    if (todo.completed) span.style.textDecoration = 'line-through';

    // Delete button
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.className = 'delete-btn';
    btn.addEventListener('click', () => {
      deleteTodo(todo.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

async function addTodo(title) {
  try {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ title })
    });
    if (!res.ok) throw new Error('Failed to add todo');
    await fetchTodos();
  } catch (err) {
    console.error('Error adding todo:', err);
  }
}

async function toggleTodo(id, completed) {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ completed })
    });
    if (!res.ok) throw new Error('Failed to update todo');
    await fetchTodos();
  } catch (err) {
    console.error('Error updating todo:', err);
  }
}

async function deleteTodo(id) {
  try {
    const res = await fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    await fetchTodos();
  } catch (err) {
    console.error('Error deleting todo:', err);
  }
}

// Handle form submission
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-title');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = input.value.trim();
    if (title) {
      addTodo(title);
      input.value = '';
    }
  });
  fetchTodos();
});
