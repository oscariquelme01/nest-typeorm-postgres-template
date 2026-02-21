# NestJS + TypeORM + PostgreSQL Template

A production-ready template for building NestJS applications with TypeORM and PostgreSQL. This template provides a solid foundation with clean architecture patterns, transaction management, and Docker support.

## Features

### Architecture

- **Clean Architecture** with domain, application, and infrastructure layers
- **Repository Pattern** abstraction over TypeORM
- **Dependency Injection** using NestJS providers
- **Base Entity** with soft deletes and optimistic locking (versioning)

### Database

- **PostgreSQL** with TypeORM ORM
- **Migrations** support with timestamp-based naming
- **Automatic fields creation** (createdAt, version, deletedAt...)
- **UUID Primary Keys**

### Transaction Management

- **AsyncLocalStorage-based** transaction context
- Automatic transaction propagation across repository calls
- Support for manual transaction control (start/commit/rollback)

### Docker Support

- **Docker Compose** for local development
- Multi-stage Dockerfile for production builds
- PostgreSQL container with persistent storage

### Code Quality

- **ESLint** with TypeScript support
- **Prettier** for code formatting
- **Path aliases** configured (`src/*`)

### Development Tools

- Hot reload in development mode
- Environment-based configuration (dev/prod)
- CORS enabled by default

## Project Structure

```
src/
├── config/
│   └── env.ts              # Environment configuration
├── common/
│   └── app-constants.ts    # Application constants (module names)
├── db/
│   ├── domain/
│   │   ├── base.entity.ts           # Base model type
│   │   ├── base.repository.interface.ts  # Repository interface
│   │   └── transaction-manager.interface.ts
│   └── infrastructure/
│       ├── typeorm-config.ts        # TypeORM configuration
│       ├── typeorm-base.repository.ts    # Base repository implementation
│       ├── typeorm-base.schema.ts   # Base schema (id, timestamps, soft deletes, version)
│       ├── typeorm-transaction-manager.ts
│       └── typeorm-transaction-context.ts
├── migrations/
│   └── *.ts                 # Database migrations
├── example/                 # Example feature module
│   ├── domain/
│   │   ├── example.entity.ts           # Domain entity interface
│   │   ├── example-provider.interface.ts
│   │   └── example.repository.interface.ts  # Repository interface
│   ├── application/
│   │   └── example.use-case.ts
│   ├── infrastructure/
│   │   ├── example.schema.ts     # TypeORM EntitySchema
│   │   ├── example.controller.ts
│   │   ├── example.adapter.ts
│   │   └── typeorm-example.repository.ts  # Repository implementation
│   └── example.module.ts
├── app.module.ts
└── main.ts
```

## Getting Started

### Prerequisites

- Node.js 22+
- Docker & Docker Compose
- npm

### Installation

```bash
npm install
```

### Environment Setup

Copy the development environment file:

```bash
cp .env.example env/.env.dev
cp .env.example env/.env.prod
```

Configure the following variables:

| Variable      | Description       |
| ------------- | ----------------- |
| `NODE_ENV`    | Environment       |
| `PORT`        | Server port       |
| `DB_HOST`     | Database host     |
| `DB_PORT`     | Database port     |
| `DB_NAME`     | Database name     |
| `DB_USERNAME` | Database user     |
| `DB_PASSWORD` | Database password |

## Development

### Start PostgreSQL with Docker

```bash
# Start only PostgreSQL
npm run docker:up:db

# Start PostgreSQL and API
npm run docker:up:all

# Stop PostgreSQL
npm run docker:down:db

# Stop all
npm run docker:down:all
```

### Start Development Server

```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## Migrations

### Generate a Migration

```bash
npm run migrations:generate:dev -- src/migrations/YourMigrationName
```

### Run Migrations

```bash
# Development
npm run migrations:run:dev

# Production
npm run migrations:run:prod
```

### Show Migration Status

```bash
npm run migrations:show:dev
npm run migrations:show:prod
```

## Production Build

```bash
npm run build
npm run start:prod
```

### Docker Production

```bash
cd docker
docker compose up --build
```

## Testing

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov
```

## Code Quality

```bash
# Lint
npm run lint

# Format
npm run format
```

## Architecture Patterns

### Creating a New Feature (with Entity + Repository)

