// __tests__/integration/todos.test.ts
import request from 'supertest';
import app from '../../src/app';
import { resetStore } from '../../src/store';

describe('Todo API integration tests', () => {
  beforeEach(() => {
    resetStore();
  });

  describe('GET /api/todos', () => {
    it('returns 200 and empty array', async () => {
      const res = await request(app).get('/api/todos');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body).toEqual([]);
    });
  });

  describe('POST /api/todos', () => {
    it('with valid body returns 201 and the created todo with all fields', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({ title: 'Test Todo' });
      expect(res.status).toBe(201);
      expect(res.body).toMatchObject({
        title: 'Test Todo',
        completed: false,
      });
      expect(res.body).toHaveProperty('id');
      expect(typeof res.body.id).toBe('string');
    });

    it('with missing title returns 400', async () => {
      const res = await request(app)
        .post('/api/todos')
        .send({});
      expect(res.status).toBe(400);
      expect(res.body).toHaveProperty('error');
    });
  });

  describe('GET /api/todos/:id', () => {
    it('returns 200 with todo', async () => {
      const create = await request(app)
        .post('/api/todos')
        .send({ title: 'Read Book' });
      const id = create.body.id;

      const res = await request(app).get(`/api/todos/${id}`);
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id,
        title: 'Read Book',
        completed: false,
      });
    });

    it('with unknown id returns 404', async () => {
      const res = await request(app).get('/api/todos/unknown-id');
      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/todos/:id', () => {
    it('replaces title and completed', async () => {
      const create = await request(app)
        .post('/api/todos')
        .send({ title: 'First' });
      const id = create.body.id;

      const res = await request(app)
        .put(`/api/todos/${id}`)
        .send({ title: 'Changed', completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id,
        title: 'Changed',
        completed: true,
      });
    });
  });

  describe('PATCH /api/todos/:id', () => {
    it('updates only completed field', async () => {
      const create = await request(app)
        .post('/api/todos')
        .send({ title: 'Patch test' });
      const id = create.body.id;

      const res = await request(app)
        .patch(`/api/todos/${id}`)
        .send({ completed: true });
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({
        id,
        title: 'Patch test',
        completed: true,
      });
    });
  });

  describe('DELETE /api/todos/:id', () => {
    it('returns 204', async () => {
      const create = await request(app)
        .post('/api/todos')
        .send({ title: 'Delete Me' });
      const id = create.body.id;

      const res = await request(app).delete(`/api/todos/${id}`);
      expect(res.status).toBe(204);

      const getAfter = await request(app).get(`/api/todos/${id}`);
      expect(getAfter.status).toBe(404);
    });

    it('unknown id returns 404', async () => {
      const res = await request(app).delete('/api/todos/no-such-id');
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
      const res = await request(app).get('/some/route/that/does/not/exist');
      expect(res.status).toBe(404);
    });
  });
});
