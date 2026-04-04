# PWS Project Context: Member Tenant API & Elementor-Lite Builder

This document serves as a high-level technical summary and guide for AI agents and developers working on the PWS Member API Services and its companion Elementor-lite Frontend.

## 1. Project Vision

The project aims to build a **JSON-Driven UI Builder ("Elementor-lite")** and its supporting **RESTful API Backend** tailored for **Tenant Members**.

- The **Frontend** allows tenants to customize their web pages dynamically via an "Edit Mode" featuring drag-and-drop components without re-deploying the app.
- The **Backend** centrally manages these customized JSON page configurations (`PageConfig`), handles tenant authentication, and maintains strict tenant data isolation.

## 2. Technical Stack

- **Framework**: Fastify
- **Language**: TypeScript
- **Database Module**: Drizzle ORM, PostgreSQL (Configurations stored via `jsonb` columns)

## 3. Core Architecture

- **JSON-driven UI Engine**: Page layouts and components are stored as JSON configs in the backend. The Next.js frontend resolves `PageConfig` via the `/[tenant]/[[...slug]]` catch-all route and dynamically renders the React tree.
- **Templates vs. Slots**: Predefined templates (like `TemplateA`) define the structural skeleton. "Slots" are flexible zones within templates where dynamic components (`blocks` like `CardInfo`, `SlideBanner`) are securely injected.
- **Multi-Tenancy Isolation**: Custom domains, settings, and JSON component data are heavily segmented per Tenant ID (row-level/app-level isolation) using JWT secure tokens.
- **CORS & Domain Masking**: Backend must strictly manage dynamic CORS to simultaneously support `localhost:3000` (development), frontend production domains, and tenant white-labeled custom domains.

## 4. API Services Required (Backend Roadmap)

The following REST API modules are crucial to supporting the Elementor-lite CMS:

1. **Auth & Authorization API**: `/auth/login`, `/auth/register`, `/auth/refresh-token`, `/auth/me`
2. **CMS & Page Management API (Crucial)**: CRUD operations on `/tenants/:tenantId/pages/:slug` to supply `PageConfig` to the SSR Frontend and handle real-time configurations on "Save".
3. **Tenant Settings API**: Manage global frontend configurations per tenant (e.g., metadata, typography, global styling).
4. **Media Management API**: Upload/list images via `/tenants/:tenantId/media` to inject assets into dynamic blocks.
5. **Form Submissions (Lead Gen)**: Public endpoints to handle website visitor messages, and private endpoints for members to view their collected leads.
6. **Template Registry API**: Expose standard layout wireframes to new members.
7. **Custom Domain / DNS API**: Verify settings for custom member CNAME/DNS mappings.

## 5. Strict Development Rules for AI Agents

1. **Embrace Open-Source Libraries**:
   Feel free to propose and install additional packages (via `npm install`) if an existing, well-maintained library perfectly solves a technical requirement in this project. Avoid reinventing the wheel from scratch.

## 6. Backend Architecture & Best Practices (Scalability, Security, Maintainability)

1. **Layered Architecture**:
   - Strictly separate concerns using a multi-layer approach: **Routes/Controllers** (handling HTTP requests & payload validations) -> **Services** (handling business logic) -> **Repositories/Data Access Layer** (managing Drizzle ORM queries).
   - Avoid writing database queries directly in the route handlers to ensure code modularity.
2. **Maintainability & Clean Code**:
   - Keep functions small, modular, and testable. Follow DRY (Don't Repeat Yourself) principles.
   - Utilize Fastify plugins (`fp`) to encapsulate distinct domain features and inject dependencies smoothly.
   - Implement centralized error handling to ensure consistent standard API responses and HTTP status codes.
3. **Scalability**:
   - **Stateless APIs**: Keep the API services strictly stateless, utilizing JWT authentication for requests, ensuring seamless horizontal scaling.
   - **Database Optimization**: Always utilize pagination for list endpoints (e.g., fetching pages, form submissions, media), and guarantee proper PostgreSQL indexing on `tenant_id`, `slug`, and other high-cardinality lookups.
4. **Security First**:
   - **Strict Data Isolation**: Enforce explicit `tenant_id` WHERE clauses on EVERY database query to prevent Cross-Tenant Data Spillage (Row-Level Security/Logic). Never trust frontend payloads for tenant association.
   - **Input Sanitization**: Employ stringent validation (Zod/JSON Schema) at the Fastify route level to reject unknown, malformed, or malicious payloads.
   - **Endpoint Protection**: Use proper authorization middleware and implement rate limiting on public-facing endpoints (e.g., lead capture forms) to avoid abuse.
5. **API Documentation & Standards**:
   - **Swagger/OpenAPI Generation**: Every time a new Fastify API route is created, it MUST be accompanied by its Swagger schema definition using `@fastify/swagger`.
   - **Consistent Responses**: Always define the standard success responses (e.g., `200 OK`, `201 Created`) as well as the common error HTTP responses (e.g., `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, `500 Internal Server Error`). Maintain a consistent JSON wrapper structure for all API outputs to ensure predictable parsing on the frontend.
