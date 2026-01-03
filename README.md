# CodeLens Pro - Landing Page

A React/TypeScript landing page built with Vite and Tailwind CSS.

## 🚀 Quick Deploy to Vercel

### Option 1: Via GitHub (Recommended)

1. **Upload to GitHub:**
   - Go to [github.com/new](https://github.com/new)
   - Create a new repository named `codelens-landing`
   - Upload all files from this folder

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your `codelens-landing` repository
   - Click "Deploy"
   - Done! You'll get a URL like `codelens-landing.vercel.app`

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
codelens-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx          # Main landing page component
│   ├── main.tsx         # Entry point
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Tech Stack

- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## 🔧 Customization

### Colors (tailwind.config.js)
```js
colors: {
  void: '#06060a',        // Darkest background
  primary: '#6366f1',     // Indigo
  violet: '#8b5cf6',
  cyan: '#06b6d4',
  emerald: '#10b981',
}
```

### Fonts
- **Syne** - Headlines
- **Outfit** - Body text
- **JetBrains Mono** - Code/Logo

---

Built with ❤️ for CodeLens Pro
