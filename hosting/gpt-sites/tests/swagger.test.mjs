import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import SwaggerParser from '@apidevtools/swagger-parser';
import { specification } from '../src/openapi.mjs';

test('OpenAPI válido e somente operações implementadas', async () => {
  await SwaggerParser.validate(structuredClone(specification));
  assert.equal(Object.keys(specification.paths).length, 18);
  assert.equal(specification.paths['/api/calls/{id}'].get.parameters[0].name, 'id');
  assert.equal(specification.paths['/api/units/{id}'].put, undefined);
  assert.equal(specification.paths['/api/deliveries/{id}'], undefined);
  assert.equal(specification.paths['/api/login'].post.security.length, 0);
  assert.equal(specification.paths['/api/residents/import/preview'].post.requestBody.content['application/octet-stream'].schema.format, 'binary');
});

async function interceptor({ confirm = true, authenticated = true } = {}) {
  let configuration;
  let calls = 0;
  const source = await readFile(new URL('../src/public/swagger.js', import.meta.url), 'utf8');
  runInNewContext(source, {
    URL, location: { origin: 'https://portaria.example' },
    window: { addEventListener: (name, callback) => callback(), confirm: () => confirm },
    SwaggerUIBundle: value => { configuration = value; },
    fetch: async () => { calls++; return { ok: authenticated, json: async () => ({ csrf_token: 'teste-csrf' }) }; },
  });
  return { run: configuration.requestInterceptor, get calls() { return calls; }, configuration };
}

test('consultas e login usam cookie, sem buscar CSRF nem expor senha padrão', async () => {
  const fixture = await interceptor();
  const login = await fixture.run({ url: '/api/login', method: 'POST', headers: {} });
  assert.equal(login.credentials, 'same-origin');
  await fixture.run({ url: '/api/residents', method: 'GET', headers: {} });
  await fixture.run({ url: '/openapi.json', headers: {} });
  assert.equal(fixture.calls, 0);
  assert.equal(fixture.configuration.validatorUrl, null);
  await assert.rejects(() => fixture.run({ url: 'https://externo.example', method: 'GET' }), /Apenas/);
});

test('alterações confirmadas recebem CSRF da sessão atual', async () => {
  const fixture = await interceptor();
  const request = await fixture.run({ url: '/api/residents', method: 'POST', headers: {} });
  assert.equal(request.headers['X-CSRF-Token'], 'teste-csrf');
  assert.equal(fixture.calls, 1);
});

test('cancelamento e sessão ausente bloqueiam alterações antes do envio', async () => {
  const cancelled = await interceptor({ confirm: false });
  await assert.rejects(() => cancelled.run({ url: '/api/units/123', method: 'DELETE', headers: {} }), /cancelada/);
  assert.equal(cancelled.calls, 0);
  const anonymous = await interceptor({ authenticated: false });
  await assert.rejects(() => anonymous.run({ url: '/api/calls', method: 'POST', headers: {} }), /Faça login/);
});
