# Gangah App API

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">API REST para aplicativo Gangah - Sistema de gerenciamento de eventos, registros e produtos com dashboard administrativo e aplicativo mobile.</p>

## Descrição

A Gangah App API é uma API RESTful construída com NestJS que fornece backend para um sistema de gerenciamento de eventos. O sistema consiste em duas partes principais:

- **Dashboard Administrativo**: Interface para administradores gerenciarem eventos, produtos, registros e usuários
- **Aplicativo Mobile**: Interface para alunos e embaixadores acessarem eventos, fazerem registros, check-ins e visualizarem produtos

## Tecnologias

- **Framework**: NestJS (Node.js)
- **Linguagem**: TypeScript
- **Banco de Dados**: MySQL com TypeORM
- **Autenticação**: JWT (JSON Web Tokens)
- **Documentação**: Swagger/OpenAPI
- **Validação**: class-validator e class-transformer
- **OAuth**: Google OAuth Integration

## Funcionalidades do Dashboard Administrativo

O dashboard administrativo fornece endpoints protegidos por autenticação JWT para gerenciamento completo do sistema.

### Autenticação
- **POST /api/auth/login** - Login de administradores
- **POST /api/auth/refresh** - Renovação de token de acesso
- **POST /api/auth/logout** - Logout de administradores

### Gerenciamento de Eventos
- **GET /api/events** - Listar todos os eventos com paginação
- **GET /api/events/:id** - Obter detalhes de um evento específico
- **POST /api/events** - Criar novo evento
- **PUT /api/events/:id** - Atualizar evento existente
- **DELETE /api/events/:id** - Deletar evento

### Gerenciamento de Produtos
- **GET /api/products** - Listar todos os produtos com paginação
- **GET /api/products/:id** - Obter detalhes de um produto específico
- **POST /api/products** - Criar novo produto
- **PUT /api/products/:id** - Atualizar produto existente
- **DELETE /api/products/:id** - Deletar produto

### Gerenciamento de Registros
- **GET /api/registrations** - Listar todos os registros com paginação
- **POST /api/registrations** - Criar novo registro
- **PATCH /api/registrations/:id/confirm** - Confirmar registro
- **PATCH /api/registrations/:id/reject** - Rejeitar registro
- **PATCH /api/registrations/:id/cancel** - Cancelar registro

## Funcionalidades do Aplicativo Mobile

O aplicativo mobile fornece endpoints para alunos e embaixadores interagirem com o sistema.

### Autenticação
- **POST /app/auth/login** - Login de alunos/embajadores
- **POST /app/auth/google** - Login com Google OAuth
- **POST /app/auth/register** - Registro de novos alunos
- **POST /app/auth/refresh** - Renovação de token de acesso
- **POST /app/auth/logout** - Logout de usuários

### Eventos
- **GET /app/events** - Listar todos os eventos disponíveis
- **GET /app/events/upcoming** - Listar próximos eventos
- **GET /app/events/:id** - Obter detalhes de um evento específico

### Registros
- **GET /app/registrations** - Listar registros do usuário autenticado
- **POST /app/registrations** - Criar novo registro em evento
- **PATCH /app/registrations/:id/cancel** - Cancelar registro do usuário

### Check-ins
- **GET /app/checkins** - Listar check-ins do usuário
- **POST /app/checkins** - Criar novo check-in em evento
- **GET /app/checkins/event/:eventId** - Listar check-ins de um evento específico

### Produtos
- **GET /app/products** - Listar todos os produtos disponíveis
- **GET /app/products/category/:category** - Listar produtos por categoria

### Embaixador
- **GET /app/ambassador/profile** - Obter perfil do embaixador (protegido)

## Instalação

```bash
$ npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis de ambiente:

```env
PORT=3000
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USERNAME=root
DATABASE_PASSWORD=your_password
DATABASE_NAME=gangah_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=15m
JWT_REFRESH_EXPIRATION=7d
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## Execução do Projeto

```bash
# desenvolvimento
$ npm run start

# modo watch (desenvolvimento com auto-reload)
$ npm run start:dev

# modo debug
$ npm run start:debug

# modo produção
$ npm run start:prod
```

## Docker

O projeto inclui suporte para Docker com os seguintes comandos:

```bash
# Construir containers
$ npm run docker:build

# Iniciar containers
$ npm run docker:up

# Parar containers
$ npm run docker:down

# Ver logs
$ npm run docker:logs

# Status dos containers
$ npm run docker:ps

# Reiniciar containers
$ npm run docker:restart

# Limpar tudo (reconstruir do zero)
$ npm run docker:clean
```

## Documentação da API

A documentação Swagger está disponível após iniciar a aplicação em:

```
http://localhost:3000/api-docs
```

A documentação inclui informações detalhadas sobre todos os endpoints, parâmetros, respostas e exemplos de uso.

## Testes

```bash
# testes unitários
$ npm run test

# testes e2e
$ npm run test:e2e

# cobertura de testes
$ npm run test:cov

# testes em modo watch
$ npm run test:watch

# testes em modo debug
$ npm run test:debug
```

## Linting

```bash
# Executar lint e corrigir problemas automaticamente
$ npm run lint
```

## Estrutura do Projeto

```
src/
├── application/           # Casos de uso e DTOs
│   ├── dto/              # Data Transfer Objects
│   └── use-cases/        # Lógica de negócio
├── domain/               # Entidades de domínio
├── infrastructure/       # Configurações e implementações técnicas
│   ├── auth/            # Autenticação JWT
│   ├── exceptions/      # Filtros de exceções
│   └── persistence/     # Configuração de banco de dados
├── presentation/         # Controllers e módulos
│   ├── controllers/     # Controladores API e App
│   └── modules/         # Módulos de apresentação
├── app.module.ts        # Módulo principal
└── main.ts              # Ponto de entrada
```

## Arquitetura

O projeto segue uma arquitetura em camadas com separação clara de responsabilidades:

- **Domain Layer**: Entidades de domínio e regras de negócio
- **Application Layer**: Casos de uso e DTOs
- **Infrastructure Layer**: Implementações técnicas (banco de dados, autenticação)
- **Presentation Layer**: Controllers e módulos de apresentação

## Segurança

- Autenticação via JWT tokens
- Proteção de rotas administrativas com guards
- Validação de dados com class-validator
- Hash de senhas com bcrypt
- Integração com Google OAuth

## Próximos Passos

Funcionalidades planejadas para implementação futura:

- [ ] Implementação completa de refresh token
- [ ] Implementação de logout
- [ ] Sistema de notificações
- [ ] Upload de imagens para eventos e produtos
- [ ] Relatórios e analytics
- [ ] Integração com gateways de pagamento
- [ ] Sistema de avaliações e comentários
- [ ] Chat/mensagens entre usuários

## Recursos

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [Swagger/OpenAPI](https://swagger.io)
- [Passport.js](http://www.passportjs.org)

## Licença

Projeto privado - Todos os direitos reservados.
