// __tests__/unit/store.test.ts

import {
  resetStore,
  getAllTodos,
  createTodo,
  getTodoById,
  updateTodo,
  deleteTodo,
} from '../../store/todoStore'; // Adjust path as needed

describe('todo store', () => {
  beforeEach(() => {
    resetStore();
  });

  it('getAllTodos returns empty array initially', () => {
    expect(getAllTodos()).toEqual([]);
  });

  it('createTodo sets id, createdAt, updatedAt and stores the todo', () => {
    const todo = createTodo({ title: 'Test todo' });
    expect(todo).toHaveProperty('id');
    expect(typeof todo.id).toBe('string');
    expect(todo).toHaveProperty('createdAt');
    expect(todo).toHaveProperty('updatedAt');
    expect(todo.title).toBe('Test todo');
    expect(todo.completed).toBe(false);

    // Should be retrievable
    const all = getAllTodos();
    expect(all).toHaveLength(1);
    expect(all[0]).toEqual(todo);
  });

  it('createTodo with completed:true persists the completed flag', () => {
    const todo = createTodo({ title: 'Done', completed: true });
    expect(todo.completed).toBe(true);
    expect(getAllTodos()[0].completed).toBe(true);
  });

  it('getTodoById returns the todo when found and undefined when not found', () => {
    const todo = createTodo({ title: 'Find me' });
    expect(getTodoById(todo.id)).toEqual(todo);
    expect(getTodoById('nonexistent-id')).toBeUndefined();
  });

  it('updateTodo merges fields and updates updatedAt, returns undefined for unknown id', () => {
    const todo = createTodo({ title: 'Update me' });
    const oldUpdatedAt = todo.updatedAt;

    // Update title and completed
    const updated = updateTodo(todo.id, { title: 'Updated', completed: true });
    expect(updated).toBeDefined();
    expect(updated!.title).toBe('Updated');
    expect(updated!.completed).toBe(true);
    expect(updated!.updatedAt).not.toBe(oldUpdatedAt);

    // Should not affect createdAt
    expect(updated!.createdAt).toBe(todo.createdAt);

    // Unknown id
    expect(updateTodo('unknown-id', { title: 'Nope' })).toBeUndefined();
  });

  it('deleteTodo returns true on success, false for unknown id', () => {
    const todo = createTodo({ title: 'Delete me' });
    expect(deleteTodo(todo.id)).toBe(true);
    expect(getTodoById(todo.id)).toBeUndefined();
    expect(deleteTodo('unknown-id')).toBe(false);
  });

  it('getAllTodos returns all created todos in insertion order', () => {
    const t1 = createTodo({ title: 'First' });
    const t2 = createTodo({ title: 'Second' });
    const t3 = createTodo({ title: 'Third' });
    const all = getAllTodos();
    expect(all).toHaveLength(3);
    expect(all[0]).toEqual(t1);
    expect(all[1]).toEqual(t2);
    expect(all[2]).toEqual(t3);
  });
});
