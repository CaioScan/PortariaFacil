window.addEventListener('DOMContentLoaded', () => {
  SwaggerUIBundle({
    url: '/openapi.json', dom_id: '#swagger-ui', deepLinking: true,
    validatorUrl: null, persistAuthorization: false, withCredentials: true,
    filter: true, docExpansion: 'none', displayRequestDuration: true,
    requestInterceptor: async request => {
      const url = new URL(request.url, location.origin);
      if (url.origin !== location.origin) throw new Error('Apenas a API deste site é permitida.');
      request.credentials = 'same-origin';
      if (['POST','PUT','DELETE','PATCH'].includes((request.method || 'GET').toUpperCase()) && url.pathname.startsWith('/api/')) {
        if (url.pathname !== '/api/login') {
          if (!window.confirm('Esta ação pode alterar dados reais do condomínio. Deseja executar?')) throw new Error('Operação cancelada.');
          const response = await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' });
          if (!response.ok) throw new Error('Faça login no painel ou execute POST /api/login antes de continuar.');
          const session = await response.json();
          request.headers['X-CSRF-Token'] = session.csrf_token;
        }
      }
      return request;
    },
  });
});
