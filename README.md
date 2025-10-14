
# lib-gowa

A TypeScript library for stateless, clean-code, domain-driven messaging and group management via the Gowa API.

## Features

- **Stateless Services & Repositories:** Clean separation of business logic and data access.
- **Domain-Driven Design:** Entities, value objects, aggregates, and domain events.
- **Strict API Variants:** All service/repository methods provide both base and strict (`OrFail`) variants.
- **Testable Architecture:** 100% Jest coverage, deterministic and isolated unit tests.
- **Extensible:** Easily integrate with custom HTTP clients (e.g., Axios).

## Installation

```bash
npm install @oliverlorenz/lib-gowa
```

## Usage Example

```typescript
import axios from 'axios';
import { SendApi, SendMapper, SendService } from '@oliverlorenz/lib-gowa';

const api = new SendApi(
  axios.create({
    baseURL: 'http://localhost:3000',
  }),
);
const apiMapper = new SendMapper();
const service = new SendService(api, apiMapper);

await service.sendMessageOrFail({
  isForwarded: false,
  phone: '55555',
  message: 'Hello from Gowa!',
});
```

## Project Structure

- `src/` — Source code organized by domain concepts (app, chat, group, message, newsletter, send, user)
- `coverage/` — Test coverage reports

## Design Principles

- **Clean Code:** Descriptive function names, single responsibility, stateless services/repositories.
- **Domain-Driven Design:** Ubiquitous language, aggregates, domain events.
- **Error Handling:** Base methods return value or `undefined`; strict variants throw descriptive errors.
- **Testing:** Jest, mock dependencies, 100% coverage goal.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new features
4. Submit a pull request
