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

// Render the list of todos
function renderTodos(todos) {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    // Checkbox for completed state
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener('change', () => {
      toggleTodo(todo.id, checkbox.checked);
    });

    // Todo title
    const span = document.createElement('span');
    span.textContent = todo.title;
    if (todo.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = '#888';
    }

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', () => {
      deleteTodo(todo.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);

    list.appendChild(li);
  });
}

// Add a new todo
async function addTodo(title) {
  try {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    if (!res.ok) throw new Error('Failed to add todo');
    fetchTodos();
  } catch (err) {
    console.error('Error adding todo:', err);
  }
}

// Toggle completed state of a todo
async function toggleTodo(id, completed) {
  try {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });
    if (!res.ok) throw new Error('Failed to toggle todo');
    fetchTodos();
  } catch (err) {
    console.error('Error toggling todo:', err);
  }
}

// Delete a todo
async function deleteTodo(id) {
  try {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    fetchTodos();
  } catch (err) {
    console.error('Error deleting todo:', err);
  }
}

// Wire up the form submit event
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (title) {
      addTodo(title);
      input.value = '';
    }
  });

  fetchTodos();
});
