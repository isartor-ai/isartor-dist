// __tests__/unit/store.test.ts

import {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  resetStore,
} from '../../src/store/todoStore';
import { TodoInput, Todo } from '../../src/types/todo';

describe('Todo Store', () => {
  beforeEach(() => {
    resetStore();
  });

  it('getAllTodos returns empty array initially', () => {
    expect(getAllTodos()).toEqual([]);
  });

  it('createTodo sets id, createdAt, updatedAt and stores the todo', () => {
    const input: TodoInput = { title: 'Test todo' };
    const todo = createTodo(input);
    expect(todo).toMatchObject({
      title: 'Test todo',
      completed: false,
    });
    expect(typeof todo.id).toBe('string');
    expect(typeof todo.createdAt).toBe('string');
    expect(typeof todo.updatedAt).toBe('string');
    // Check store
    const all = getAllTodos();
    expect(all).toHaveLength(1);
    expect(all[0].id).toBe(todo.id);
  });

  it('createTodo with completed:true persists the completed flag', () => {
    const input: TodoInput = { title: 'Done', completed: true };
    const todo = createTodo(input);
    expect(todo.completed).toBe(true);
    // check in store
    const stored = getTodoById(todo.id);
    expect(stored?.completed).toBe(true);
  });

  it('getTodoById returns the todo when found and undefined when not found', () => {
    const input: TodoInput = { title: 'Lookup' };
    const todo = createTodo(input);
    expect(getTodoById(todo.id)).toEqual(todo);
    expect(getTodoById('nonexistent-id')).toBeUndefined();
  });

  it('updateTodo merges fields and updates updatedAt, returns undefined for unknown id', () => {
    const first = createTodo({ title: 'Original', completed: false });
    const oldUpdatedAt = first.updatedAt;
    // Update title and completed
    const updated = updateTodo(first.id, { title: 'Changed', completed: true });
    expect(updated).toBeDefined();
    expect(updated?.id).toBe(first.id);
    expect(updated?.title).toBe('Changed');
    expect(updated?.completed).toBe(true);
    expect(updated?.createdAt).toBe(first.createdAt);
    expect(updated?.updatedAt).not.toBe(oldUpdatedAt);

    // Unknown id
    expect(updateTodo('unknown-id', { title: 'Nope' })).toBeUndefined();
  });

  it('deleteTodo returns true on success, false for unknown id', () => {
    const todo = createTodo({ title: 'Gone' });
    expect(deleteTodo(todo.id)).toBe(true);
    // already deleted
    expect(deleteTodo(todo.id)).toBe(false);
    expect(deleteTodo('nonexistent')).toBe(false);
  });

  it('getAllTodos returns all created todos in insertion order', () => {
    const titles = ['First', 'Second', 'Third'];
    const todos = titles.map(title => createTodo({ title }));
    const all = getAllTodos();
    expect(all.length).toBe(3);
    expect(all.map(t => t.id)).toEqual(todos.map(t => t.id));
  });
});
