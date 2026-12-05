const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const ROOT = __dirname;
const CONTENT_TYPES = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.webp', 'image/webp']
]);

function setSecurityHeaders(response) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  response.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' https://www.gstatic.com https://apis.google.com; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https://images.unsplash.com data:; connect-src 'self' http://127.0.0.1:8000 http://localhost:8000 https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://firebaseinstallations.googleapis.com https://accounts.google.com https://oauth2.googleapis.com; frame-src 'self' https://*.firebaseapp.com https://accounts.google.com https://*.google.com"
  );
}

async function handleRequest(request, response) {
  setSecurityHeaders(response);

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end('Method not allowed');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch (error) {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Invalid request path');
    return;
  }

  if (pathname === '/healthz') {
    const payload = JSON.stringify({ status: 'ok' });
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8'
    });
    response.end(request.method === 'HEAD' ? undefined : payload);
    return;
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const segments = requestedPath.split(/[\\/]+/);
  const candidate = path.resolve(ROOT, `.${requestedPath}`);
  const isWithinRoot = candidate === ROOT || candidate.startsWith(`${ROOT}${path.sep}`);
  const isHiddenPath = segments.some((segment) => segment.startsWith('.'));
  const contentType = CONTENT_TYPES.get(path.extname(candidate).toLowerCase());

  if (!isWithinRoot || isHiddenPath || !contentType) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  let contents;
  try {
    contents = await fs.readFile(candidate);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'EISDIR') {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found');
      return;
    }

    console.error(`Unable to serve ${requestedPath}:`, error);
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Internal server error');
    return;
  }

  response.writeHead(200, {
    'Cache-Control': 'no-cache',
    'Content-Length': contents.length,
    'Content-Type': contentType
  });
  response.end(request.method === 'HEAD' ? undefined : contents);
}

function createServer() {
  return http.createServer((request, response) => {
    handleRequest(request, response).catch((error) => {
      console.error('Unhandled request error:', error);
      if (!response.headersSent) {
        response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      response.end('Internal server error');
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError('PORT must be an integer between 0 and 65535.');
  }

  createServer().listen(port, () => {
    console.log(`FoodieHub is available at http://localhost:${port}`);
  });
}

module.exports = { createServer };
