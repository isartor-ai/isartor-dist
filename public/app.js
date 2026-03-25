// public/app.js

// Fetch and render all todos
async function fetchTodos() {
  try {
    const res = await fetch('/api/todos');
    if (!res.ok) throw new Error('Failed to fetch todos');
    const todos = await res.json();
    renderTodos(todos);
  } catch (err) {
    console.error('Error fetching todos:', err);
  }
}

// Render todos in #todo-list
function renderTodos(todos) {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';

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
    if (todo.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = '#888';
    }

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

// Add new todo and refresh
async function addTodo(title) {
  try {
    const res = await fetch('/api/todos', {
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

// Toggle todo completion and refresh
async function toggleTodo(id, completed) {
  try {
    const res = await fetch(`/api/todos/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });
    if (!res.ok) throw new Error('Failed to toggle todo');
    await fetchTodos();
  } catch (err) {
    console.error('Error toggling todo:', err);
  }
}

// Delete a todo and refresh
async function deleteTodo(id) {
  try {
    const res = await fetch(`/api/todos/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    await fetchTodos();
  } catch (err) {
    console.error('Error deleting todo:', err);
  }
}

// Form submit handler
document.getElementById('todo-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const input = document.getElementById('todo-input');
  const title = input.value.trim();
  if (title) {
    addTodo(title);
    input.value = '';
  }
});

// Initial fetch
window.addEventListener('DOMContentLoaded', fetchTodos);
