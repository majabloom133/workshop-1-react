# Workshop 1 - ReactJS (Components & Props)

This application was built from scratch. Using Vite, TypeScript and Tailwind CSS. Main goal was to take the index.html file and break it down into clean, reusable React components.

## The components and their purpose
The UI was split into separate files inside src/components/ folder:

1. **Header.tsx**
* **Purpose:** Handles top navigation bar. Includes LITE.SHOP logo,standard links (New Arrival,Men, Women, Sale), search bar, header button indicators (cart icon and live status)

2. **Sidebar.tsx**
* **Purpose:** Contains filter sections. Arranged it as close to index.html as I could.

3. **ProductCard.tsx**
* **Purpose:** A reusable component for rendering 1 single product card. Shows image placeholder box with view/add buttons, category tag, rating, title, stock information,price values + add to cart button

4. **Footer.tsx**
* **Purpose:** Stays at bottom of page and wraps everything up. Newsletter form, shop links, support, company text and copyright notice.


---

## How components work together + using props
Product list was moved into TypeScript array (`productsData`) inside `src/data/products.ts`. This file uses strict interface type (`Product`) to make sure all data objects  have correct structure.
Main `App.tsx`file imports that list, and use `.map()`method to loop through the products. For every product in the array, it generates a `<ProductCard />`component, and passes the data down using custom **prop** (`product={product}`)

### Why I used props here:
* **Reusability:** Created 1 blueprint component (`ProductCard`). By using props, this component can receive and display completely different product details automatically.
* **Separation of Concerns:** The `ProductCard`component's only responsibility is to take whatever object it gets through props and render it correctly
* **Type Safety:** Using TypeScript interface means VS code catches errors instantly if product object is missing required property(like name or price). To prevent bugs.