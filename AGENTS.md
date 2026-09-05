# AGENTS.md — Veterinary Clinic B2B Marketplace & Supply Platform Guidelines

This document defines the architecture, standards, and rules for the **Vet Market** (`vet-market`) project. All AI agents and contributors must strictly adhere to these instructions.

---

## 1. Project Overview & Concept
`vet-market` is a specialized B2B e-commerce and supply sales platform dedicated to veterinary clinics. Clinics can purchase wholesale pharmaceuticals, veterinary consumables, surgical instruments, diagnostic kits, and clinic equipment with verified clinic credentials, tiered pricing, and invoice management.

---

## 2. Mandatory Rules & Standards
1. **Code Language: 100% English**: Variable names, function names, classes, interfaces, types, database schemas, code comments, docstrings, and commit messages MUST ALWAYS BE IN ENGLISH. User interface text may be in Turkish or multilingual.
2. **Created by 11hopem & Legal Compliance (Madde 9)**:
   - All source code files must include the standard `Created by 11hopem (11 Hopem Software Ltd. Şti.)` copyright header.
   - Package metadata must define author: `11hopem (11 Hopem Software Ltd. Şti.) <umutocgdr@gmail.com>`.
3. **Automated Testing (Madde 8)**:
   - Zero untested code. Automated unit/integration tests must be maintained in `tests/` and pass 100% before commits.
4. **Vercel & Git CI/CD (Madde 10)**:
   - Clean domain name: e.g. `vet-market-b2b.vercel.app` or `vet-supply-hub.vercel.app`.
   - Connected to GitHub for automated deployment on push.
5. **Pre-Release Security & Legal Audit (Madde 11)**:
   - Strict clinic verification checks, B2B wholesale regulations, KVKK, terms of sale, and zero secret leak.
6. **Company Isolation Boundary**:
   - Zootech/Intetra confidential data must never be shared or mixed with this codebase.
7. **AI Context Handoff**:
   - Keep `WORKLOG.md` updated with technical decisions and changes.
