
import { test, expect } from '@playwright/test';

test('GET API - Validate status, headers and response body', async ({ request }) => {

  // Send GET request
  const response = await request.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  // 1. Verify status code
  expect(response.status()).toBe(200);

  // 2. Verify successful response
  expect(response.ok()).toBeTruthy();

  // 3. Verify response headers
  const headers = response.headers();

  expect(headers['content-type']).toContain('application/json');

  // 4. Read response body
  const responseBody = await response.json();

  // 5. Verify response data
  expect(responseBody).toMatchObject({
    userId: 1,
    id: 1,
    title: expect.any(String),
    body: expect.any(String)
  });

  console.log('API Status:', response.status());
  console.log('API Response:', responseBody);

});
