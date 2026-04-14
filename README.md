# Frontend Assessment

This repository is a Next.js 16 application implementing a small storefront and registration form UI using MUI v9, Emotion, Framer Motion, React Hook Form, and Yup.

## Overview

The app is built with the Next.js App Router and organized under `src/`. It contains:

- `src/app` for pages, layout, and API routes
- `src/components` for reusable UI components
- `src/hooks` for custom client hooks
- `src/constants` for static configuration values
- `src/lib` for shared validation logic
- `src/theme` for MUI theme customization

## Key Features

- Product listing page with search, sort, category stats, and pagination
- Local API proxy route to `https://fakestoreapi.com/products`
- Responsive product grid and cards
- Registration form with field validation, password strength feedback, and success state
- Theme customization using MUI and Emotion for SSR support
- App Router redirect from `/` to `/products`

## Getting Started

### Requirements

- Node.js 20+ (recommended)
- npm or yarn

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:3000` and the app will redirect to `/products`.

### Build for production

```bash
npm run build
```

## Project Structure

### `src/app`

- `layout.jsx` - Root layout wrapping the app in the custom `ThemeRegistry` and providing global styles.
- `ThemeRegistry.jsx` - Configures Emotion cache and MUI theme provider for SSR-safe styling.
- `page.jsx` - Root page that redirects to `/products`.
- `products/page.jsx` - Products page, including hero, search/sort controls, product grid, stats, pagination, and loading/error states.
- `products/useProductsPage.js` - Page-level hook that combines product fetching and filter state.
- `form/page.jsx` - Registration form page that handles form submission and success feedback.
- `form/useFormPage.js` - Hook for form state, submit handler, and success screen toggle.
- `api/products/route.js` - Server route proxying requests to the external Fake Store API.

### `src/components`

#### Layout
- `Navbar.jsx` - Top navigation bar with links to products and form pages.
- `Footer.jsx` - Footer content for the app.

#### Products
- `ProductsHero.jsx` - Hero section for the products page.
- `SearchAndSort.jsx` - Search input and sort dropdown for product filtering.
- `ProductGrid.jsx` - Responsive grid layout for product cards.
- `ProductCard.jsx` - Single product card with image, title, truncated description, category chip, and price.
- `StatCard.jsx` - Dashboard-style statistic cards showing counts per category.
- `LoadingCard.jsx` - Placeholder skeleton while products are loading.

#### Form
- `FormField.jsx` - Standardized form field wrapper with label, error text, and required styling.
- `PasswordStrengthMeter.jsx` - Visual password strength meter and strength label.
- `PasswordHints.jsx` - Password requirement hints shown during registration.
- `SuccessScreen.jsx` - Confirmation screen displayed after form submission.

### `src/hooks`

- `useProducts.js` - Fetches product data from the local API proxy and returns `products`, `isLoading`, and `error`.
- `useProductFilter.js` - Manages search, sort, and pagination state, including debounced search input.
- `useDebounce.js` - Utility hook used for debouncing the search query.
- `usePasswordStrength.js` - Computes password strength and progress for the registration form.

### `src/constants`

- `categoryColors.js` - Category-to-color mapping used for product chips and stat cards.
- `sortOptions.js` - Sort option definitions for sorting product results.
- `config.js` - Centralized app config values such as pagination page size.

### `src/lib`

- `validationSchema.js` - Yup validation schema for registration form fields.

### `src/theme`

- `theme.js` - Custom MUI theme with color palette, typography, and component overrides.

## User Flows

### Products

1. The app fetches product data from `src/app/api/products/route.js`.
2. `useProductsPage.js` applies search, sort, and pagination state.
3. The products page renders a hero, category stats, filters, and the product grid.
4. The grid updates interactively as the user types or changes sort options.

### Registration Form

1. The `/form` page uses `react-hook-form` and `yup` validation.
2. Fields include full name, email, phone, password, and confirm password.
3. Password strength is calculated and displayed while typing.
4. After successful submission, a success screen is shown.

## Notes

- The app uses Next.js App Router conventions and client components for interactive UI.
- The custom local API route avoids CORS issues and keeps external API calls server-side.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production app
- `npm run start` - Start built production app

## Dependencies

- `next` 16.2.3
- `react` 19.2.5
- `@mui/material` 9.0.0
- `@mui/icons-material` 9.0.0
- `@emotion/react` / `@emotion/styled` / `@emotion/cache`
- `react-hook-form`, `yup`, `@hookform/resolvers`
- `framer-motion`

## Recommended Improvements

- Add product detail pages
- Persist filter state in URL query parameters
- Add a real backend for form submissions
- Add unit and integration tests
