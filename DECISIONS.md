# Architectural Decisions

## One architectural decision you could have gone either way on
**State Management: React Context API vs. Redux Toolkit / Zustand**

**Options & Considerations:**
For global state management, particularly for the shopping cart and UI state (like the drawer visibility toggle), the primary options were:
1. **React Context API (with useReducer or useState):** Built directly into React natively. It requires no additional dependencies or setup, but can cause unnecessary re-renders across the component tree if not heavily memoized or split in larger applications.
2. **Zustand / Redux Toolkit:** External libraries that offer more robust state management, excellent developer tooling (time-travel debugging), and fine-grained atomic reactivity that prevents unnecessary re-renders.

**Why I Picked React Context API:**
Given the constraints and goals of building this specific e-commerce web application, introducing an external state management library like Redux or Zustand felt like premature optimization and overhead for managing a relatively flat cart array and a boolean for the drawer state. React Context API provides a clean, dependency-free solution that is perfectly suited for an application of this scale. It keeps the initial bundle size small and the cognitive load low. Furthermore, it easily successfully satisfies the persistence requirements via a simple `useEffect` hook syncing the state to `localStorage`. The performance hit from Context re-rendering is negligible given the small component tree and minimal DOM nodes.

## What I would clean up or do differently with more time
If given more time to polish this assignment and prepare it for a strict production environment, I would focus my efforts on the following areas:

1. **Testing Infrastructure:** I would implement a robust, comprehensive testing strategy utilizing Vitest and React Testing Library. Testing the complex variant selection logic (specifically handling sold-out vs. low stock vs. available states) and the cart mutations (adding items, updating quantities securely, removing items) would be absolutely critical to ensure reliability during refactors.
2. **Data Fetching & API Mocking:** Currently, data fetching is executed via standard `useEffect` hooks. For a production app, I would swap this out for a dedicated data-fetching library like **React Query (TanStack Query)**. This would effortlessly handle caching, request deduplication, background data synchronization, and more graceful loading and error states. Additionally, since the Fake Store API does not provide variants (sizes/colors) natively, I've had to mock them pseudo-randomly on the frontend based on the product ID. In a real scenario, this variant schema would come securely structured directly from the backend.
3. **Accessibility (a11y) & UX:** I would spend significantly more time ensuring all interactive elements are fully keyboard navigable and screen-reader compliant. For example, implementing proper focus trapping inside the Cart Drawer when it opens, and adding descriptive `ARIA` labels for variant selection buttons.
4. **CSS Architecture & Design System:** While SCSS modules provide great scoping and prevent class name collisions, I would expand `variables.scss` into a more comprehensive, centralized design system. This would include formally defined typography scales, strict spacing tokens, and a more extensive, accessible color palette to make future scaling and theming much easier.

## The Three Open Questions (Ambiguities Addressed)
During implementation, I noticed three critical gaps in the Fake Store API data compared to the UI requirements. Here is how I made a call on them:
1. **Missing Brands:** The API doesn't return a `brand`. *My call:* I dynamically mapped `product.category` to serve as the brand on the detail page to fulfill the UI requirement cleanly.
2. **Missing Sale Prices:** The API only returns a single `price`. *My call:* I implemented a deterministic mock where any product with an even `id` is considered "on sale," generating a crossed-out original price dynamically (`price * 1.2`).
3. **Missing Variants & Multiple Images:** The API has no colors, sizes, or image galleries. *My call:* I duplicated the main image to mock the thumbnail gallery. For variants, I built a deterministic hash function (`id + color + size`) to reliably mock "Available", "Low Stock", and "Sold Out" states without needing a real backend.

## Performance & Lighthouse
To ensure high performance scores:
- **Images:** Added `loading="lazy"` to product cards in the listing grid to defer offscreen images.
- **Font & CSS Loading:** Relied on scoped SCSS modules and system fonts (`Inter, system-ui`) to prevent render-blocking resources.
- **State:** Utilized lazy initialization for `localStorage` in Context to prevent hydration mismatches and synchronous main-thread blocking.
