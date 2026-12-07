/**
 * TERRÀ Bistro API + static server.
 *
 * Zero-dependency Node server that:
 * - stores admin-edited site data (menu, tables, contacts) in data/site-data.json;
 * - protects writes with a password login that issues short-lived HMAC tokens;
 * - serves the production build from dist/ with SPA fallback in production.
 *
 * Environment variables:
 *   PORT            – HTTP port (default 8787)
 *   ADMIN_LOGIN     – admin login (default "admin")
 *   ADMIN_PASSWORD  – admin password (default "terra-admin", change in production!)
 *   ADMIN_SECRET    – token signing secret (random per start when unset)
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const PORT = Number(process.env.PORT || 8787);
const ROOT = resolve(import.meta.dirname, '..');
const DIST_DIR = join(ROOT, 'dist');
const DATA_DIR = join(ROOT, 'data');
const DATA_FILE = join(DATA_DIR, 'site-data.json');

const ADMIN_LOGIN = process.env.ADMIN_LOGIN || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'terra-admin';
const SECRET = process.env.ADMIN_SECRET || randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 25 * 1024 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
};

/* ---------------------------------------------------------------- auth -- */

function signToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + TOKEN_TTL_MS })).toString(
    'base64url',
  );
  const signature = createHmac('sha256', SECRET).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function verifyToken(token) {
  if (typeof token !== 'string') return false;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;

  const expected = createHmac('sha256', SECRET).update(payload).digest('base64url');
  const given = Buffer.from(signature);
  const wanted = Buffer.from(expected);
  if (given.length !== wanted.length || !timingSafeEqual(given, wanted)) return false;

  try {
    const { exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof exp === 'number' && exp > Date.now();
  } catch {
    return false;
  }
}

function readBearerToken(request) {
  const header = request.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : '';
}

function checkCredentials(login, password) {
  const givenLogin = Buffer.from(String(login ?? ''));
  const wantedLogin = Buffer.from(ADMIN_LOGIN);
  const givenPassword = Buffer.from(String(password ?? ''));
  const wantedPassword = Buffer.from(ADMIN_PASSWORD);

  const loginOk =
    givenLogin.length === wantedLogin.length && timingSafeEqual(givenLogin, wantedLogin);
  const passwordOk =
    givenPassword.length === wantedPassword.length &&
    timingSafeEqual(givenPassword, wantedPassword);

  return loginOk && passwordOk;
}

/* ----------------------------------------------- login rate limiting -- */

const loginAttempts = new Map(); // ip -> { count, resetAt }
const MAX_ATTEMPTS = 10;
const ATTEMPT_WINDOW_MS = 5 * 60 * 1000;

function clientIp(request) {
  return request.socket.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < Date.now()) return false;
  return entry.count >= MAX_ATTEMPTS;
}

function recordFailedAttempt(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + ATTEMPT_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

/* ------------------------------------------------------------- helpers -- */

function sendJson(response, status, payload) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  response.end(body);
}

