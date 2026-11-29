# Project 3: Database-Driven REST API

## 1. Project Overview

**Project Name:** Database-Driven REST API  
**Project Type:** Backend REST API  
**Difficulty:** Intermediate  
**Primary Goal:** Build a production-oriented REST API using TypeScript, Express.js, PostgreSQL, and Prisma ORM.

This project will extend the knowledge gained from Project 2 by replacing the in-memory repository with a persistent PostgreSQL database.

The application must follow a clean, maintainable, scalable, and testable architecture.

## 2. Project Objectives

The primary objectives are:

1. Integrate PostgreSQL with an Express application.
2. Learn Prisma ORM and database management.
3. Design relational database schemas.
4. Implement database migrations and seed data.
5. Build database-driven CRUD operations.
6. Implement advanced filtering, searching, sorting, and pagination.
7. Understand database relationships and transactions.
8. Implement robust error handling.
9. Write unit and integration tests.
10. Generate and maintain OpenAPI documentation.
11. Prepare the application for production deployment.

## 3. Technology Stack

### Core Technologies
- Node.js
- TypeScript
- Express.js 5
- PostgreSQL
- Prisma ORM
- Prisma PostgreSQL Adapter

### Validation and Error Handling
- Zod
- Centralized Error Handling
- Custom Application Errors
- Standard API Response Format

### Testing
- Vitest
- Supertest
- Test Database

### Development Tools
- Docker
- Docker Compose
- dotenv
- ESLint
- Prettier
- Git and GitHub

### API Documentation
- OpenAPI 3.0
- Swagger UI
- Redocly CLI

## 4. Application Architecture

The application must follow this layered architecture:

Client  
→ Routes  
→ Middleware  
→ Controller  
→ Service  
→ Repository  
→ Prisma Client  
→ PostgreSQL

Each layer must have a clearly defined responsibility.

### Layer Responsibilities

**Routes**
- Define API endpoints.
- Connect middleware and controllers.

**Middleware**
- Request validation.
- Authentication-ready middleware structure.
- Error handling.
- Request logging.

**Controller**
- Handle HTTP requests and responses.
- Communicate with service layers.

**Service**
- Implement business logic.
- Coordinate repository operations.
- Handle business rules.

**Repository**
- Execute database queries.
- Isolate Prisma database operations from business logic.

**Prisma**
- Manage database access.
- Execute queries and transactions.
- Maintain type-safe database operations.

## 5. Functional Requirements

### Phase 1: Project Setup
- Initialize the TypeScript Express project.
- Configure ESM and NodeNext.
- Configure development and production scripts.
- Configure environment variables.
- Configure Docker Compose for PostgreSQL.

### Phase 2: PostgreSQL and Prisma Integration
- Connect PostgreSQL to the application.
- Install and configure Prisma ORM.
- Configure Prisma Client and PostgreSQL Adapter.
- Create the Prisma schema.
- Generate Prisma Client.
- Run database migrations.
- Implement database connection management.

### Phase 3: Database Schema Design
- Design relational database models.
- Define primary keys and foreign keys.
- Configure unique constraints.
- Configure indexes.
- Define one-to-one, one-to-many, and many-to-many relationships where appropriate.
- Implement database seed scripts.

### Phase 4: Database-Driven Product CRUD
Implement the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/products | Create product |
| GET | /api/v1/products | Get all products |
| GET | /api/v1/products/:id | Get product by ID |
| PATCH | /api/v1/products/:id | Update product |
| DELETE | /api/v1/products/:id | Delete product |

All CRUD operations must use PostgreSQL through Prisma.

### Phase 5: Advanced Query Features
- Pagination.
- Search.
- Category filtering.
- Minimum and maximum price filtering.
- Sorting by supported fields.
- Ascending and descending order.
- Combined filtering, sorting, and pagination.
- Efficient database queries.

### Phase 6: Database Relationships
- Create related database models.
- Implement foreign-key relationships.
- Query related records.
- Create nested records where appropriate.
- Understand relation loading and query optimization.

