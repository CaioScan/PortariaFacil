import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('pacote online preserva fluxo inativo e não publica IDs de credenciais', async () => {
  const workflow = JSON.parse(await readFile(new URL('../release/assistent_service_n8n.json', import.meta.url), 'utf8'));
  assert.equal(workflow.active, false);
  assert.equal(workflow.pinData, undefined);
  assert.equal(workflow.meta, undefined);
  for (const node of workflow.nodes) {
    for (const credential of Object.values(node.credentials || {})) assert.equal(credential.id, undefined);
    for (const header of node.parameters.headerParameters?.parameters || []) assert.notEqual(header.name.toLowerCase(), 'x-api-key');
  }
  const find = workflow.nodes.find(node => node.name === 'Buscar Encomenda Pendente').parameters.query;
  assert.ok(find.includes('morador_autorizado'));
  assert.ok(!find.includes('fallback_lid'));
});

test('release identifica a main e não declara execução do Docker no site', async () => {
  const release = JSON.parse(await readFile(new URL('../release/version.json', import.meta.url), 'utf8'));
  assert.equal(release.source_commit, '56278d03ab5e80ac4da8447b05ea6f2c2bad21d6');
  assert.equal(release.n8n_execution, 'external_docker_required');
  assert.equal(release.whatsapp_sending_from_panel, false);
  const compose = await readFile(new URL('../release/docker-compose.yml', import.meta.url), 'utf8');
  assert.ok(compose.includes('${WHATSAPP_API_KEY:?'));
  assert.ok(compose.includes('127.0.0.1:5678:5678'));
});