function readJsonBody(request) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    request.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { statusCode: 413 }));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      if (chunks.length === 0) return resolveBody({});
      try {
        resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(Object.assign(new Error('Invalid JSON'), { statusCode: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function readSiteData() {
  try {
    return JSON.parse(readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return null;
  }
}

function writeSiteData(data) {
  mkdirSync(DATA_DIR, { recursive: true });
  const tempFile = `${DATA_FILE}.${process.pid}.tmp`;
  writeFileSync(tempFile, JSON.stringify(data), 'utf8');
  renameSync(tempFile, DATA_FILE);
}

function isValidSiteData(data) {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.dishes) || !Array.isArray(data.tables)) return false;
  if (!data.settings || typeof data.settings !== 'object') return false;

  const dishOk = data.dishes.every(
    (dish) =>
      dish &&
      typeof dish === 'object' &&
      typeof dish.id === 'string' &&
      typeof dish.price === 'number' &&
      typeof dish.image === 'string' &&
      dish.name &&
      typeof dish.name === 'object',
  );
  const tableOk = data.tables.every(
    (table) =>
      table &&
      typeof table === 'object' &&
      typeof table.id === 'string' &&
      typeof table.number === 'string' &&
      Number.isFinite(table.seats) &&
      Number.isFinite(table.x) &&
      Number.isFinite(table.y) &&
      Number.isFinite(table.width) &&
      Number.isFinite(table.height),
  );
  return dishOk && tableOk && data.dishes.length <= 500 && data.tables.length <= 200;
}

/* -------------------------------------------------------------- routes -- */

async function handleApi(request, response) {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  const path = url.pathname;

  if (path === '/api/health' && request.method === 'GET') {
    return sendJson(response, 200, { ok: true, authRequired: true });
  }

  if (path === '/api/admin/login' && request.method === 'POST') {
    const ip = clientIp(request);
    if (isRateLimited(ip)) {
      return sendJson(response, 429, { error: 'Слишком много попыток. Повторите позже.' });
    }
    let body;
    try {
      body = await readJsonBody(request);
    } catch (error) {
      return sendJson(response, error.statusCode || 400, { error: 'Некорректный запрос.' });
    }
    if (!checkCredentials(body.login, body.password)) {
      recordFailedAttempt(ip);
      return sendJson(response, 401, { error: 'Неверный логин или пароль.' });
    }
    loginAttempts.delete(ip);
    return sendJson(response, 200, { token: signToken() });
  }

  if (path === '/api/site-data' && request.method === 'GET') {
    const data = readSiteData();
    response.setHeader('Cache-Control', 'no-store');
    return sendJson(response, 200, data);
  }

  if (path === '/api/site-data' && request.method === 'PUT') {
    if (!verifyToken(readBearerToken(request))) {
      return sendJson(response, 401, { error: 'Требуется вход в админ-панель.' });
    }
    let body;
    try {
      body = await readJsonBody(request);
    } catch (error) {
      return sendJson(response, error.statusCode || 400, { error: 'Некорректный запрос.' });
    }
    if (!isValidSiteData(body)) {
      return sendJson(response, 422, { error: 'Данные сайта имеют неверный формат.' });
    }
    writeSiteData(body);
    return sendJson(response, 200, { ok: true });
  }

  return sendJson(response, 404, { error: 'Not found' });
}

function serveStatic(request, response, urlPath) {
  let filePath = join(DIST_DIR, normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, ''));

  if (!filePath.startsWith(DIST_DIR)) {
    response.writeHead(403);
    return response.end('Forbidden');
  }

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, 'index.html');
  }

  const hasExtension = extname(filePath) !== '';
  if (!existsSync(filePath) && !hasExtension) {
    // SPA fallback for client-side routes such as /menu or /admin.
    filePath = join(DIST_DIR, 'index.html');
  }

  if (!existsSync(filePath)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return response.end('Not found');
  }

  const isHtml = extname(filePath) === '.html';
  response.writeHead(200, {
    'Content-Type': MIME_TYPES[extname(filePath)] || 'application/octet-stream',
    'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=3600',
  });
  createReadStream(filePath).pipe(response);
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

    if (url.pathname.startsWith('/api/')) {
      await handleApi(request, response);
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405);
      return response.end('Method not allowed');
    }

    if (!existsSync(DIST_DIR)) {
      return sendJson(response, 200, {
        ok: true,
        message: 'TERRÀ API is running. Build the site with "npm run build" to serve it here.',
      });
    }

    serveStatic(request, response, url.pathname);
  } catch (error) {
    console.error(error);
    if (!response.headersSent) sendJson(response, 500, { error: 'Internal server error' });
    else response.end();
  }
});

server.listen(PORT, () => {
  console.log(`TERRÀ server listening on http://localhost:${PORT}`);
  if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_LOGIN) {
    console.log('Admin login/password: "admin" / "terra-admin" (set ADMIN_LOGIN and ADMIN_PASSWORD to change them)');
  }
});
