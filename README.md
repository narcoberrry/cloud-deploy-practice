# Cloud CI/CD Deployment Pipeline

## 1. Live URLs & Workflow
- Frontend (Vercel): TBD
- Backend Docker (Render): TBD (/health)
- CI Workflow: .github/workflows/docker-ci.yml

## 2. Pipeline Architecture
```mermaid
flowchart LR
  A[Push/PR] --> B[GitHub Actions: Docker Build & /health]
  A --> C[Vercel: PR Preview / Prod]
  A --> D[Render: Docker Deploy & /health]
```

## 3. Deployment Strategy
- Branch Isolation: PR Preview validation before main production deploy
- Zero-Downtime Rollback: Switch traffic only after /health 200 OK
- Observability: /health endpoint, HEALTHCHECK, Render Logs & Metrics
