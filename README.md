# Angular-y-Nest

Two projects in one repository:

- `players-app` — Angular 19 frontend (with SSR) that lists players.
- `nombre-del-proyecto` — NestJS API that serves `GET /players` from a public API.

## Run

### API (port 3000)

```bash
cd nombre-del-proyecto
npm install
npm run start:dev
```

### Frontend (port 4200)

```bash
cd players-app
npm install
npm start
```

The frontend expects the API at `http://localhost:3000/players`. The API URL can
be overridden with the `PLAYERS_API_URL` environment variable.

## Tests

```bash
cd nombre-del-proyecto && npm test
cd players-app && npm test
```
