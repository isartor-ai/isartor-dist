// __tests__/integration/todos.test.ts

import request from 'supertest';
import app from '../../src/app';
import { resetStore } from '../../src/store'; // adjust if resetStore is in a different location

describe('Todo API integration', () => {
  beforeEach(() => {
    resetStore();
  });

  describe('GET /api/todos', () => {
    it('returns 200 and an empty array initially', async () => {
      const res = await request(app).get('/api/todos');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body).toHaveLength(0);
    });
  });

  describe('POST /api/todos', () => {
    it('with valid body returns 201 and created todo with all fields', async () => {
      const todoData = { title: 'Test Task' };
      const res = await request(app).post('/api/todos').send(todoData);
      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({
        title: todoData.title,
        completed: false,
      });
      expect(res.body).toHaveProperty('id');
      expect(typeof res.body.id).toBe('string');
      expect(Object.keys(res.body)).toEqual(
        expect.arrayContaining(['id', 'title', 'completed'])
      );
    });

    it('with missing title returns 400', async () => {
      const res = await request(app).post('/api/todos').send({});
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /api/todos/:id', () => {
    it('returns 200 and the todo', async () => {
      const todoRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Fetch me' });
      const id = todoRes.body.id;
      const res = await request(app).get(`/api/todos/${id}`);
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id,
        title: 'Fetch me',
        completed: false,
      });
    });

    it('with unknown id returns 404', async () => {
      const res = await request(app).get('/api/todos/nonexistent-id');
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('replaces title and completed', async () => {
      const todoRes = await request(app)
        .post('/api/todos')
        .send({ title: 'To replace' });
      const id = todoRes.body.id;

      const update = { title: 'New Title', completed: true };
      const putRes = await request(app).put(`/api/todos/${id}`).send(update);

      expect(putRes.status).toBe(200);
      expect(putRes.body).toMatchObject({
        id,
        title: 'New Title',
        completed: true,
      });
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('updates only completed field', async () => {
      const todoRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Patch me' });
      const id = todoRes.body.id;

      const patchRes = await request(app)
        .patch(`/api/todos/${id}`)
        .send({ completed: true });
      expect(patchRes.status).toBe(200);
      expect(patchRes.body).toMatchObject({
        id,
        title: 'Patch me',
        completed: true,
      });
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('returns 204 on successful delete', async () => {
      const todoRes = await request(app)
        .post('/api/todos')
        .send({ title: 'Kill me' });
      const id = todoRes.body.id;

      const delRes = await request(app).delete(`/api/todos/${id}`);
      expect(delRes.status).toBe(204);

      // Verify it's gone
      const getRes = await request(app).get(`/api/todos/${id}`);
      expect(getRes.status).toBe(404);
    });

    it('returns 404 when deleting unknown id', async () => {
      const res = await request(app).delete('/api/todos/nonexistent-id');
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /health', () => {
    it('returns 200 with status ok', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ status: 'ok' });
    });
  });

  describe('GET /unknown-route', () => {
    it('returns 404', async () => {
      const res = await request(app).get('/route/does/not/exist');
      expect(res.status).toBe(404);
      expect(res.body).toHaveProperty('error');
    });
  });
});
