# Chennai Enviro Dashboard Redesign (Frontend Only)

Modernized frontend rebuild based on discovered menu architecture and workflows from the live system.

## Navigation Architecture

- Dashboard
  - Dashboard Overview
  - Assets Dashboard
  - Attendance Dashboard
  - Grievances Dashboard
  - Waste Collection Dashboard
  - KPI Dashboard
- Operations
  - Citizen Grievances
  - IE Complaints
  - Services
  - Feedback
  - Call Management
- MIS & Reports
  - Attendance Reports
  - Complaint Analytics
  - Collection Reports
  - Field Activity Reports
  - KPI Reports
- Masters
  - Asset Master
  - Employee Master
  - Shift & Attendance Master
  - Grievance Category / SLA
  - TSW Route Plan / Reference Location
- Monitoring
  - Daily Monitoring & Hardware Live Status

## Implemented UI/UX Improvements

- Glassmorphism shell with responsive collapsible sidebar.
- Searchable, sortable, paginated data grid.
- Bulk row selection and CSV export.
- Reusable filter toolbar and KPI summary cards.
- Interactive charts (bar + pie).
- Live operational map (Leaflet).
- Notification/alert panel and quick actions.

## Tech Stack

- React + TypeScript + Vite
- Lucide icons
- Recharts
- React-Leaflet

## Run

```bash
npm install
npm run dev
```
