import { test, expect } from '@playwright/test';

const apiHeaders = {
  'x-api-key': process.env.REQRES_API_KEY!
};

test.describe('Reqres API Tests', () => {

  test('GET /api/users?page=2 - validate response schema', async ({ request }) => {
    const response = await request.get(
      'https://reqres.in/api/users?page=2',
      {
        headers: apiHeaders
      }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data.length).toBeGreaterThan(0);

    body.data.forEach((user: any) => {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('first_name');
      expect(user).toHaveProperty('last_name');
    });
  });

  test('POST /api/users - create user', async ({ request }) => {
    const payload = {
      name: 'John',
      job: 'QA Engineer'
    };

    const response = await request.post(
      'https://reqres.in/api/users',
      {
        headers: apiHeaders,
        data: payload
      }
    );

    console.log(await response.text());

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.name).toBe(payload.name);
    expect(body.id).toBeDefined();

    // Reqres returns id as a string, not a number
    expect(Number(body.id)).not.toBeNaN();
  });

  test('PUT /api/users/2 - update user', async ({ request }) => {
    const payload = {
      name: 'Updated User',
      job: 'Senior QA'
    };

    const response = await request.put(
      'https://reqres.in/api/users/2',
      {
        headers: apiHeaders,
        data: payload
      }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body.updatedAt).toBeDefined();
  });

  test('DELETE /api/users/2', async ({ request }) => {
    const response = await request.delete(
      'https://reqres.in/api/users/2',
      {
        headers: apiHeaders
      }
    );

    expect(response.status()).toBe(204);

    const body = await response.text();
    expect(body).toBe('');
  });

  test('POST /api/login with valid credentials', async ({ request }) => {
    const response = await request.post(
      'https://reqres.in/api/login',
      {
        headers: apiHeaders,
        data: {
          email: 'eve.holt@reqres.in',
          password: 'cityslicka'
        }
      }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.token).toBeDefined();
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('POST /api/login without password', async ({ request }) => {
    const response = await request.post(
      'https://reqres.in/api/login',
      {
        headers: apiHeaders,
        data: {
          email: 'peter@klaven'
        }
      }
    );

    expect(response.status()).toBe(400);

    const body = await response.json();

    expect(body.error).toBeDefined();
    expect(body.error.length).toBeGreaterThan(0);
  });

});