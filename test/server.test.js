const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const { createServer } = require('../server');

async function withServer(run) {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();

  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    server.close();
    await once(server, 'close');
  }
}

test('serves the storefront and its assets with security headers', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(baseUrl);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.match(html, /FoodieHub — Discover/);
    assert.match(response.headers.get('content-security-policy'), /127\.0\.0\.1:8000/);
    assert.match(html, /Find your next getaway/);

    const stylesheet = await fetch(`${baseUrl}/style.css`);
    assert.equal(stylesheet.status, 200);
    assert.match(stylesheet.headers.get('content-type'), /text\/css/);
  });
});

test('provides a health check and rejects unsupported methods and paths', async () => {
  await withServer(async (baseUrl) => {
    const health = await fetch(`${baseUrl}/healthz`);
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { status: 'ok' });

    const unsupportedMethod = await fetch(baseUrl, { method: 'POST' });
    assert.equal(unsupportedMethod.status, 405);
    assert.equal(unsupportedMethod.headers.get('allow'), 'GET, HEAD');

    const privateFile = await fetch(`${baseUrl}/package.json`);
    assert.equal(privateFile.status, 404);

    const missingFile = await fetch(`${baseUrl}/missing.js`);
    assert.equal(missingFile.status, 404);
  });
});
