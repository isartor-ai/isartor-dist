// __tests__/integration/todos.test.ts

import request from 'supertest';
import app from '../../src/app';
import { resetStore } from '../../src/store'; // Adjust path if needed

describe('Todos API integration', () => {
  beforeEach(() => {
    resetStore();
  });

  describe('GET /api/todos', () => {
    it('returns 200 and empty array', async () => {
      const res = await request(app).get('/api/todos');
      expect(res.status).toBe(200);
      expect(res.body).toEqual([]);
    });
  });

  describe('POST /api/todos', () => {
    it('with valid body returns 201 and the created todo with all fields', async () => {
      const todo = { title: 'Test todo', completed: false };
      const res = await request(app)
        .post('/api/todos')
        .send(todo)
        .set('Content-Type', 'application/json');
      expect(res.status).toBe(201);
      expect(res.body).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          title: 'Test todo',
          completed: false,
          createdAt: expect.any(String),
          updatedAt: expect.any(String),
        })
      );
    });

    it('with missing title returns 400', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ completed: false })
        .set('Content-Type', 'application/json');
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/todos/:id', () => {
    it('returns 200 with todo', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Get by id', completed: false });
      const id = createRes.body.id;
      const res = await request(app).get(`/api/todos/${id}`);
      expect(res.status).toBe(200);
      expect(res.body).toEqual(expect.objectContaining({
        id,
        title: 'Get by id',
        completed: false,
      }));
    });

    it('with unknown id returns 404', async () => {
      const res = await request(app).get('/api/todos/unknown-id');
      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('replaces title and completed', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Old', completed: false });
      const id = createRes.body.id;
      const res = await request(app)
        .put(`/api/todos/${id}`)
        .send({ title: 'New', completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toEqual(expect.objectContaining({
        id,
        title: 'New',
        completed: true,
      }));
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('updates only completed field', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Patch', completed: false });
      const id = createRes.body.id;
      const res = await request(app)
        .patch(`/api/todos/${id}`)
        .send({ completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toEqual(expect.objectContaining({
        id,
        title: 'Patch',
        completed: true,
      }));
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('returns 204', async () => {
      const createRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Delete me', completed: false });
      const id = createRes.body.id;
      const res = await request(app).delete(`/api/todos/${id}`);
      expect(res.status).toBe(204);
    });

    it('unknown id returns 404', async () => {
      const res = await request(app).delete('/api/todos/unknown-id');
      expect(res.status).toBe(404);
    });
  });

  describe('GET /health', () => {
    it('returns 200 with status ok', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: 'ok' });
    });
  });

  describe('GET /unknown-route', () => {
    it('returns 404', async () => {
      const res = await request(app).get('/unknown-route');
      expect(res.status).toBe(404);
    });
  });
});
