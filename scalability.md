# 📈 Scalability Note — TaskFlow

## Current Architecture

TaskFlow is built as a monolithic Express.js application with SQLite, designed with a modular structure that makes it straightforward to evolve into a distributed system.

---

## 1. Database Layer → PostgreSQL + Connection Pooling

SQLite is used here for simplicity (zero-config, single file). In production:

- **Migrate to PostgreSQL** (or MySQL) — supports concurrent writes, replication, and connection pooling
- Use a connection pool (e.g., `pg-pool`) to handle high concurrency without exhausting DB connections
- Add **read replicas** for GET-heavy workloads (e.g., task listings)
- Index columns that are filtered frequently (`user_id`, `status`, `priority` — already done in schema)

---

## 2. Caching — Redis

For high-traffic endpoints like `/admin/stats` or task listings:

- Introduce **Redis** as an in-memory cache
- Cache the result of expensive queries with a TTL (e.g., 60 seconds)
- Invalidate cache on writes (task created/updated/deleted)
- Redis also enables **distributed rate limiting** across multiple server instances

```js
// Example pattern
const cached = await redis.get('admin:stats');
if (cached) return JSON.parse(cached);
const stats = computeStats();
await redis.setex('admin:stats', 60, JSON.stringify(stats));
```

---

## 3. Microservices Decomposition

The modular structure (controllers / models / routes per domain) maps cleanly to microservices:

| Service | Responsibility |
|---------|---------------|
| **auth-service** | Registration, login, JWT issuance |
| **task-service** | CRUD for tasks |
| **admin-service** | User management, stats |
| **notification-service** | Email/push on task updates |

Services communicate via **REST** (sync) or a **message broker** like RabbitMQ / Kafka (async, e.g., "task completed" events).

---

## 4. Horizontal Scaling + Load Balancing

- Deploy multiple instances of the API behind an **Nginx** or **AWS ALB** load balancer
- JWT is stateless — no sticky sessions needed
- Rate limiting must move to **Redis** (not in-process) so all instances share the same counters

---

## 5. Containerization — Docker

```dockerfile
# Backend Dockerfile (example)
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 5000
CMD ["node", "src/server.js"]
```

- Use **Docker Compose** locally (API + Redis + PostgreSQL)
- Deploy to **Kubernetes** (EKS / GKE) for auto-scaling pods based on CPU/memory
- Use **health check** endpoint (`/api/health`) for liveness probes

---

## 6. Logging & Monitoring

- Replace `morgan` with **Winston** for structured JSON logs
- Ship logs to **Datadog / ELK stack / CloudWatch**
- Instrument with **Prometheus** metrics + **Grafana** dashboards
- Set up **alerting** on error rate, p99 latency, and DB connection saturation

---

## 7. API Versioning

Already implemented via `/api/v1/` prefix. When breaking changes are needed:
- Add `/api/v2/` routes alongside v1 (no deprecation surprises for existing clients)
- Gradually migrate clients and sunset old versions with deprecation headers

---

## Summary

| Concern | Current | Production-Ready |
|---------|---------|-----------------|
| Database | SQLite | PostgreSQL + replicas |
| Caching | None | Redis |
| Auth | JWT (stateless) | JWT + refresh tokens |
| Scaling | Single process | Docker + Kubernetes |
| Logging | morgan (stdout) | Winston + log aggregation |
| Rate limiting | In-process | Redis-backed |
| Architecture | Monolith | Microservices (optional) |