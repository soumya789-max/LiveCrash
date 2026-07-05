# LiveCrash Error Ingestion & Real-Time Monitoring Backend

LiveCrash is a real-time, high-throughput error monitoring backend designed to ingest errors with low latency, group them asynchronously, and broadcast live updates to monitoring dashboards.

## Architecture

The backend consists of four primary components:
1. **API Ingestion Process**: Express server exposing a lightning-fast, unauthenticated `/api/ingest/:sdkKey` endpoint. It validates the SDK Key against a read-through Redis cache (falling back to MongoDB) and pushes incoming payload details directly into a BullMQ queue.
2. **Asynchronous processing**: A BullMQ queue (`errors`) backed by Redis.
3. **Background Worker Process**: A standalone, high-performance BullMQ worker loop that processes error reports, parses stack traces to locate the top frame info, hashes it into a stable SHA-256 fingerprint, manages state atomically in Redis, and publishes updates on a Redis Pub/Sub channel.
4. **Real-Time Pub/Sub to WebSockets Bridge**: A Socket.io layer integrated into the Express server. It subscribes to Redis Pub/Sub events (`channel:project:*`) and forwards them down to clients joined to matching room IDs (`projectId`).

---

## Technical Stack
- **Node.js** (ES Modules)
- **Express.js** (Ingestion, Authentication, and Dashboard APIs)
- **MongoDB + Mongoose** (Persistent relational storage for Users and Projects)
- **Redis + ioredis** (Cache, Real-time Pub/Sub, Issue Counters, and ZSET chronological feeds)
- **BullMQ** (High-throughput Redis-backed background queues)
- **Socket.io** (Bidirectional real-time websocket transport)
- **JWT & bcryptjs** (Secure Authentication)

---

## Installation & Setup

1. **Clone the repository and install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file (see `.env.example` as a template):
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/livecrash
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your_jwt_secret_here
   ```

3. **Start the API Server**:
   ```bash
   npm run start
   # Or with nodemon for development:
   npm run dev:api
   ```

4. **Start the Background Worker**:
   ```bash
   npm run worker
   # Or with nodemon for development:
   npm run dev:worker
   ```

---

## API Endpoints

### 🔑 Authentication Routes
- **`POST /api/auth/register`**
  - Payload: `{ "name": "Name", "email": "user@test.com", "password": "password" }`
  - Response: Creates user and returns user info + JWT token.
- **`POST /api/auth/login`**
  - Payload: `{ "email": "user@test.com", "password": "password" }`
  - Response: Validates credentials and returns JWT token.

### 📁 Project Management Routes (JWT Protected)
*All requests require a `Authorization: Bearer <jwt_token>` header.*
- **`POST /api/projects`**
  - Payload: `{ "name": "Web App", "platform": "JavaScript" }`
  - Response: Project object containing the auto-generated unique `sdkKey`.
- **`GET /api/projects`**
  - Response: Array of projects owned by the authenticated user.
- **`GET /api/projects/:id/issues`**
  - Response: A chronologically sorted (recency-first) collection of issues fetch from Redis.

### 📥 Public Ingestion Endpoint (Unauthenticated)
- **`POST /api/ingest/:sdkKey`**
  - Payload:
    ```json
    {
      "message": "ReferenceError: x is not defined",
      "stack": "ReferenceError: x is not defined\n    at getIssues (c:/Users/LiveCrash/src/projectController.js:15:24)\n    at Layer.handle (c:/Users/LiveCrash/node_modules/express/lib/router/layer.js:95:5)",
      "severity": "error",
      "metadata": {
        "browser": "Chrome",
        "url": "http://localhost:3000/dashboard"
      }
    }
    ```
  - Response: Returns `202 Accepted` immediately.

---

## Testing the pipeline
A complete test pipeline simulation is included under `src/scratch/testPipeline.js`.
To run the automated pipeline test suite:
```bash
npm run test:pipeline
```
This test will:
1. Initialize connection to Mongo and Redis.
2. Register a temporary user and create a project.
3. Establish a Socket.io client connection to listen to room updates.
4. Push raw error reports to the Express ingestion route.
5. Spin up a temporary worker to process the jobs.
6. Verify database entries, Redis Sorted Set states, and real-time Socket.io transmissions.
