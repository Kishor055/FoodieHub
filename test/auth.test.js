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

test('serves Firebase authentication assets and permits required Firebase endpoints', async () => {
  await withServer(async (baseUrl) => {
    const html = await fetch(baseUrl);
    const page = await html.text();
    assert.match(page, /Continue with Google/);

    const firebaseConfig = await fetch(`${baseUrl}/firebase-config.js`);
    assert.equal(firebaseConfig.status, 200);
    assert.match(await firebaseConfig.text(), /FOODIEHUB_FIREBASE_CONFIG/);

    const authModule = await fetch(`${baseUrl}/auth.js`);
    assert.equal(authModule.status, 200);
    assert.match(await authModule.text(), /signInWithPopup/);

    const policy = html.headers.get('content-security-policy');
    assert.match(policy, /https:\/\/www\.gstatic\.com/);
    assert.match(policy, /identitytoolkit\.googleapis\.com/);
    assert.match(policy, /frame-src[^;]*firebaseapp\.com/);
  });
});
