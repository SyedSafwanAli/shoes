# SoleStep eCommerce - Features Design Report

This document outlines all the features and technical components designed and implemented for the **SoleStep eCommerce** project.

## 1. Frontend Architecture (React.js + Vite)

The frontend is built using **React (v18)**, bundled with **Vite**, and styled using **Tailwind CSS**. It provides a fast, responsive, and dynamic user interface.

### 🌟 Core Pages & Views
*   **Home Page (`Home.jsx`):** 
    *   **Hero Slider (`HeroSlider.jsx`):** Engaging image slider for promotions and featured collections.
    *   **Countdown Timer (`CountdownTimer.jsx`):** Flash sale or limited-time offer countdowns.
*   **Shop Page (`Shop.jsx`):** Grid layout for browsing the complete product catalog.
*   **Product Details Page (`ProductDetail.jsx`):** Detailed view for a single product, including dynamic routing, descriptions, and pricing.
*   **Cart Page (`Cart.jsx`):** Overview of selected products with total price calculation.
*   **Checkout Page (`Checkout.jsx`):** Form for users to enter shipping details (Name, Phone, Address, City) and place an order.
*   **Static Pages:** `About.jsx` and `Contact.jsx` for company information and user inquiries.

### ⚙️ State Management & Hooks
*   **Cart Context (`CartContext.jsx` & `useCart.js`):** Global state management for adding items, removing items, and adjusting quantities seamlessly across the app.
*   **Wishlist Hook (`useWishlist.js`):** Functionality to allow users to save favorite products for later.

### 🧩 UI Components & User Experience
*   **Product & Review Cards (`ProductCard.jsx`, `ReviewCard.jsx`):** Reusable UI components for displaying products and customer testimonials.
*   **Loading Skeletons (`Skeleton.jsx`):** UI placeholders displayed during data fetching to improve perceived performance.
*   **WhatsApp Integration (`WhatsAppButton.jsx`):** A floating action button allowing customers to contact support directly via WhatsApp.
*   **Toast Notifications:** Powered by `react-hot-toast` for real-time user feedback (e.g., "Item added to cart").

---

## 2. Backend Architecture (PHP + MySQL)

The backend is built with raw **PHP** and **MySQL**, designed to be hosted on environments like **XAMPP (`C:\xampp\htdocs\backend`)** or any standard LAMP/WAMP stack. 

### 🗄️ Database Schema (`database.sql`)
*   **`admin_users` Table:** Stores administrator credentials with securely hashed passwords (`BCRYPT`).
*   **`products` Table:** Stores product details including name, slug, price, discount price, image path, description, category (Sneakers, Casual, Formal, Sports), stock count, and active status.
*   **`orders` Table:** Stores customer details, shipping address, associated product IDs, quantities, total price, and order status (pending, confirmed, shipped, delivered, cancelled).

### 🔌 RESTful APIs (for Frontend Communication)
*   **`api/products.php` & `api/product.php`:** Endpoints to fetch the active product catalog or specific product details by ID/slug.
*   **`api/order.php` & `api/orders.php`:** Endpoints for the frontend to submit new orders securely.

### 🛡️ Admin Dashboard (`backend/admin/`)
A protected administrative portal for store management.
*   **Authentication (`login.php`, `logout.php`, `config/auth.php`):** Session-based login system restricting access to authorized admins.
*   **Product Management (`products.php`):**
    *   `product-add.php`: Upload new products (handles image uploads to the `uploads/` directory).
    *   `product-edit.php`: Modify existing product details, pricing, or stock.
    *   `product-delete.php`: Remove products from the catalog.
*   **Order Management (`orders.php`):**
    *   View all incoming customer orders.
    *   `order-status.php`: Update the lifecycle status of an order (e.g., Pending -> Shipped -> Delivered).

### 🛠️ Utilities & Configuration
*   **Database Connection (`config/db.php`):** Centralized PDO/MySQLi connection string.
*   **Routing & Security (`.htaccess`):** Handles URL rewriting and directory protection.
*   **Uploads Directory (`uploads/`):** Dedicated folder for storing product images with `.htaccess` protection against script execution.
*   **Setup Script (`setup.php`):** Utility for initial environment preparation.
