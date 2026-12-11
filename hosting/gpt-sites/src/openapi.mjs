const string = (maxLength, extra = {}) => ({ type: 'string', ...(maxLength ? { maxLength } : {}), ...extra });
const uuid = { type: 'string', format: 'uuid' };
const object = (properties, required = []) => ({ type: 'object', properties, ...(required.length ? { required } : {}) });
const ref = name => ({ $ref: `#/components/schemas/${name}` });
const json = schema => ({ 'application/json': { schema } });
const response = (description, schema = ref('Record')) => ({ description, content: json(schema) });
const errors = Object.fromEntries([400,401,403,404,405,409,413,415,429,500].map(status => [status, response({400:'Dados inválidos',401:'Sessão ausente, expirada ou credenciais inválidas',403:'Sem permissão, origem ou CSRF inválido',404:'Registro ou rota não encontrado',405:'Método não disponível',409:'Duplicidade, vínculo, retirada já concluída ou prévia expirada',413:'Limite de tamanho excedido',415:'Content-Type não suportado',429:'Limite de tentativas de login',500:'Falha interna'}[status], ref('Error'))]));
const pathId = { name: 'id', in: 'path', required: true, schema: uuid, description: 'UUID do registro.' };
const residentId = { ...pathId, schema: string(), description: 'Chave opaca retornada no campo id de GET /api/residents: base64url do JSON [bloco,andar,apartamento]. Não é UUID; não use o número do apartamento.' };
const operation = (tag, summary, { input, output = ref('Record'), created = false, parameters = [], description = '', anonymous = false } = {}) => ({
  tags: [tag], summary, description, ...(anonymous ? { security: [] } : {}),
  ...(parameters.length ? { parameters } : {}),
  ...(input ? { requestBody: { required: true, content: json(ref(input)) } } : {}),
  responses: { [created ? '201' : '200']: response('Operação concluída', output), ...errors },
});
const list = (tag, summary, schema = 'Record') => operation(tag, summary, { output: { type: 'array', items: ref(schema) } });
const residentProperties = { name: string(120), unitId: uuid, phone: string(20, { description: 'WhatsApp com DDD, normalizado em dígitos.' }), email: string(254, { description: 'E-mail opcional; pode ser vazio.' }), address: string(255), complement: string(100), active: { type: 'boolean' }, whatsappConsent: { type: 'boolean', description: 'Cadastro de consentimento, não implica envio de mensagem.' } };
const managerProperties = { name: string(120), email: string(254, { format: 'email' }), phone: string(20), active: { type: 'boolean' }, password: string(128, { minLength: 10, format: 'password', writeOnly: true }) };
const callProperties = { description: string(4000), location: string(200), residentId: string(undefined, { description: 'Opcional na abertura para área comum. Chave opaca do morador; não é alterada na atualização.' }), responsibleId: string(undefined, { description: 'UUID de responsável ativo retornado por /api/responsibles; vazio para não atribuído.' }), resolution: string(4000), reopenReason: string(1000), status: { type: 'string', enum: ['ABERTO','EM_ANDAMENTO','RESOLVIDO','CANCELADO'] } };

