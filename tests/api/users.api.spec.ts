import { test, expect } from '@playwright/test';

// Public fake REST API; swap the base URL for your own service.
const API = 'https://jsonplaceholder.typicode.com';

test.describe('Users API', () => {
  test('GET /users returns a list with required fields', async ({ request }) => {
    const res = await request.get(`${API}/users`);
    expect(res.status()).toBe(200);
    const users = await res.json();
    expect(users.length).toBeGreaterThan(0);
    for (const u of users) {
      expect(u).toEqual(expect.objectContaining({ id: expect.any(Number), email: expect.stringContaining('@') }));
    }
  });

  test('POST /posts creates a resource', async ({ request }) => {
    const res = await request.post(`${API}/posts`, { data: { title: 'qa', body: 'demo', userId: 1 } });
    expect(res.status()).toBe(201);
    expect((await res.json()).title).toBe('qa');
  });

  test('unknown resource returns 404', async ({ request }) => {
    const res = await request.get(`${API}/users/99999`);
    expect(res.status()).toBe(404);
  });
});
