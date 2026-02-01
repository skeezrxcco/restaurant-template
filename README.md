# Restaurant Template

A modern, responsive restaurant website template built with React and Vite. This template is designed to integrate seamlessly with the Leman Connect CMS platform.

## Features

- 🎨 Modern, clean design
- 📱 Fully responsive layout
- 🔄 CMS-ready content structure
- ⚡ Fast performance with Vite
- 🎯 Easy to customize

## Content Sections

- **Hero Section**: Eye-catching header with background image
- **About Section**: Restaurant story and description
- **Menu Section**: Dynamic menu items with categories
- **Contact Section**: Business hours, location, and contact info

## CMS Integration

This template is designed to work with the Leman Connect platform's content management system. Content can be managed through the admin dashboard and is automatically loaded via the platform's API.

### Content Schema

The template includes a `content-schema.json` file that defines the structure of editable content:

- Hero section (title, subtitle, background image)
- About section (title, description)
- Menu items (name, price, description, category)
- Contact information (phone, email, address, hours)

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

This template is optimized for deployment on the Leman Connect platform. Simply select this template when creating a new site through the admin dashboard.

## License

MIT

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).
## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
