const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../app');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

async function request(method, path, body) {
  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: response.status, body: await response.json() };
}

test('product CRUD flow', async () => {
  const created = await request('POST', '/products', {
    name: 'Wireless mouse',
    price: 15000,
    category: 'Accessories',
    description: '2.4GHz wireless mouse',
    brand: 'Logitech',
    quantity: 25,
    countryOfOrigin: 'China',
    manufacturingDate: '2026-01-15',
  });
  assert.strictEqual(created.status, 201);
  assert.strictEqual(typeof created.body.id, 'number');
  const id = created.body.id;
  assert.strictEqual(created.body.name, 'Wireless mouse');
  assert.strictEqual(created.body.brand, 'Logitech');
  assert.strictEqual(created.body.quantity, 25);

  const all = await request('GET', '/products');
  assert.strictEqual(all.status, 200);
  assert.ok(all.body.some((product) => product.id === id));

  const one = await request('GET', `/products/${id}`);
  assert.strictEqual(one.status, 200);
  assert.strictEqual(one.body.price, 15000);

  const updated = await request('PUT', `/products/${id}`, {
    name: 'Wireless mouse',
    price: 13500,
    category: 'Accessories',
    inStock: false,
  });
  assert.strictEqual(updated.status, 200);
  assert.strictEqual(updated.body.price, 13500);

  const deleted = await request('DELETE', `/products/${id}`);
  assert.strictEqual(deleted.status, 200);

  const gone = await request('GET', `/products/${id}`);
  assert.strictEqual(gone.status, 404);
});

test('invalid product is rejected', async () => {
  const result = await request('POST', '/products', { price: 100 });
  assert.strictEqual(result.status, 400);
});

test('unknown product returns 404', async () => {
  const result = await request('GET', '/products/999');
  assert.strictEqual(result.status, 404);
});
