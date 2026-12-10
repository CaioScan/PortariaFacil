import { execFileSync } from 'node:child_process';

const commit = process.argv[2] || '82c9a137a2122f1b7f0f9e79e34f16b48d1f623f';
if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error('Informe um SHA completo de 40 caracteres.');
const git = args => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
git(['cat-file', '-e', `${commit}^{commit}`]);
git(['merge-base', '--is-ancestor', commit, 'origin/main']);
const required = ['README.md','AGENTS.md','docs/produto/lean-canvas.md','docs/produto/hipotese.md','docs/produto/prd-v0.md'];
const contents = new Map(required.map(file => [file, git(['show', `${commit}:${file}`])]));
for (const [file, content] of contents) {
  if (!content) throw new Error(`Artefato vazio: ${file}`);
  console.log(`PRESENTE: ${file}`);
}
const roles = [
  ['Caio Scandiuzzi Valente Coimbra','Tech Lead'],
  ['Aldenir Rodrigues Almeida','Quality & Ops'],
  ['Renildo da Silva Santos Junior','Product Owner'],
];
for (const [name, role] of roles) {
  if (!contents.get('README.md').includes(`| ${name} | ${role} |`)) throw new Error(`Papel não explicitado na tabela: ${name}`);
  console.log(`PAPEL: ${role}`);
}
for (const number of [1,2,3,4,5,6]) {
  if (!contents.get('docs/produto/prd-v0.md').includes(`## ${number}. `)) throw new Error(`Pilar ausente no PRD: ${number}`);
}
console.log(`Referência estrutural validada: ${commit}`);
console.log('Isso não comprova prazo, aprovação acadêmica, entrevistas ou testes de produto. Nenhuma tag foi criada.');
