# ClinicFlow Web Demo

Next.js hospital operations prototype with registration, appointments, patient-linked notes, orders, pharmacy inventory, and invoice workflows. Data and demo sessions live in browser `localStorage`; the web app does not yet connect to the NestJS services.

Install and run from the repository root:

```bash
npm ci
npm run dev
```

Open `http://localhost:4400/web`. The login page displays the fictional demo account and offers a quick demo button. The dashboard reset control restores sample records.

```bash
npm run web:build
npm run web:start
```

Use fictional data only. Login is a demo flow, not server-enforced security. See the root README for architecture, verification, and limitations.
