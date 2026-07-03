# Nua E-Commerce Assessment

A responsive, high-performance mini e-commerce application built with React 19, TypeScript, Vite, and SCSS Modules. 

**Live Demo URL:** `[Insert Vercel/Netlify URL Here]`

## Deliverables Checklist
- [x] Product Listing Page & Product Detail Page
- [x] Navbar & Slide-out Cart Drawer
- [x] Fake Store API Integration
- [x] Persistent state via `localStorage`
- [x] Deep-linkable variant URLs
- [x] Responsive layout (Mobile & Desktop)
- [x] Unit Tests (Bonus)
- [x] Fake API delay & error simulation (Bonus)

## Setup Steps

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd nua-ecommerce
   ```

2. **Install dependencies:**
   This project uses Node 18+.
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Run Unit Tests:**
   ```bash
   npm run test
   ```

5. **Build for Production:**
   ```bash
   npm run build
   ```

## Design Decisions & Trade-offs

All major architectural decisions, trade-offs, and open question resolutions (such as mocking missing API data) are comprehensively documented in the **[DECISIONS.md](./DECISIONS.md)** file located in the root of this repository.

### Known Trade-offs:
- **Variant Mocking:** Since the Fake Store API does not natively supply colors, sizes, or multiple images per product, these are pseudo-randomly generated on the frontend using deterministic hash functions to fulfill the UI requirements reliably.
- **State Management Scope:** We opted for the native React Context API over Redux or Zustand. While this can theoretically trigger unnecessary re-renders in massive DOM trees, for an application of this scale, it provides a lightweight, dependency-free solution that effectively syncs with `localStorage`.

---
*Built for the Nua FrontEnd Developer Assessment.*
