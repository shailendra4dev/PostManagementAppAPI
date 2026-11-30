# Backend Architecture

The backend follows a layered architecture using Node.js, TypeScript, Express.js, and Apollo Server.

The architecture separates API handling, business logic, data access, validation, and application configuration.

![Backend App](./backend-architecture.png)

### Architecture Components

| Component | Responsibility |
|---|---|
| Client Application | Sends REST and GraphQL requests from the React frontend. |
| REST API Layer | Exposes HTTP endpoints using Express routes and controllers. |
| GraphQL API Layer | Defines GraphQL queries and mutations using Apollo Server. |
| Middleware Layer | Handles common request-processing concerns and REST error handling. |
| Controller Layer | Processes REST requests, validates input, and returns HTTP responses. |
| Resolver Layer | Maps GraphQL queries and mutations to service operations. |
| Service Layer | Contains business logic shared by REST controllers and GraphQL resolvers. |
| Repository Layer | Handles data access operations and isolates the application from the underlying data source. |
| Model Layer | Defines TypeScript interfaces and domain entities. |
| Validation Layer | Uses Zod to validate incoming application data. |
| Configuration Layer | Loads and validates environment variables. |
| Application Initialization | Configures Express, middleware, routes, and Apollo Server. |
| Server Initialization | Starts the HTTP server and handles graceful shutdown. |

### Architecture Layers

1. **API Layer:** Exposes REST and GraphQL endpoints to client applications.
2. **Controller Layer:** Handles REST request processing and HTTP responses.
3. **Resolver Layer:** Handles GraphQL queries and mutations.
4. **Service Layer:** Implements reusable business logic.
5. **Repository Layer:** Performs data access operations.
6. **Model Layer:** Defines application data structures and validation schemas.
7. **Middleware Layer:** Handles cross-cutting concerns such as REST error handling.
8. **Configuration Layer:** Manages environment-specific application settings.

### Application Request Flow

**REST API Flow:**

React Frontend → Express Routes → REST Controller → Service → Repository → Data Source

**GraphQL Flow:**

React Frontend → Apollo Server → GraphQL Resolver → Service → Repository → Data Source

### Shared Business Logic

Both REST controllers and GraphQL resolvers use the same service and repository layers.

This avoids duplicated business logic and ensures consistent application behavior regardless of the API approach used by the client.

### Data Storage

The current implementation uses an in-memory repository.

- No external database is currently configured.
- Seed data is loaded when the application starts.
- Data is shared between REST and GraphQL operations.
- All data changes are lost when the server restarts.
- The repository layer can later be extended to support PostgreSQL or another database.

### Key Architecture Principles

- Separation of concerns.
- Layered architecture.
- Shared business logic.
- Repository abstraction.
- Runtime input validation.
- Centralized REST error handling.
- Type safety.
- Maintainability and scalability.

## Project Structure

```text
.
├── src/
│   ├── config/
│   │   └── env.ts
│   ├── graphql/
│   │   ├── resolvers.ts
│   │   └── schema.ts
│   ├── middleware/
│   │   └── error.middleware.ts
│   ├── models/
│   │   ├── post.model.ts
│   │   └── post.schema.ts
│   ├── repositories/
│   │   └── post.repository.ts
│   ├── rest/
│   │   ├── post.controller.ts
│   │   └── post.routes.ts
│   ├── services/
│   │   └── post.service.ts
│   ├── utils/
│   │   └── app-error.ts
│   ├── app.ts
│   └── server.ts
├── .env
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── tsconfig.json
```

## File and Folder Responsibilities

### `src/`

Contains the backend application's source code, including API endpoints, business logic, data access, validation, configuration, and server initialization.

### `src/config/`

Contains application configuration and environment-specific settings.

| File | Responsibility |
|---|---|
| `env.ts` | Loads environment variables, validates their values, and exports a centralized configuration object for the application. |

### `src/graphql/`

Contains the GraphQL API definitions and resolver implementations.

| File | Responsibility |
|---|---|
| `resolvers.ts` | Implements GraphQL query and mutation operations by calling the appropriate service methods. |
| `schema.ts` | Defines the GraphQL schema, including object types, queries, mutations, and input types supported by the API. |

### `src/middleware/`

Contains reusable Express middleware functions that handle cross-cutting concerns across API requests.

| File | Responsibility |
|---|---|
| `error.middleware.ts` | Provides centralized Express error handling and returns consistent error responses to REST API clients. |

### `src/models/`

Contains the application's domain model definitions and data validation schemas.

| File | Responsibility |
|---|---|
| `post.model.ts` | Defines the TypeScript Post interface representing the structure of a post entity. |
| `post.schema.ts` | Defines Zod validation schemas for validating post data before processing create and update operations. |

### `src/repositories/`

Contains the data access layer responsible for interacting with the application's data source.

| File | Responsibility |
|---|---|
| `post.repository.ts` | Implements post data access operations such as retrieving, creating, updating, searching, and deleting posts. |

### `src/rest/`

Contains REST API route definitions and request-handling controllers.

| File | Responsibility |
|---|---|
| `post.controller.ts` | Handles incoming REST API requests, validates request data, invokes service methods, and returns HTTP responses. |
| `post.routes.ts` | Defines REST API endpoints for post-related operations and maps them to their corresponding controller methods. |

### `src/services/`

Contains the application's business logic and coordinates operations between API controllers, GraphQL resolvers, and repositories.

| File | Responsibility |
|---|---|
| `post.service.ts` | Implements post-related business operations and coordinates data access through the repository layer. |

### `src/utils/`

Contains reusable utility classes and functions shared across different backend modules.

