# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS, integrated with Airtable for dynamic content management.

## Features

- 🎨 Modern and responsive design
- 🌓 Dark mode support
- 📱 Mobile-first approach
- 🔄 Dynamic content via Airtable
- ⚡ Fast loading with Vite
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Airtable account with API key

## Getting Started

1. Clone the repository:

```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory and add your Airtable credentials:

```env
VITE_AIRTABLE_API_KEY=your_api_key_here
VITE_AIRTABLE_BASE_ID=your_base_id_here
```

4. Start the development server:

```bash
npm run dev
```

## Building for Production

1. Create a production build:

```bash
npm run build
```

2. Preview the production build locally:

```bash
npm run preview
```

## Deployment

This project is configured for easy deployment on Netlify. Make sure to:

1. Set up your environment variables in Netlify:

   - VITE_AIRTABLE_API_KEY
   - VITE_AIRTABLE_BASE_ID

2. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

## Project Structure

```
portfolio/
├── src/
│   ├── components/     # React components
│   ├── config/        # Configuration files
│   ├── hooks/         # Custom React hooks
│   ├── services/      # API and service functions
│   └── styles/        # Global styles
├── public/           # Static assets
└── package.json      # Project dependencies
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
