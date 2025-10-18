# Next.js + Shadcn UI Template 🚀

A production-ready Next.js 15 template with **App Router**, **Shadcn UI**, TypeScript, and best practices architecture.

## ✨ Features

- ⚡️ **Next.js 15** - Latest Next.js with App Router
- ⚛️ **React 18** - Server & Client Components
- 🎨 **Shadcn UI** - Beautiful, accessible components
- 🎭 **Dark/Light Theme** - System preference support
- 📱 **Responsive** - Mobile-first design
- 🔒 **TypeScript** - Full type safety
- 🏗️ **Clean Architecture** - Scalable structure
- 🎯 **Services Layer** - Clean API integration
- 🪝 **Custom Hooks** - Reusable logic
- 🔧 **Utilities** - Helper functions
- 📦 **Zustand** - Lightweight state management
- 🚀 **Server Components** - Optimal performance
- 🔄 **App Router** - File-based routing

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (redirects to dashboard)
│   ├── dashboard/
│   │   └── page.tsx        # Dashboard page
│   ├── users/
│   │   └── page.tsx        # Users page
│   ├── analytics/
│   │   └── page.tsx        # Analytics page
│   └── settings/
│       └── page.tsx        # Settings page
│
├── components/
│   ├── ui/                 # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── avatar.tsx
│   ├── common/             # Shared components
│   │   ├── StatCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── EmptyState.tsx
│   ├── layout/             # Layout components
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   └── providers/          # Context providers
│       └── ThemeProvider.tsx
│
├── services/               # External Services
│   └── api/
│       ├── client.ts
│       ├── auth.service.ts
│       └── user.service.ts
│
├── hooks/                  # Custom React Hooks
│   ├── useTheme.ts
│   ├── useLocalStorage.ts
│   └── useMediaQuery.ts
│
├── utils/                  # Utility Functions
│   ├── cn.ts
│   ├── formatters.ts
│   ├── validators.ts
│   └── helpers.ts
│
├── types/                  # TypeScript Types
│   ├── api.types.ts
│   ├── user.types.ts
│   ├── common.types.ts
│   └── index.ts
│
├── constants/              # App Constants
│   ├── routes.const.ts
│   ├── api.const.ts
│   └── app.const.ts
│
├── config/                 # Configuration
│   └── theme.config.ts
│
└── store/                  # State Management (Zustand)
    ├── authStore.ts
    ├── themeStore.ts
    └── sidebarStore.ts
```

## 🏗️ Architecture Patterns

### 1. App Router (Next.js 15)

**File-based routing with Server & Client Components:**

```tsx
// app/dashboard/page.tsx (Server Component)
export default async function DashboardPage() {
  // Server-side data fetching
  const data = await getDashboardData()
  
  return <DashboardView data={data} />
}

// components/DashboardView.tsx (Client Component)
'use client'

export function DashboardView({ data }: Props) {
  // Client-side interactivity
  return <div>...</div>
}
```

### 2. Server & Client Components

**Optimal Performance:**
- Server Components for data fetching
- Client Components for interactivity
- Use `'use client'` directive when needed

```tsx
// Server Component (default)
export default async function Page() {
  const data = await fetchData() // Server-side
  return <ClientComponent data={data} />
}

// Client Component
'use client'
export function ClientComponent({ data }) {
  const [state, setState] = useState(data)
  return <div onClick={() => setState(...)}>...</div>
}
```

### 3. Services Architecture

**Clean API Layer:**

```typescript
// services/api/client.ts
export class ApiClient {
  async get<T>(url: string): Promise<ApiResponse<T>> {
    // API logic with interceptors
  }
}

// services/api/user.service.ts
export class UserService {
  static async getUsers(): Promise<User[]> {
    return apiClient.get(API_ENDPOINTS.USERS)
  }
}
```

### 4. Layout System

**Shared layouts with App Router:**

```tsx
// app/layout.tsx
export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <AppLayout>{children}</AppLayout>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 5. State Management (Zustand)

**Client-side state:**

```typescript
// store/themeStore.ts
export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: ThemeMode.SYSTEM,
      setTheme: (theme) => set({ theme }),
    }),
    { name: 'theme-storage' }
  )
)
```

## 🎨 Theme System

```tsx
// components/providers/ThemeProvider.tsx
'use client'

export function ThemeProvider({ children }: Props) {
  const { theme } = useThemeStore()
  
  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
  
  return <>{children}</>
}
```

## 📝 TypeScript Best Practices

```typescript
// Full type safety with Server Components
export interface DashboardPageProps {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function Page({ params, searchParams }: DashboardPageProps) {
  // Typed params and search params
}
```

## 🛠️ Development

### Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_NAME=Next.js Shadcn Template
```

### Code Quality

```bash
# Run linter
npm run lint

# Type check
npx tsc --noEmit
```

## 📦 Build

```bash
# Build for production
npm run build

# Output: .next/
```

## 🎯 Best Practices

✅ **Server Components**: Default for better performance
✅ **Client Components**: Only when needed (use client directive)
✅ **Type Safety**: Full TypeScript coverage
✅ **App Router**: File-based routing
✅ **Metadata API**: SEO optimization
✅ **Image Optimization**: Next.js Image component
✅ **Font Optimization**: Next.js Font optimization
✅ **Code Splitting**: Automatic route-based splitting
✅ **Streaming**: React Suspense boundaries
✅ **Error Handling**: error.tsx and not-found.tsx

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [React Documentation](https://react.dev)
- [Shadcn UI](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## 📄 License

MIT

---

**Happy Coding!** 🚀

