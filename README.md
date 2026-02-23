# 360° Feedback & Review Platform (Frontend)

Enterprise React frontend for **360° Performance Review**, **Anonymous Feedback**, and **Survey** workflows. Role-based dashboards with mock APIs.

## Stack

- **React 18** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **React Router v6**

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use the **role switcher** on the home page to open each dashboard.

## Roles & Dashboards

| Role         | Path         | Features |
|-------------|--------------|----------|
| **Super Admin** | `/super-admin` | Org overview, review cycles, reviewer approval, full feedback viewer, email activity, audit logs, access/export/settings logs |
| **HR Admin**    | `/hr-admin`    | Cycle monitoring, org analytics, filters, security visibility pages |
| **Manager**     | `/manager`     | Team overview, employee feedback viewer, team charts |
| **Employee**    | `/employee`    | Request feedback (1–3 reviewers + anonymity), give feedback, my report (after release) |

## Global Features

- **Anonymity dropdown** (Fully Anonymous / Semi Anonymous / Transparent) on cycle creation, feedback request, and give-feedback forms.
- **Risk alert system**: detects keywords (e.g. harassment, abuse, toxic). `RiskAlertBanner` on Super Admin dashboard and feedback viewer; risk highlighted in feedback list.
- **Email activity**: timeline of simulated emails (survey sent, feedback submitted, cycle released, final feedback ready).

## Folder Structure

```
src/
├── app/           # Routes, layouts, store, providers
├── modules/       # superAdmin, hrAdmin, manager, employee, notifications
├── components/    # ui, charts, tables, forms, alerts, layout
├── mockApi/       # Mock data and risk detection
└── types/         # Shared TypeScript types
```

## Build

```bash
npm run build
npm run preview   # preview production build
```

No backend; all data is mock. Replace `mockApi` with real API clients when integrating.
