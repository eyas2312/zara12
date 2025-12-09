# FashionStore - Angular 17 E-commerce Application

A complete, production-ready Angular 17 e-commerce web application with a minimalist Zara-inspired design. Uses local JSON files for data storage (no backend required).

## Tech Stack

- **Angular 17** (Standalone Components)
- **TypeScript**
- **SCSS** (Minimalist Black & White Theme)
- **Angular Router**
- **LocalStorage** (Authentication & Cart Management)
- **HttpClient** (JSON Data Loading)

## Features

### Authentication
- Login/Register system using LocalStorage
- User session management
- Auth guard protecting cart page
- Test credentials:
  - Email: `admin@fashionstore.com`
  - Password: `admin123`

### Shopping
- Product catalog with 20+ items
- Category & subcategory filtering
- Price range filtering
- Sorting (price, name)
- Search functionality
- Pagination
- Product detail pages with image carousel
- Size selection
- Quantity controls

### Cart
- Add/remove items
- Update quantities
- Persistent cart using LocalStorage
- Cart badge showing item count
- Protected by auth guard

### Pages
1. **Home** - Hero banner, featured products, categories
2. **Shop** - Product listing with filters and sorting
3. **Product Detail** - Full product info with add to cart
4. **Cart** - Shopping cart management
5. **Login** - User authentication
6. **Register** - New user registration
7. **About** - Brand information
8. **Contact** - Contact form (saves to LocalStorage)

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
ng serve
```

Navigate to `http://localhost:4200/`

### Build for Production
```bash
ng build
```

Build output will be in `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── layout/
│   │       ├── header/
│   │       └── footer/
│   ├── pages/
│   │   ├── home/
│   │   ├── shop/
│   │   ├── product-detail/
│   │   ├── cart/
│   │   ├── login/
│   │   ├── register/
│   │   ├── about/
│   │   └── contact/
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── cart.service.ts
│   │   ├── product.service.ts
│   │   └── category.service.ts
│   ├── models/
│   │   ├── product.model.ts
│   │   ├── user.model.ts
│   │   ├── category.model.ts
│   │   ├── cart-item.model.ts
│   │   └── message.model.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── app.routes.ts
│   ├── app.config.ts
│   └── app.ts
├── assets/
│   └── data/
│       ├── products.json
│       ├── categories.json
│       ├── users.json
│       └── messages.json
└── styles.scss
```

## JSON Data Files

### products.json
Contains 20 products with:
- id, name, price, description
- category, subcategory
- images array
- sizes array
- stock count
- featured flag

### categories.json
Categories with subcategories:
- Women (Jackets, Shirts, Dresses, Sweaters, Skirts)
- Men (Jackets, Shirts, Pants, Shorts)
- Kids (T-Shirts, Hoodies, Jackets, Shorts)

### users.json
Sample user accounts for testing

### messages.json
Contact form submissions (stored in LocalStorage)

## Key Services

### AuthService
- `login(email, password)` - Authenticate user
- `register(username, email, password)` - Create new account
- `logout()` - End session
- `isLoggedIn()` - Check auth status
- `getCurrentUser()` - Get current user data

### CartService
- `addItem(product, quantity, size)` - Add to cart
- `removeItem(productId, size)` - Remove from cart
- `updateQuantity(productId, size, quantity)` - Update quantity
- `clearCart()` - Empty cart
- `getTotal()` - Calculate total price
- `getItemCount()` - Get total item count

### ProductService
- `getProducts()` - Get all products
- `getProductById(id)` - Get single product
- `getProductsByCategory(category)` - Filter by category
- `getProductsBySubcategory(category, subcategory)` - Filter by subcategory
- `searchProducts(term)` - Search products
- `filterProducts(products, filters)` - Apply filters
- `sortProducts(products, sortBy)` - Sort products

### CategoryService
- `getCategories()` - Get all categories

## Design System

### Colors
- Primary: `#000` (Black)
- Secondary: `#fff` (White)
- Text: `#000`
- Text Light: `#666`
- Border: `#e0e0e0`
- Background: `#fff`
- Background Light: `#f5f5f5`

### Typography
- Font: Inter (system fallback)
- Headings: Bold, tight line-height
- Body: Regular, 1.6 line-height

### Components
- Clean, minimal design
- Hover effects and transitions
- Responsive layouts (mobile, tablet, desktop)
- Smooth animations

## Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## LocalStorage Usage

### Keys Used
- `currentUser` - Current logged-in user
- `registeredUsers` - All registered users
- `cart` - Shopping cart items
- `contactMessages` - Contact form submissions

## Testing Accounts

Default users from `users.json`:
1. Admin
   - Email: `admin@fashionstore.com`
   - Password: `admin123`

2. John Doe
   - Email: `john@example.com`
   - Password: `password123`

3. Jane Smith
   - Email: `jane@example.com`
   - Password: `password123`

## Features Not Implemented (Future Enhancements)

- Payment processing
- Order history
- Product reviews
- Wishlist
- Email notifications
- Admin panel
- Real backend integration

## Notes

- All data is stored in LocalStorage (persists across sessions)
- Images are placeholder (colored backgrounds with product names)
- No real email sending for contact form
- Cart requires login (protected by auth guard)
- All components are standalone (Angular 17 style)

## License

MIT License - Feel free to use for learning and personal projects.