1. **Define Module Constant** - Add to `src/common/app-constants.ts`

   ```typescript
   export const APP_MODULES = {
     EXAMPLE: 'example',
     FEATURE: 'feature'
   }
   ```

2. **Domain Layer** - Entity interface and Repository interface

   ```typescript
   // src/feature/domain/feature.entity.ts
   export interface Feature extends BaseEntity {
     name: string
     // ... other fields
   }
   ```

   ```typescript
   // src/feature/domain/feature.repository.interface.ts
   import { BaseRepository } from 'src/db/domain/base.repository.interface'
   import { Feature } from './feature.entity'

   export interface FeatureRepository extends BaseRepository<Feature> {
     findByName(name: string): Promise<Feature | null>
   }
   ```

3. **Infrastructure Layer** - TypeORM Schema and Repository Implementation

   ```typescript
   // src/feature/infrastructure/feature.schema.ts
   import { EntitySchema } from 'typeorm'
   import { Feature } from '../domain/feature.entity'
   import { APP_MODULES } from 'src/common/app-constants'
   import BaseSchema from 'src/db/infrastructure/typeorm-base.schema'

   const FeatureSchema = new EntitySchema<Feature>({
     name: APP_MODULES.FEATURE,
     tableName: APP_MODULES.FEATURE,
     columns: {
       ...BaseSchema,
       name: { type: String },
     },
   })
   export default FeatureSchema
   ```

   ```typescript
   // src/feature/infrastructure/typeorm-feature.repository.ts
   import { TypeORMBaseRepository } from 'src/db/infrastructure/typeorm-base.repository'
   import { Feature } from '../domain/feature.entity'
   import { FeatureRepository } from '../domain/feature.repository.interface'

   export class TypeORMFeatureRepository
     extends TypeORMBaseRepository<Feature>
     implements FeatureRepository
   {
     async findByName(name: string): Promise<Feature | null> {
       return this.findOneBy({ name })
     }
   }
   ```

4. **Application Layer** - Business logic

   ```typescript
   // src/feature/application/feature.use-case.ts
   @Injectable()
   export class FeatureUseCase {
     constructor(
       private readonly featureRepository: FeatureRepository
     ) {}
   }
   ```

5. **Infrastructure Layer** - Controller and Adapter

   ```typescript
   // src/feature/infrastructure/feature.controller.ts
   @Controller('feature')
   export class FeatureController {
     constructor(private readonly featureUseCase: FeatureUseCase) {}
   }
   ```

6. **Module** - Wire everything together
   ```typescript
   // src/feature/feature.module.ts
   @Module({
     controllers: [FeatureController],
     providers: [
       { provide: FeatureRepository, useClass: TypeORMFeatureRepository },
       FeatureUseCase,
     ],
   })
   export class FeatureModule {}
   ```

### Using the Repository

```typescript
// In your repository
export class UserRepository extends TypeORMBaseRepository<User> {
  constructor(dataSource: DataSource) {
    super(dataSource)
    this.module = APP_MODULES.USER
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findOneBy({ email })
  }
}
```

### Transaction Management

```typescript
// Automatic - uses transaction if available
async createUser(data: CreateUserDTO): Promise<User> {
  return this.save(data)
}

// Manual control
async createUserWithTransaction(data: CreateUserDTO): Promise<User> {
  await this.transactionManager.start()
  try {
    const user = await this.save(data)
    await this.transactionManager.commit()
    return user
  } catch (error) {
    await this.transactionManager.rollback()
    throw error
  }
}
```

### Creating an Entity

Ensure you spread the `BaseSchema` to have access to columns like `version`, `createdAt`...

```typescript
// src/users/infrastructure/user.schema.ts
import { EntitySchema } from 'typeorm'
import BaseSchema from 'src/db/infrastructure/typeorm-base.schema'

@EntitySchema({
  name: 'users',
  columns: {
    ...BaseSchema,
    email: { type: 'varchar', unique: true },
    name: { type: 'varchar' },
  },
})
export class User {}
```

## API Example

```bash
# Test the example endpoint
curl -X POST http://localhost:3000/example \
  -H "Content-Type: application/json" \
  -d '{"foo": "bar", "bar": "baz"}'
```

## Future work
- [ ] Github actions / automatic CI/CD pipelines
- [ ] Observability / queryable logs
- [ ] Alerts module
- [ ] Authentication module supporting 2FA and OAuth
- [ ] Role based access
- [ ] Admin module
