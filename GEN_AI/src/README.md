# SafeSpace - Mental Health Support Platform

A mental health support platform for Indian youth providing anonymous, culturally-aware support through AI-powered conversations and curated resources.

## 🚀 Local Setup Instructions

### Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (version 18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** or **yarn** (comes with Node.js)
   - Verify npm: `npm --version`
   - Or install yarn: `npm install -g yarn`

3. **Git** (optional, for version control)
   - Download from [git-scm.com](https://git-scm.com/)

### Step 1: Project Setup

1. **Create a new React project with Vite:**
   ```bash
   npm create vite@latest safespace-platform -- --template react-ts
   cd safespace-platform
   ```

2. **Install required dependencies:**
   ```bash
   npm install
   npm install @supabase/supabase-js
   npm install lucide-react
   npm install sonner@2.0.3
   npm install react-hook-form@7.55.0
   npm install motion
   npm install recharts
   npm install tailwindcss@next @tailwindcss/typography
   ```

3. **Install Tailwind CSS V4:**
   ```bash
   npm install tailwindcss@next
   ```

### Step 2: File Structure Setup

Create the following folder structure in your project:

```
src/
├── components/
│   ├── ui/
│   └── figma/
├── styles/
├── utils/
│   └── supabase/
├── supabase/
│   └── functions/
│       └── server/
└── guidelines/
```

### Step 3: Copy Project Files

1. **Copy all the provided files** to their respective locations:
   - Copy `App.tsx` to `src/App.tsx`
   - Copy all component files to `src/components/`
   - Copy `styles/globals.css` to `src/styles/globals.css`
   - Copy utility files to their respective folders
   - Copy guidelines to `src/guidelines/`

2. **Update your main.tsx file** (src/main.tsx):
   ```tsx
   import React from 'react'
   import ReactDOM from 'react-dom/client'
   import App from './App.tsx'
   import './styles/globals.css'

   ReactDOM.createRoot(document.getElementById('root')!).render(
     <React.StrictMode>
       <App />
     </React.StrictMode>,
   )
   ```

3. **Update your index.html** to include proper meta tags:
   ```html
   <!doctype html>
   <html lang="en">
     <head>
       <meta charset="UTF-8" />
       <link rel="icon" type="image/svg+xml" href="/vite.svg" />
       <meta name="viewport" content="width=device-width, initial-scale=1.0" />
       <title>SafeSpace - Mental Health Support for Indian Youth</title>
       <meta name="description" content="Anonymous mental health support platform for Indian youth with AI-powered empathetic responses." />
     </head>
     <body>
       <div id="root"></div>
       <script type="module" src="/src/main.tsx"></script>
     </body>
   </html>
   ```

### Step 4: Environment Variables Setup

1. **Create a `.env.local` file** in your project root:
   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # Google Gemini API
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

2. **Add `.env.local` to your `.gitignore` file:**
   ```gitignore
   # Environment variables
   .env.local
   .env.development.local
   .env.test.local
   .env.production.local
   ```

### Step 5: Supabase Setup

1. **Create a Supabase account:**
   - Go to [supabase.com](https://supabase.com)
   - Sign up and create a new project

2. **Get your Supabase credentials:**
   - Project URL: Found in Settings > API
   - Anon Key: Found in Settings > API
   - Service Role Key: Found in Settings > API (keep this secret!)

3. **Set up the database:**
   - The platform uses a key-value store table that will be created automatically
   - No manual database setup required

4. **Deploy Supabase Edge Functions** (optional for full functionality):
   ```bash
   npx supabase login
   npx supabase init
   npx supabase functions deploy server
   ```

### Step 6: Google Gemini API Setup

1. **Get a Gemini API key:**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key to your `.env.local` file

2. **Enable billing** (if required) in Google Cloud Console

### Step 7: Tailwind Configuration

1. **Create `tailwind.config.js`:**
   ```javascript
   /** @type {import('tailwindcss').Config} */
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

2. **Update your Vite config** (vite.config.ts):
   ```typescript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import path from 'path'

   export default defineConfig({
     plugins: [react()],
     resolve: {
       alias: {
         '@': path.resolve(__dirname, './src'),
       },
     },
   })
   ```

### Step 8: Run the Application

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

3. **Test the application:**
   - The chat interface should load
   - Try sending a message to test AI responses
   - Check the resources section
   - Verify emergency banner functionality

### Step 9: Production Build

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Preview the production build:**
   ```bash
   npm run preview
   ```

## 🔧 Troubleshooting

### Common Issues:

1. **API Key Errors:**
   - Ensure all environment variables are properly set
   - Check that API keys are valid and have proper permissions

2. **Supabase Connection Issues:**
   - Verify Supabase URL and keys
   - Check that your Supabase project is active

3. **Build Errors:**
   - Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
   - Check for TypeScript errors: `npm run tsc`

4. **Styling Issues:**
   - Ensure Tailwind CSS is properly configured
   - Check that globals.css is imported in main.tsx

### Environment Variables Checklist:

- [ ] `VITE_SUPABASE_URL` - Your Supabase project URL
- [ ] `VITE_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- [ ] `SUPABASE_SERVICE_ROLE_KEY` - Your Supabase service role key
- [ ] `VITE_GEMINI_API_KEY` - Your Google Gemini API key

## 📁 Project Structure

```
safespace-platform/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn UI components
│   │   ├── figma/           # Figma-specific components
│   │   ├── ChatInterface.tsx
│   │   ├── ResourcesSection.tsx
│   │   ├── Header.tsx
│   │   └── EmergencyBanner.tsx
│   ├── styles/
│   │   └── globals.css      # Global styles and Tailwind config
│   ├── utils/
│   │   └── supabase/        # Supabase utilities
│   ├── supabase/
│   │   └── functions/       # Edge functions
│   ├── guidelines/
│   │   └── Guidelines.md    # Platform guidelines
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── .env.local              # Environment variables
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🚀 Deployment

For production deployment, consider:

1. **Vercel** (recommended for React apps)
2. **Netlify**
3. **Supabase hosting**

Remember to set environment variables in your hosting platform's dashboard.

## 📄 License

This project is for educational and mental health awareness purposes.

---

Made with ❤️ for Indian youth mental health awareness