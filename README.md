# VetClinic Studio / Vet-Market — Dynamic Multi-Tenant Veterinary Web Platform

A specialized, high-performance multi-tenant platform empowering field sales representatives and veterinary clinics to generate, deploy, and host fully customized clinic websites, smart appointment booking engines, and digital patient showcases in under 2 minutes.

---

## 🌟 Key Features
- **Dynamic Multi-Tenant Engine:** A single Next.js 15 codebase powering unlimited clinic websites at `/[tenant-slug]` or custom domains.
- **Dynamic Theming via CSS Variables:** Instant runtime branding (Emerald, Sapphire, Indigo, Coral, Teal) adapting primary, secondary, accent, and card styles per clinic.
- **24/7 Emergency Hotline Banner:** Prominent pulsating hotline banner for urgent triage.
- **Smart Appointment Request Modal:** Pet type selection, service choice, doctor selection, time slot preference, and direct WhatsApp pre-filled confirmation dispatch.
- **Field Rep & Admin Generator (`/admin`):** Onboard and publish a new clinic in under 2 minutes directly on an iPad during warm sales visits.
- **100% Automated Test Coverage:** Core tenant creation, slug sanitization, CSS variable generation, and booking dispatch verified via `node --test`.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ (tested on Node.js v26.3.1)
- npm 10+

### Installation & Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run automated tests
npm test

# Build for production
npm run build
```

---

## 📱 Routes Overview
- `/` — Platform showcase landing page with live demo links.
- `/[slug]` — Tailored clinic website (e.g. `/pati-hayat`, `/anadolu-vet`).
- `/admin` — Field rep & Super Admin instant clinic generator portal.
- `/api/tenants` — Tenant retrieval and instant creation API.
- `/api/appointments` — Appointment request persistence and retrieval.

---

## 📄 License & Intellectual Property
Created by 11hopem (11 Hopem Software Ltd. Şti.)  
Copyright (c) 2026 11hopem. All rights reserved.  
Contact: umutocgdr@gmail.com

