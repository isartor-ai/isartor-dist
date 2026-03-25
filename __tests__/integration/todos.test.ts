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
    it('with valid body returns 201 and created todo with all fields', async () => {
      const todo = { title: 'Test Todo' };
      const res = await request(app).post('/api/todos').send(todo);
      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({
        id: expect.any(String),
        title: 'Test Todo',
        completed: false,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      });
    });

    it('with missing title returns 400', async () => {
      const res = await request(app).post('/api/todos').send({});
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/todos/:id', () => {
    it('returns 200 with todo', async () => {
      const { body: created } = await request(app).post('/api/todos').send({ title: 'A' });
      const res = await request(app).get(`/api/todos/${created.id}`);
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject(created);
    });

    it('with unknown id returns 404', async () => {
      const res = await request(app).get('/api/todos/unknown-id');
      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('replaces title and completed', async () => {
      const { body: created } = await request(app).post('/api/todos').send({ title: 'A' });
      const res = await request(app)
        .put(`/api/todos/${created.id}`)
        .send({ title: 'B', completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id: created.id,
        title: 'B',
        completed: true,
        createdAt: created.createdAt,
        updatedAt: expect.any(String),
      });
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('updates only completed field', async () => {
      const { body: created } = await request(app).post('/api/todos').send({ title: 'A' });
      const res = await request(app)
        .patch(`/api/todos/${created.id}`)
        .send({ completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id: created.id,
        title: created.title,
        completed: true,
      });
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('returns 204', async () => {
      const { body: created } = await request(app).post('/api/todos').send({ title: 'A' });
      const res = await request(app).delete(`/api/todos/${created.id}`);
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