| File | Responsibility |
|---|---|
| `app-error.ts` | Defines a custom application error class that carries an HTTP status code and an error message for consistent error handling. |

### `src/` Root Files

| File | Responsibility |
|---|---|
| `app.ts` | Creates and configures the Express application, registers middleware and REST routes, and initializes the Apollo GraphQL server. |
| `server.ts` | Serves as the application entry point by starting the HTTP server, listening on the configured port, and handling graceful shutdown signals. |

## Root Configuration Files

| File | Responsibility |
|---|---|
| `.env` | Stores local environment-specific configuration values such as application port, frontend URL, and GraphQL endpoint path. |
| `.env.example` | Provides a template of the required environment variables without exposing actual environment-specific values or secrets. |
| `.gitignore` | Specifies files and directories that Git should exclude from version control, such as dependencies, build output, and environment files. |
| `package-lock.json` | Locks the exact dependency versions to ensure consistent and reproducible package installations. |
| `package.json` | Defines project metadata, dependencies, development dependencies, and npm scripts for development, type checking, building, and running the backend. |
| `tsconfig.json` | Defines TypeScript compiler settings, including module configuration, strict type checking, source directories, and build output directories. |

## Technology Responsibilities

| Technology | Primary Responsibility |
|---|---|
| Node.js | Provides the JavaScript runtime environment for executing backend application code. |
| TypeScript | Provides static typing and compile-time type safety for backend code. |
| Express.js | Provides the HTTP framework for building REST APIs and managing middleware and routes. |
| Apollo Server | Implements the GraphQL server and processes GraphQL queries and mutations. |
| GraphQL | Provides a query language and API interface that allows clients to request specific data. |
| REST API | Provides resource-oriented HTTP endpoints for standard CRUD operations. |
| Zod | Provides runtime validation for incoming request data and application inputs. |
| dotenv | Loads environment variables from the `.env` file into the application environment. |
| UUID | Generates unique identifiers for newly created post records. |
| npm | Manages project dependencies and executes application scripts. |

## Backend Architecture Layers

The backend follows a layered architecture that separates API handling, business logic, and data access.

| Layer | Responsibility |
|---|---|
| API Layer | Exposes REST and GraphQL endpoints and handles incoming client requests. |
| Controller Layer | Handles REST request processing, input validation, service invocation, and HTTP responses. |
| Resolver Layer | Maps GraphQL queries and mutations to the appropriate service operations. |
| Service Layer | Contains business logic and coordinates operations between API handlers and repositories. |
| Repository Layer | Handles data access operations and isolates the application from the underlying data source. |
| Model Layer | Defines domain entities, TypeScript types, and runtime validation schemas. |
| Middleware Layer | Handles cross-cutting request-processing concerns such as centralized error handling. |
| Configuration Layer | Manages environment variables and centralized application configuration. |

## Application Request Flow

### REST API Request Flow

1. The client sends an HTTP request to an Express REST endpoint.
2. Express routes the request to the appropriate controller.
3. The controller validates incoming request data using the Zod schema where required.
4. The controller invokes the corresponding service method.
5. The service executes business logic and calls the repository.
6. The repository performs the required data access operation.
7. The result travels back through the service and controller.
8. The controller returns the appropriate HTTP response to the client.
9. If an error occurs, centralized error middleware handles the REST API error response.

### GraphQL Request Flow

1. The client sends a GraphQL query or mutation to the GraphQL endpoint.
2. Apollo Server validates the request against the GraphQL schema.
3. The corresponding resolver executes the requested operation.
4. The resolver validates input where required and invokes the appropriate service method.
5. The service executes business logic and calls the repository.
6. The repository performs the required data access operation.
7. The resolver returns the result to Apollo Server.
8. Apollo Server formats and sends the GraphQL response to the client.

## Architecture Principles

- **Separation of concerns:** Keeps API handling, business logic, data access, validation, and configuration in separate layers.
- **Layered architecture:** Organizes backend responsibilities into API, service, repository, and model layers.
- **Code reusability:** Shares business logic between REST controllers and GraphQL resolvers through a common service layer.
- **Single source of business logic:** Ensures REST and GraphQL operations use the same service and repository implementations.
- **Input validation:** Uses Zod to validate incoming data before executing business operations.
- **Centralized error handling:** Provides consistent error handling for REST API requests.
- **Type safety:** Uses TypeScript interfaces and strict compiler settings to catch type-related issues during development.
- **Maintainability:** Keeps modules focused and makes the application easier to test, debug, and extend.
- **Scalability:** Allows additional API endpoints, business features, and data sources to be introduced with minimal impact on existing layers.

## API Design

The application exposes both REST and GraphQL APIs through a single Node.js backend.

| Operation | API Approach | Endpoint |
|---|---|---|
| Retrieve all posts | REST | `GET /api/posts` |
| Retrieve a post by ID | REST | `GET /api/posts/:id` |
| Create a post | REST | `POST /api/posts` |
| Search posts | GraphQL | `POST /graphql` |
| Retrieve a post by ID | GraphQL | `POST /graphql` |
| Update a post | GraphQL | `POST /graphql` |
| Delete a post | GraphQL | `POST /graphql` |

Both REST and GraphQL APIs share the same service and repository layers, ensuring consistent business logic and data access.

## Data Storage

The current implementation uses an in-memory repository to store post records during application execution.

- No external database is currently configured.
- Seed data is loaded when the application starts.
- Data changes are available to both REST and GraphQL APIs while the server is running.
- All data changes are lost when the backend server restarts.

The repository layer can later be extended to use PostgreSQL or another database without requiring major changes to the API and service layers.