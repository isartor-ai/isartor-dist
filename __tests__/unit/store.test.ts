import {
  getAllTodos,
  createTodo,
  getTodoById,
  updateTodo,
  deleteTodo,
  resetStore,
} from '../../src/store/todoStore';
import { TodoCreate, Todo } from '../../src/types/todo';

describe('Todo Store', () => {
  beforeEach(() => {
    resetStore();
  });

  it('getAllTodos returns empty array initially', () => {
    expect(getAllTodos()).toEqual([]);
  });

  it('createTodo sets id, createdAt, updatedAt and stores the todo', () => {
    const data: TodoCreate = { title: 'First', completed: false };
    const todo = createTodo(data);

    expect(typeof todo.id).toBe('string');
    expect(todo.title).toBe('First');
    expect(todo.completed).toBe(false);
    expect(typeof todo.createdAt).toBe('string');
    expect(typeof todo.updatedAt).toBe('string');
    expect(getAllTodos()).toEqual([todo]);
  });

  it('createTodo with completed:true persists the completed flag', () => {
    const todo = createTodo({ title: 'Done!', completed: true });
    expect(todo.completed).toBe(true);
    expect(getTodoById(todo.id)?.completed).toBe(true);
  });

  it('getTodoById returns the todo when found and undefined when not found', () => {
    const todo = createTodo({ title: 'A' });
    expect(getTodoById(todo.id)).toEqual(todo);
    expect(getTodoById('nonexistent')).toBeUndefined();
  });

  it('updateTodo merges fields and updates updatedAt, returns undefined for unknown id', async () => {
    const orig = createTodo({ title: 'Old' });
    const updated = updateTodo(orig.id, { title: 'New', completed: true });
    expect(updated).toBeDefined();
    expect(updated?.title).toBe('New');
    expect(updated?.completed).toBe(true);
    expect(updated?.updatedAt > orig.updatedAt).toBe(true);

    // unknown id
    expect(updateTodo('not-there', { title: 'x' })).toBeUndefined();
  });

  it('deleteTodo returns true on success, false for unknown id', () => {
    const todo = createTodo({ title: 'T' });
    expect(deleteTodo(todo.id)).toBe(true);
    expect(getAllTodos()).toEqual([]);
    expect(deleteTodo('nonexistent')).toBe(false);
  });

  it('getAllTodos returns all created todos in insertion order', () => {
    const t1 = createTodo({ title: 'First' });
    const t2 = createTodo({ title: 'Second', completed: true });
    const t3 = createTodo({ title: 'Third' });

    expect(getAllTodos()).toEqual([t1, t2, t3]);
  });
});
