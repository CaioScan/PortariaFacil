document.getElementById('check').addEventListener('click', async event => {
  const button = event.currentTarget;
  const status = document.getElementById('connection');
  button.disabled = true;
  status.textContent = 'Conferindo sessão e consulta ao banco…';
  try {
    const response = await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' });
    if (response.status === 401) {
      status.textContent = 'O serviço respondeu. Faça login no painel e volte aqui para verificar a conexão com o banco.';
      return;
    }
    if (!response.ok) throw new Error();
    const dashboard = await fetch('/api/dashboard', { credentials: 'same-origin', cache: 'no-store' });
    if (!dashboard.ok) throw new Error();
    const totals = await dashboard.json();
    status.textContent = `Sessão válida e consulta PostgreSQL concluída. ${totals.residents} moradores ativos; ${totals.pending} encomendas pendentes; ${totals.calls} chamados em aberto. Isso não comprova envio WhatsApp ou execução do n8n.`;
  } catch {
    status.textContent = 'Não foi possível confirmar a conexão. Confira o login ou tente novamente. Nenhum registro foi alterado.';
  } finally { button.disabled = false; }
});
