# Sparda Rexx

Next.js starter theme (Purple x Gold) ready for Vercel deployment.

## Project Structure

```
sparda-rexx
├── public
│   └── sparda-rex-logo.png  # Logo for the application
├── src
│   ├── components
│   │   └── Header.tsx       # Navigation bar component
│   ├── pages
│   │   ├── _app.tsx         # Main application wrapper
│   │   ├── index.tsx        # Landing page
│   │   ├── list.tsx         # Manhwa list page
│   │   ├── admin.tsx        # Admin management page
│   │   └── manhwa
│   │       └── [id].tsx     # Manhwa detail page
│   ├── styles
│   │   └── globals.css       # Global styles using Tailwind CSS
│   └── const.ts              # Constants used in the application
├── package.json              # Project metadata and dependencies
├── next.config.js            # Next.js configuration
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── .gitignore                # Git ignore file
└── README.md                 # Project documentation
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   cd sparda-rexx
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## Deployment

This project is ready for deployment on Vercel. Simply connect your GitHub repository to Vercel, and it will automatically deploy your application.

## License

This project is licensed under the MIT License.