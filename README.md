# Dynamics 365 Automation Framework (Playwright JS + Cucumber + POM)

This framework is built for **Dynamics 365 / Dataverse model-driven apps** (Customer Service style).
It includes:
- Playwright (JavaScript)
- Cucumber (BDD)
- Page Object Model + reusable components (Command Bar, Grid, Lookup, Notifications)
- Auth best practice for Dynamics: **storageState** (works with MFA)

---

## 1) Install
```bash
npm install
npm run pw:install
```

## 2) Configure URL
Copy env:
```bash
cp .env.example .env
```

Set:
- `CRM_URL` = your base org URL (already filled for you)

(Optional) set `APP_URL` if you want to always open a specific app.

## 3) Login once and save session (recommended)
```bash
npm run auth:save
```
A browser opens. Sign in normally (MFA if required).  
It creates: `auth/auth.json`

## 4) Run tests
```bash
npm run test:bdd
```

Smoke only:
```bash
npm run test:bdd:smoke
```

---

## Locator strategy used (robust for Dynamics)
1) Prefer `data-id` when available  
2) Use `getByRole()` / `getByLabel()` as the next best option  
3) Avoid random CSS classes (like `pa-*`) and generated IDs

---

## What to practice (DVSA-style)
- Open dashboard
- Work with “My Active Cases” grid
- Search/filter in the grid
- Open a case
- Create a new case + save + verify toast
