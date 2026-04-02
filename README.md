# Backend Assessment — Microservice Wallet System

A microservice-based wallet system built with NestJS, gRPC, Prisma ORM, and PostgreSQL in a monorepo architecture.

---

## Project Setup

### Prerequisites

- Node.js v18+
- PostgreSQL
- npm

### Installation

1. Clone the repository

```bash
git clone <your-repo-url>
cd backend-assessment
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file at the root of the project

```bash
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/wallet_assessment?schema=public"
```

4. Generate Prisma client

```bash
npx prisma generate
```

---

## How to Run Migrations

```bash
npx prisma migrate dev --name init
```

To open the database UI and inspect your tables:

```bash
npx prisma studio
```

---

## How to Run Services

Open two separate terminals and run each service:

**Terminal 1 — User Service**

```bash
npm run start:user
```

**Terminal 2 — Wallet Service**

```bash
npm run start:wallet
```

| Service | Port |
|---|---|
| User Service | 5001 |
| Wallet Service | 5002 |

---

## Example Requests

This project uses **gRPC**, not REST. To test with Postman:

1. Open Postman → **New → gRPC Request**
2. Enter the service URL (`localhost:5001` or `localhost:5002`)
3. Click the lock icon next to the URL and **disable TLS**
4. Click **Select a .proto file** and import from `packages/proto/`
5. Select a method from the dropdown and send your request

---

### User Service — `localhost:5001`

**CreateUser**

> Creates a new user. A wallet is automatically created for the user.

```json
{
  "email": "john@example.com",
  "name": "John Doe"
}
```

Response:
```json
{
  "id": "e2a3c1d4-...",
  "email": "john@example.com",
  "name": "John Doe",
  "createdAt": "2026-04-02T12:00:00.000Z"
}
```

---

**GetUserById**

> Fetches a user by their ID.

```json
{
  "id": "e2a3c1d4-..."
}
```

Response:
```json
{
  "id": "e2a3c1d4-...",
  "email": "john@example.com",
  "name": "John Doe",
  "createdAt": "2026-04-02T12:00:00.000Z"
}
```

---

### Wallet Service — `localhost:5002`

**GetWallet**

> Fetches the wallet for a user.

```json
{
  "userId": "e2a3c1d4-..."
}
```

Response:
```json
{
  "id": "f3b4d2e5-...",
  "userId": "e2a3c1d4-...",
  "balance": 0,
  "createdAt": "2026-04-02T12:00:00.000Z"
}
```

---

**CreditWallet**

> Adds funds to a user's wallet.

```json
{
  "userId": "e2a3c1d4-...",
  "amount": 5000
}
```

Response:
```json
{
  "id": "f3b4d2e5-...",
  "userId": "e2a3c1d4-...",
  "balance": 5000,
  "createdAt": "2026-04-02T12:00:00.000Z"
}
```

---

**DebitWallet**

> Deducts funds from a user's wallet. Returns an error if balance is insufficient.

```json
{
  "userId": "e2a3c1d4-...",
  "amount": 2000
}
```

Response:
```json
{
  "id": "f3b4d2e5-...",
  "userId": "e2a3c1d4-...",
  "balance": 3000,
  "createdAt": "2026-04-02T12:00:00.000Z"
}
```

---

