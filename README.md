# Hospital Management System

ClinicFlow Pro is a hospital operations prototype with a Next.js interface for patient registration, appointments, clinical notes, orders, pharmacy inventory, and billing. This repository contains the current web demo plus a NestJS microservice scaffold for exploring the backend architecture.

The interactive web app runs independently of Docker and stores its demo records in browser `localStorage`. The services are a separate scaffold; the web workflows do not currently call their APIs.

## Run the web demo

Requirements: Node.js 22 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:4400/web](http://localhost:4400/web). Use the demo account displayed on the login page or select the quick demo button. Changes persist in that browser; the dashboard's reset control restores fictional sample records.

For a compiled launch:

```bash
npm run web:build
npm run web:start
```

On Windows, `start.bat` builds the web app, starts it, and opens the browser. To choose another port, set `PORT` before `npm run dev` or `npm run web:start`.

## Working demo workflows

| Area | Included behavior |
| --- | --- |
| Dashboard | Workflow counts and billing summaries computed from local demo records |
| Patients | Registration, demographics, and patient identifiers |
| Appointments | Scheduling and visit status changes |
| Clinical notes | Patient-linked SOAP notes |
| Orders | Lab, imaging, and medication order tracking |
| Pharmacy | Inventory, stock levels, and reorder visibility |
| Billing | Invoice creation and payment status |

A light/dark theme and locale routing are present. Full Arabic translation and internationalization are incomplete. Landing-page prices describe illustrative product packaging rather than a running commercial service.

## Repository structure

```text
apps/web/           Next.js 14, React 18, TypeScript, Tailwind CSS
services/           NestJS 10 domain services and GraphQL gateway
infra/db/init/      Example PostgreSQL schemas and fictional seed records
infra/traefik/      Local reverse-proxy configuration
infra/tls/          Script to generate local development certificates
helm/               Example Kubernetes deployment templates
data/fhir/bundles/ Example patient bundle for the optional HAPI FHIR container
docs/              API examples and sample OpenAPI definitions
```

The `apps/mobile/README.md` is an idea stub; no mobile application is implemented.

## Backend architecture scaffold

Patient, encounter, orders, lab, pharmacy, and billing services demonstrate small REST workflows using process memory. Patient creation attempts to publish an event to NATS. Auth demonstrates JWT issuance, and the patient route has a simple role guard. The GraphQL gateway has patient query/mutation examples. Audit forwards events to OpenSearch; analytics returns sample values and notification handling is a stub.

PostgreSQL schemas, Redis, MinIO, OpenSearch, NATS, HAPI FHIR, Orthanc, and OHIF appear in the Docker configuration as architecture examples. They are not evidence of a completed integration, durable application storage, FHIR conformance, encrypted storage, or a clinically usable PACS.

Optional local Docker exploration:

```bash
cp .env.example .env
bash infra/tls/makecert.sh
npm run start          # core services and web
npm run start:search   # core plus search/analytics containers
npm run start:imaging  # core plus imaging/FHIR containers
npm run start:full     # all containers
npm run stop
```

Git Bash or WSL with OpenSSL can generate the development certificates on Windows. Certificates are created locally and excluded from version control. Docker builds use the repository root so each service can access the shared TypeScript configuration and workspace lockfile. The full container stack and Helm templates remain integration work and are not covered by the default CI checks.

## Verification

```bash
npm run lint          # TypeScript check of the web application
npm test              # patient service unit tests; NATS is mocked
npm run build         # compile every NestJS service and the Next.js web app
```

GitHub Actions runs these commands after `npm ci`; failures stop the job. The tests cover patient deduplication and retrieval, not clinical safety or an integrated hospital workflow.

## Current limits

- This is a prototype for engineering and product demonstrations. Use fictional data only.
- The browser demo uses a public demo account and a local session marker. It does not provide server-enforced authentication or authorization.
- Browser records are neither shared across users nor stored in the backend. Service records are lost when their processes restart.
- The backend login trusts the supplied role, most service routes are unprotected, and validation is incomplete. Its local development configuration is unsuitable for public exposure.
- FHIR integration, real billing/claims, SSO, delivery of notifications, audit completeness, backups, and production operations are unfinished.
- The retained Next.js 14 / NestJS 10 scaffold needs a dependency modernization pass; the GraphQL example uses the discontinued Apollo Server 4 line.
- No claim of HIPAA compliance, FHIR certification, production readiness, or medical decision support is made.

The earlier Java desktop system has been superseded in the current repository tree; its history remains available in Git.
