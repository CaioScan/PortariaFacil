import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../dist/server/index.js';

const request = path => worker.fetch(new Request(new URL(path, 'https://portaria.example')), {}, {});

test('Worker empacotado entrega painel, Swagger, contrato e central sem banco', async () => {
  const routes = new Map([
    ['/', ['text/html', /href="\/testes".*href="\/swagger"/]],
    ['/swagger', ['text/html', /swagger-ui-bundle\.js/]],
    ['/swagger/', ['text/html', /swagger-ui-bundle\.js/]],
    ['/swagger.html', ['text/html', /swagger-ui-bundle\.js/]],
    ['/swagger.js', ['text/javascript', /requestInterceptor/]],
    ['/swagger.css', ['text/css', /docs-header/]],
    ['/swagger-ui-bundle.js', ['text/javascript', undefined]],
    ['/swagger-ui.css', ['text/css', undefined]],
    ['/testes', ['text/html', /Central de testes/]],
    ['/testes/', ['text/html', /Central de testes/]],
    ['/testes.js', ['text/javascript', /\/api\/dashboard/]],
    ['/testes.css', ['text/css', undefined]],
  ]);
  for (const [route, [contentType, content]] of routes) {
    const response = await request(route);
    assert.equal(response.status, 200, route);
    assert.ok(response.headers.get('content-type').startsWith(contentType), route);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', route);
    const policy = response.headers.get('content-security-policy');
    assert.ok(policy.includes("connect-src 'self'"), route);
    assert.ok(!policy.match(/script-src[^;]*unsafe-inline/), route);
    assert.equal(policy.includes("'unsafe-inline'"), route.startsWith('/swagger') && contentType === 'text/html');
    const body = await response.text();
    assert.ok(body.length > 0, route);
    if (content) assert.match(body, content, route);
  }
  const response = await request('/openapi.json');
  assert.equal(response.status, 200);
  assert.ok(response.headers.get('content-type').startsWith('application/json'));
  assert.ok((await response.json()).paths['/api/login'].post);
});

test('downloads esperados são entregues e o modelo de ambiente não contém valores', async () => {
  for (const file of ['.env.example', 'README-n8n.md', 'schema_assistent_n8n.sql', 'docker-compose.yml', 'assistent_service_n8n.json', 'version.json']) {
    const response = await request('/downloads/' + file);
    assert.equal(response.status, 200, file);
    const body = await response.text();
    assert.ok(body.length > 0, file);
    if (file === '.env.example') {
      assert.deepEqual(body.trim().split(/\r?\n/), [
        'POSTGRES_PASSWORD=', 'REDIS_PASSWORD=', 'WHATSAPP_API_KEY=', 'WAHA_DASHBOARD_PASSWORD=',
      ]);
    }
    if (file === 'assistent_service_n8n.json') assert.equal(JSON.parse(body).active, false);
  }
});
