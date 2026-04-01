# Onda Finance

Aplicacao web que simula um app bancario moderno com login mockado, dashboard financeiro, transferencia com validacao e testes automatizados.

## Stack

- React + TypeScript
- Vite
- Tailwind CSS
- CVA (`class-variance-authority`)
- shadcn/ui patterns + Radix UI
- React Router v6
- TanStack Query
- Zustand
- React Hook Form + Zod
- Axios
- Vitest

## Como rodar o projeto

### Requisitos

- Node.js 20+
- npm 10+

### Instalar dependencias

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

A aplicacao ficara disponivel em `http://localhost:5173`.

### Build de producao

```bash
npm run build
```

### Rodar lint

```bash
npm run lint
```

### Rodar testes

```bash
npm run test
```

## Credenciais mockadas

- E-mail: `demo@onda.com`
- Senha: `123456`

## Funcionalidades entregues

- Login mockado com persistencia de sessao via Zustand + `localStorage`
- Rotas protegidas com redirecionamento automatico
- Dashboard com saldo ocultavel
- Lista de transacoes mockadas com filtro por entradas e saidas
- Transferencia com validacao de saldo e campos obrigatorios
- Feedback visual para sucesso e erro
- Simulacao de API com Axios + delay artificial
- Teste automatizado cobrindo fluxo de transferencia

## Estrutura de pastas

```text
src/
├── components/
├── hooks/
├── lib/
├── pages/
├── schemas/
├── services/
├── store/
├── test/
└── types/
```

## Decisoes tecnicas adotadas

### 1. Mock de API com Axios real

Mesmo sem backend, o projeto usa um `axios.create()` com `adapter` customizado. Isso permite:

- manter o contrato de requisicoes assicronas como em um projeto real
- simular latencia de rede
- centralizar regras de login, dashboard e transferencia

### 2. React Query para o ciclo assincrono

O React Query foi usado para:

- buscar o snapshot inicial da conta
- executar login e transferencia como mutacoes
- manter o comportamento de loading, success e error states

### 3. Zustand como estado global da aplicacao

O Zustand gerencia:

- sessao autenticada
- saldo atual
- lista de transacoes
- preferencia de exibir ou ocultar saldo

Isso deixa os dados acessiveis entre dashboard e transferencia sem prop drilling.

### 4. Validacao com React Hook Form + Zod

O fluxo de transferencia foi desenhado para ter:

- validacao declarativa
- mensagens amigaveis
- limite dinamico com base no saldo atual
- controle simples de formularios com boa performance

### 5. UI baseada em componentes reutilizaveis

Foram criados componentes seguindo a ideia do ecossistema `shadcn/ui`:

- `Button`
- `Input`
- `Card`
- `Badge`
- `Alert`
- `Dialog`

Esses componentes usam CVA para variacoes visuais e Radix UI para acessibilidade no modal de confirmacao.

### 6. Responsividade mobile-first

O layout foi pensado primeiro para telas pequenas e depois expandido para desktop, mantendo:

- navegacao simples
- cards bem espaçados
- leitura clara dos dados financeiros

## Melhorias futuras

- adicionar extrato com busca textual e filtros por data
- incluir modo de agendamento de transferencia
- persistir saldo e transacoes localmente entre recarregamentos
- adicionar pagina de perfil e configuracoes de seguranca
- cobrir mais cenarios com testes de integracao e componentes
- implementar mascaras de moeda mais refinadas no input
- criar notificacoes toast e historico de operacoes recentes

## Seguranca

### Protecao contra engenharia reversa

Aplicacoes frontend sempre expoem parte do codigo ao cliente, mas algumas medidas ajudam a reduzir risco:

- minificacao e tree-shaking no build de producao
- ofuscacao opcional no pipeline de entrega, quando o custo de manutencao fizer sentido
- nao embutir segredos reais no frontend
- mover regras criticas de negocio para backend em um cenario real
- usar variaveis de ambiente apenas para configuracoes publicas, nunca para segredos

Importante: variaveis de ambiente em apps frontend nao sao seguras por si so, porque podem ser inspecionadas no bundle final.

### Protecao contra vazamento de dados

Boas praticas recomendadas para uma versao produtiva:

- trafego sempre em HTTPS
- tokens armazenados preferencialmente em cookies `httpOnly` no backend real
- evitar expor tokens sensiveis em `localStorage` quando houver backend
- sanitizar entradas exibidas na interface
- validar dados tanto no frontend quanto no backend
- aplicar politicas de CORS, rate limiting e auditoria no servidor
- mascarar dados sensiveis e limitar logs no cliente

### O que este projeto faz hoje

Como o desafio usa apenas dados mockados:

- nao existe backend real
- nao existem dados sensiveis reais
- a autenticacao e simulada apenas para experiencia de uso

## Testes

O projeto possui um teste com Vitest + Testing Library validando:

- bloqueio de transferencia acima do saldo
- abertura da confirmacao com dados validos
- atualizacao de saldo e transacoes apos sucesso

## Observacoes finais

- Os dados sao 100% mockados
- A sessao persiste localmente
- O saldo e a lista de transacoes sao controlados por Zustand
- O carregamento inicial usa React Query mesmo sem backend real
