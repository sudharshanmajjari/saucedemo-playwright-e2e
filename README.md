# SauceDemo Playwright E2E Framework

This repository contains a **Playwright end‑to‑end (E2E) automation framework** for [SauceDemo](https://www.saucedemo.com/).  
It validates the **entire purchase workflow** in one continuous test case, using `test.step` for modular reporting.



## 📂 Folder Structure

data
 ├── paths.json          # URLs and navigation paths
 └── test-data.json      # Test inputs (credentials, names, etc.)

pages
 ├── homepage.page.ts    # Login page actions
 ├── inventory.page.ts   # Product listing actions
 ├── cart.page.ts        # Cart actions (items, prices)
 └── checkout.page.ts    # Checkout flow (subtotal, tax, total, finish)

fixtures
 └── base-test.ts        # Base test wiring (injects pages + data)

tests
 └── ui
     └── main.spec.ts    # Main E2E test flow (single workflow with steps)

playwright.config.ts     # Playwright configuration


## 🧩 Framework Design

- **Page Object Model (POM)** → selectors and actions live only in `pages/*.page.ts`.
- **Data‑Driven** → credentials, names, and paths stored in JSON files.
- **Fixtures (`base-test.ts`)** → central wiring of page objects and test data.
- **Specs (`main.spec.ts`)** → one continuous workflow, broken into `test.step` blocks for readability.


## 🔄 E2E Workflow (14 Validations)

1. Open SauceDemo login page  
2. Login with valid credentials  
3. Validate login (Products page visible)  
4. Add first product to cart  
5. Filter products by price (high → low)  
6. Add first filtered product  
7. Go to cart and validate 2 items  
8. Validate subtotal = sum of item prices  
9. Checkout  
10. Continue without data → validate error  
11. Fill details (first name, last name, postal code)  
12. Validate subtotal, tax, and total  
13. Finish checkout → assert success message  
14. Logout

The automation covers the full SauceDemo purchase journey:

1. **Login** → open login page, enter credentials, validate Products page  
2. **Add products to cart** → add first product, filter high→low, add filtered product, validate 2 items in cart  
3. **Checkout validations** → checkout, continue without data (error), fill details, validate subtotal = sum of items, validate total = subtotal + tax  
4. **Finish and logout** → finish checkout, assert success message, logout  


## 📊 Flow Diagram

```mermaid
flowchart TD
    A[Login] --> B[Add Products to Cart]
    B --> C[Checkout Validations]
    C --> D[Finish and Logout]
```


## ⚙️ Playwright Config

`playwright.config.ts` is tuned for:
- **Parallel runs** locally
- **Retries** on CI
- **Screenshots, video, and trace** on failure
- **Multiple browsers** (Chromium, Firefox, WebKit)


## 🚀 Run Tests

Run all tests:
```bash
npx playwright test
```

Run the main E2E flow:
```bash
npx playwright test tests/ui/main.spec.ts --project=chromium
```

Debug with Inspector:
```bash
npx playwright test tests/ui/main.spec.ts --project=chromium --debug
```

View report:
```bash
npx playwright show-report
```


## ✅ Highlights
- Continuous **single workflow** with 14 validations
- `test.step` used for **modular reporting** inside one test
- Clean modular structure (pages, fixtures, data, tests)
- Explicit price validation (subtotal, tax, total)
- Robust debugging (screenshots, video, trace)