### Phase 7: Database Transactions
- Implement Prisma transactions.
- Handle multiple related database operations atomically.
- Understand rollback behavior.
- Handle database constraint errors.

### Phase 8: Error Handling and Validation
- Validate request bodies, parameters, and query strings using Zod.
- Handle Prisma known request errors.
- Handle unique constraint violations.
- Handle foreign-key constraint violations.
- Handle missing records.
- Maintain consistent API responses.

### Phase 9: Testing
- Unit-test service logic.
- Unit-test repository behavior where appropriate.
- Integration-test API endpoints.
- Test database operations.
- Test validation failures.
- Test pagination and filtering.
- Test database constraints.
- Test transaction behavior.
- Maintain reliable test isolation.

### Phase 10: API Documentation
- Document all endpoints using OpenAPI.
- Document request parameters.
- Document request and response schemas.
- Document error responses.
- Configure Swagger UI.
- Validate OpenAPI specifications.

### Phase 11: Production Readiness
- Configure production environment variables.
- Implement graceful server shutdown.
- Manage database connections correctly.
- Run production migrations.
- Build and start the production application.
- Verify production API behavior.
- Prepare deployment documentation.

## 6. Non-Functional Requirements

The application must:

- Use strict TypeScript.
- Follow separation of concerns.
- Avoid direct Prisma calls inside controllers.
- Use a repository pattern.
- Maintain reusable validation schemas.
- Provide consistent API responses.
- Prevent unhandled promise rejections.
- Use secure environment variable management.
- Avoid exposing database credentials.
- Include meaningful tests.
- Maintain clear documentation.

## 7. Expected Project Structure

The final structure should follow a maintainable modular architecture.

```text
project-3-database-rest-api/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── src/
│   ├── config/
│   ├── docs/
│   ├── middlewares/
│   ├── modules/
│   │   └── products/
│   │       ├── product.route.ts
│   │       ├── product.controller.ts
│   │       ├── product.service.ts
│   │       ├── product.repository.ts
│   │       ├── product.validation.ts
│   │       └── product.type.ts
│   ├── shared/
│   │   ├── errors/
│   │   ├── middlewares/
│   │   ├── responses/
│   │   └── types/
│   ├── app.ts
│   └── server.ts
├── tests/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

This is the proposed structure; it can evolve as the project requirements develop.

## 8. Development Rules

1. Complete one phase at a time.
2. Understand each technology before implementing it.
3. Explain why each package is needed.
4. Explain installation and configuration commands.
5. Provide complete code with exact file paths.
6. Explain important TypeScript concepts during implementation.
7. Test each feature before proceeding.
8. Do not skip database design.
9. Do not move to the next phase until the current phase works.
10. Use practical, real-world backend development patterns.

## 9. Out of Scope

The following features are intentionally excluded from this project:

- JWT Authentication.
- User registration and login.
- Role-Based Access Control.
- Payment integration.
- File uploads.
- AI features.
- Frontend development.

These features can be introduced in future projects.

## 10. Final Deliverables

At completion, the project must include:

- A working Express REST API.
- PostgreSQL database integration.
- Prisma ORM configuration.
- Database schema and migrations.
- Database seed functionality.
- Complete Product CRUD.
- Advanced filtering and pagination.
- Database relationships.
- Transaction implementation.
- Automated tests.
- Swagger documentation.
- Docker Compose configuration.
- Production-ready build.
- GitHub repository.
- Complete README documentation.

## 11. Success Criteria

The project will be considered complete when:

- All required endpoints work correctly.
- Data persists in PostgreSQL.
- Prisma migrations work correctly.
- Database relationships work correctly.
- Transactions behave correctly.
- Automated tests pass.
- TypeScript type checking passes.
- Production build succeeds.
- Swagger documentation is valid.
- Production server starts successfully.
- Project documentation is complete.

**Final Goal:** Develop a professional, database-driven REST API using TypeScript, Express, PostgreSQL, and Prisma ORM while gaining practical backend engineering experience.