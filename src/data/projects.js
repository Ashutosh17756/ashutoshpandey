export const projects = [
  {
    id: "ecommerce-shopping-app",
    title: "Modern E-Commerce Shopping Application",
    tagline: "A full shopping experience — browse, filter, cart, and checkout.",
    tech: ["React.js", "Tailwind CSS", "React Router", "Vite", "JavaScript"],
    year: "2026",
    featured: true,
    image: "/images/projects/ecommerce-app-01.jpg",
    overview:
      "A responsive e-commerce shopping application covering the full customer journey — product listing, product details, search, category filtering, sorting, cart, wishlist, checkout, and order confirmation.",
    challenge:
      "A shopping flow lives or dies on state that has to stay consistent everywhere at once — the same cart and wishlist need to be accurate on the product grid, the product page, and the checkout screen, and none of it should reset if the tab is closed.",
    solution:
      "Reusable React components paired with Context API for cart and wishlist state, so any component can read or update them without prop-drilling. Cart, wishlist, and light/dark theme preference all persist through the browser's localStorage, so a visitor's session survives a refresh.",
    features: [
      "Product listing with search, category filtering, and sorting",
      "Detailed product pages with a smooth add-to-cart flow",
      "Cart and wishlist powered by Context API, fully persistent",
      "Complete checkout flow through to order confirmation",
      "Light/dark theme toggle with a saved preference",
      "Responsive Tailwind CSS layout with Lucide icons throughout",
    ],
    architecture:
      "Built on Vite with React Router handling navigation between listing, detail, cart, and checkout views. Two Context providers — cart and wishlist — sit above the router so state is available anywhere, with localStorage as the persistence layer behind both.",
    result:
      "A complete, production-style shopping flow built solo, demonstrating state management, routing, and persistence patterns used in real e-commerce products.",
  },
  {
    id: "employee-management-system",
    title: "Employee Management System",
    tagline: "A component-driven internal tool for managing a workforce.",
    tech: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
    year: "2025",
    featured: false,
    image: "/images/projects/employee-management-01.jpg",
    overview:
      "A responsive employee management application built with React.js and Tailwind CSS, designed for HR teams to manage workforce records without friction.",
    challenge:
      "HR workflows are often trapped in spreadsheets — slow to search, easy to break, and impossible to share safely across a team. The goal was a focused tool that felt as fast as a spreadsheet but as safe and structured as real software.",
    solution:
      "A single-page React application with a clean component hierarchy, where every workforce action — adding, editing, searching, removing — happens instantly with no full page reloads, backed by predictable local state management.",
    features: [
      "Full employee CRUD (create, read, update, delete)",
      "Component-based architecture with strict separation of concerns",
      "Centralized state management for consistent data across views",
      "Fully responsive interface, from desktop dashboards to mobile",
      "Reusable UI primitives shared across every view",
      "Clean, scannable dashboard for at-a-glance workforce data",
    ],
    architecture:
      "Built around a component tree with presentational components kept separate from data logic, so the same table, form, and card primitives are reused across the add, edit, and list views without duplication.",
    result:
      "A reference project demonstrating clean React fundamentals: reusable components, predictable state, and a fully responsive dashboard suitable for real HR tooling.",
  },
];