export const specification = {
  openapi: '3.0.3',
  info: { title: 'Portaria Fácil — API', version: '1.0.0', description: 'API do painel de moradores, síndicos, encomendas e chamados. Faça login no painel na mesma origem ou execute POST /api/login aqui. O navegador envia o cookie HttpOnly automaticamente. Antes de cada alteração, o Swagger busca /api/me e preenche X-CSRF-Token. Alterações atingem o banco real e exigem confirmação. Não há envio WhatsApp, push ou IA nestes endpoints. Exemplos são fictícios.' },
  servers: [{ url: '/', description: 'Mesmo servidor desta documentação' }],
  security: [{ cookieSession: [] }],
  tags: ['Autenticação','Resumo','Apartamentos','Moradores','Síndicos','Responsáveis','Encomendas','Chamados','Importação'].map(name => ({ name })),
  paths: {
    '/api/login': { post: operation('Autenticação','Entrar', { anonymous:true,input:'Login',output:ref('Ok'),description:'Define pf_session (HttpOnly, SameSite=Strict; Secure em HTTPS), válida por 8 horas. Até 10 falhas por origem de cliente em 15 minutos. Não usa Bearer token.' }) },
    '/api/me': { get: operation('Autenticação','Consultar sessão e token CSRF', { output:ref('Session') }) },
    '/api/logout': { post: operation('Autenticação','Encerrar sessão', { output:ref('Ok') }) },
    '/api/dashboard': { get: operation('Resumo','Totais do condomínio', { output:ref('Dashboard') }) },
    '/api/units': { get:list('Apartamentos','Listar apartamentos'),post:operation('Apartamentos','Cadastrar apartamento',{input:'UnitInput',created:true}) },
    '/api/units/{id}': { delete:operation('Apartamentos','Excluir apartamento sem morador vinculado',{parameters:[pathId],output:ref('Ok')}) },
    '/api/residents': { get:list('Moradores','Listar moradores'),post:operation('Moradores','Cadastrar morador',{input:'ResidentInput',created:true,description:'A base atual permite um morador por combinação bloco, andar e apartamento. WhatsApp é único.'}) },
    '/api/residents/{id}': { put:operation('Moradores','Editar morador',{parameters:[residentId],input:'ResidentInput'}),delete:operation('Moradores','Excluir morador sem histórico',{parameters:[residentId],output:ref('Ok'),description:'Com encomendas ou chamados vinculados, desative o cadastro em vez de excluir.'}) },
    '/api/managers': { get:list('Síndicos','Listar síndicos (somente administrador)'),post:operation('Síndicos','Cadastrar síndico (somente administrador)',{input:'ManagerCreate',created:true}) },
    '/api/managers/{id}': { put:operation('Síndicos','Editar síndico (somente administrador)',{parameters:[pathId],input:'ManagerUpdate',description:'Senha vazia mantém a atual. Desativação ou troca de senha revoga sessões.'}),delete:operation('Síndicos','Excluir síndico sem vínculos (somente administrador)',{parameters:[pathId],output:ref('Ok')}) },
    '/api/responsibles': { get:list('Responsáveis','Listar responsáveis para atribuição de chamados') },
    '/api/deliveries': { get:list('Encomendas','Listar até 500 encomendas mais recentes'),post:operation('Encomendas','Registrar chegada de encomenda',{input:'DeliveryInput',created:true,description:'Gera protocolo e código de retirada. Não envia notificação WhatsApp.'}) },
    '/api/deliveries/{id}/finalize': { post:operation('Encomendas','Confirmar retirada',{parameters:[pathId],input:'FinalizeInput',description:'Informa quem retirou e registra data e operador. Retirada duplicada retorna 409.'}) },
    '/api/calls': { get:list('Chamados','Listar até 500 chamados mais recentes'),post:operation('Chamados','Abrir chamado',{input:'CallCreate',created:true,description:'Status inicial ABERTO. Morador é opcional para problemas de área comum.'}) },
    '/api/calls/{id}': { get:list('Chamados','Consultar histórico de alterações do painel'),put:operation('Chamados','Atualizar chamado',{parameters:[pathId],input:'CallUpdate',description:'EM_ANDAMENTO e RESOLVIDO exigem responsável ativo. RESOLVIDO e CANCELADO exigem resolution. Para reabrir, use ABERTO e informe reopenReason.'}) },
    '/api/residents/import/template': { get:{tags:['Importação'],summary:'Baixar modelo CSV',responses:{200:{description:'Cabeçalho do CSV em UTF-8',content:{'text/csv':{schema:string()}}},...errors}} },
    '/api/residents/import/preview': { post:{...operation('Importação','Validar CSV/XLSX e criar prévia',{parameters:[{name:'X-File-Name',in:'header',required:true,schema:string(),description:'Nome com extensão .csv ou .xlsx, codificado com encodeURIComponent.'}],output:ref('ImportPreview'),description:'Arquivo binário, não multipart. Máximo 2 MB e 500 linhas de dados; primeira aba XLSX. Prévia válida dura 15 minutos e pertence ao operador. Duplicidades são ignoradas sem sobrescrever.'}),requestBody:{required:true,content:{'application/octet-stream':{schema:{type:'string',format:'binary'}}}}} },
    '/api/residents/import/confirm': { post:operation('Importação','Confirmar importação da prévia',{input:'ImportConfirm',output:ref('ImportResult')}) },
  },
  components: {
    securitySchemes: { cookieSession: { type:'apiKey',in:'cookie',name:'pf_session',description:'Obtido por POST /api/login. Cookie HttpOnly gerenciado pelo navegador, não cole token aqui.' } },
    schemas: {
      Record: { type:'object',additionalProperties:true,description:'Registro retornado pela base existente. Pode conter campos nativos em português e aliases do painel. Obtenha os IDs na listagem correspondente; não use os exemplos como dados reais.' },
      Error:object({error:string()},['error']), Ok:object({ok:{type:'boolean',example:true}},['ok']),
      Login:object({email:string(254,{format:'email'}),password:string(undefined,{format:'password',writeOnly:true})},['email','password']),
      Session:object({id:uuid,condominium_id:uuid,name:string(),email:string(),role:{type:'string',enum:['admin','sindico']},csrf_token:string(),condominium_name:string()}),
      Dashboard:object(Object.fromEntries(['residents','units','managers','calls','pending','delivered'].map(name=>[name,{type:'integer',minimum:0}]))),
      UnitInput:object({block:string(20,{example:'A'}),floor:string(20,{example:'2'}),apartment:string(20,{example:'201'})},['apartment']),
      ResidentInput:object(residentProperties,['name','unitId','phone','active','whatsappConsent']),
      ManagerCreate:object(managerProperties,['name','email','phone','active','password']),
      ManagerUpdate:object({...managerProperties,password:string(128,{format:'password',writeOnly:true,description:'Opcional; vazio mantém a senha. Se informada, mínimo 10 caracteres.'})},['name','email','phone','active']),
      DeliveryInput:object({residentId:string(),description:string(500,{example:'Caixa pequena — exemplo fictício'}),carrier:string(255),trackingCode:string(120)},['residentId','description']),
      FinalizeInput:object({receivedBy:string(120,{description:'Nome de quem efetivamente retirou.'})},['receivedBy']),
      CallCreate:object(Object.fromEntries(Object.entries(callProperties).filter(([key])=>!['status','reopenReason'].includes(key))),['description','location']),
      CallUpdate:object(callProperties,['description','location','status']),
      ImportConfirm:object({batchId:uuid,createUnits:{type:'boolean',enum:[true]}},['batchId','createUnits']),
      ImportPreview:object({rows:{type:'array',items:ref('Record')},counts:object({valid:{type:'integer'},skip:{type:'integer'},error:{type:'integer'}}),batchId:{...uuid,nullable:true}}),
      ImportResult:object({imported:{type:'integer'},skipped:{type:'integer'},createdUnits:{type:'integer'}}),
    },
  },
};
specification.paths['/api/calls/{id}'].get.parameters=[pathId];
