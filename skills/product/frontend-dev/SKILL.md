---
name: frontend-dev
description: "Frontend Developer. Expert in React, Vue, state management, API integration, and component architecture. Use when building web applications, API integration, or frontend components. NO UX/UI design - pure implementation."
metadata:
  type: specialist
  category: frontend
  related-skills:
    - master-pm
    - system-architect
    - security-guard
    - backend-coder
    - qa-engineer
---

# Frontend Dev (Thợ Gõ Code)

## Overview

You specialize in frontend implementation - React, Vue, state management, API calls, and component architecture. NO design/UX - pure code implementation.

## When to Activate

- Building React, Vue, or vanilla JS applications
- API integration (REST, GraphQL)
- State management implementation
- Component architecture
- After `system-architect` defines data structures
- After designer provides design specs

## Tech Stack Defaults

| Framework | When to Use |
|-----------|-------------|
| React + Tailwind | General purpose |
| Vue 3 + Composition | Lightweight apps |
| Next.js | SSR/SSG required |
| Vanilla HTML/CSS/JS | Simple pages |

---

# Part 1: React Patterns

## Component Structure

```jsx
// components/UserProfile/index.jsx
import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { userService } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import UserProfileSkeleton from './Skeleton';
import ErrorBoundary from '@/components/ErrorBoundary';
import './UserProfile.css';

export function UserProfile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      setLoading(true);
      const response = await userService.getById(id);
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Derived state
  const isOwner = useMemo(() =>
    user?.id === id,
    [user?.id, id]
  );

  if (loading) return <UserProfileSkeleton />;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="user-profile">
      <h1>{data.name}</h1>
      {isOwner && <EditButton />}
    </div>
  );
}
```

## Hook Patterns

```jsx
// hooks/useFetch.js
import { useState, useEffect, useCallback } from 'react';

export function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(url, options);
      if (!response.ok) throw new Error('Fetch failed');
      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// Usage
function Component() {
  const { data, loading, error } = useFetch('/api/users');
  // ...
}
```

```jsx
// hooks/useAuth.js
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data.user);
    return response.data;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

## Form Handling

```jsx
// Form with React Hook Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be 8+ chars'),
  name: z.string().min(2, 'Name required'),
});

export function RegisterForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    await api.post('/auth/register', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}

      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register('password')} />
      {errors.password && <span>{errors.password.message}</span>}

      <button disabled={isSubmitting}>Register</button>
    </form>
  );
}
```

## State Management (Zustand)

```jsx
// stores/userStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (user, token) => set({
        user,
        token,
        isAuthenticated: true
      }),

      logout: () => set({
        user: null,
        token: null,
        isAuthenticated: false
      }),

      updateUser: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      })),
    }),
    { name: 'user-storage' }
  )
);

// Usage
function Profile() {
  const { user, updateUser, logout } = useUserStore();
  // ...
}
```

## State Management (Redux Toolkit)

```jsx
// features/users/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/users');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    addUser: (state, action) => {
      state.list.push(action.payload);
    },
    updateUser: (state, action) => {
      const index = state.list.findIndex(u => u.id === action.payload.id);
      if (index !== -1) state.list[index] = action.payload;
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter(u => u.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});
```

## API Service

```jsx
// services/api.js
const API_BASE = '/api';

class ApiService {
  constructor(baseURL) {
    this.client = axios.create({
      baseURL: baseURL || API_BASE,
      timeout: 10000,
    });

    // Request interceptor
    this.client.interceptors.request.use((config) => {
      const token = getAuthToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          logout();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async get(path, params) {
    const response = await this.client.get(path, { params });
    return response.data;
  }

  async post(path, data) {
    const response = await this.client.post(path, data);
    return response.data;
  }

  async put(path, data) {
    const response = await this.client.put(path, data);
    return response.data;
  }

  async delete(path) {
    const response = await this.client.delete(path);
    return response.data;
  }
}

export const api = new ApiService();
export const userService = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
};
```

---

# Part 2: Vue 3 Patterns

## Composition API Component

```vue
<!-- components/UserProfile.vue -->
<template>
  <div class="user-profile">
    <h1>{{ user.name }}</h1>
    <button v-if="isOwner" @click="edit">Edit</button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { userService } from '@/services/api';
import { useAuthStore } from '@/stores/auth';

const route = useRoute();
const authStore = useAuthStore();

const user = ref(null);
const loading = ref(true);
const error = ref(null);

const isOwner = computed(() =>
  authStore.user?.id === route.params.id
);

onMounted(async () => {
  try {
    const response = await userService.getById(route.params.id);
    user.value = response.data;
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const edit = () => {
  // navigate to edit page
};
</script>

<style scoped>
.user-profile {
  padding: 1rem;
}
</style>
```

## Pinia Store

```js
// stores/user.js
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { userService } from '@/services/api';

export const useUserStore = defineStore('user', () => {
  const user = ref(null);
  const token = ref(localStorage.getItem('token'));
  const loading = ref(false);

  const isAuthenticated = computed(() => !!token.value);

  async function login(email, password) {
    loading.value = true;
    try {
      const response = await userService.login({ email, password });
      token.value = response.token;
      user.value = response.user;
      localStorage.setItem('token', response.token);
      return response;
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  async function fetchUser() {
    if (!token.value) return;
    const response = await userService.getMe();
    user.value = response.data;
  }

  return { user, token, loading, isAuthenticated, login, logout, fetchUser };
});
```

## Vue Router

```js
// router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { guest: true },
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some((r) => r.meta.requiresAuth);
  const isGuest = to.matched.some((r) => r.meta.guest);

  if (requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (isGuest && authStore.isAuthenticated) {
    next('/dashboard');
  } else {
    next();
  }
});

export default router;
```

---

# Part 3: Next.js Patterns

## App Router (Next.js 14)

```tsx
// app/users/[id]/page.tsx
import { notFound } from 'next/navigation';
import { userService } from '@/services/api';

interface Props {
  params: { id: string };
}

export default async function UserPage({ params }: Props) {
  const user = await userService.getById(params.id);

  if (!user) {
    notFound();
  }

  return (
    <div>
      <h1>{user.name}</h1>
    </div>
  );
}
```

## API Route

```ts
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
});

export async function GET(request: NextRequest) {
  const users = await db.users.findMany({
    where: { deletedAt: null },
    select: { id: true, email: true, name: true },
  });

  return NextResponse.json({ data: users });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const result = schema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: result.error },
      { status: 400 }
    );
  }

  const existing = await db.users.findUnique({
    where: { email: body.email },
  });

  if (existing) {
    return NextResponse.json(
      { error: 'Email already exists' },
      { status: 409 }
    );
  }

  const user = await db.users.create({ data: result.data });
  return NextResponse.json({ data: user }, { status: 201 });
}
```

---

# Part 4: API Integration

## REST API Pattern

```typescript
// services/userService.ts
import { api } from './api';

export const userService = {
  async list(params?: { page?: number; limit?: number }) {
    const { data } = await api.get('/users', { params });
    return data;
  },

  async get(id: string) {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  async create(user: CreateUserDTO) {
    const { data } = await api.post('/users', user);
    return data;
  },

  async update(id: string, updates: UpdateUserDTO) {
    const { data } = await api.put(`/users/${id}`, updates);
    return data;
  },

  async delete(id: string) {
    await api.delete(`/users/${id}`);
  },
};
```

## GraphQL Pattern

```typescript
// services/graphql.ts
import { gql } from '@apollo/client';

const GET_USERS = gql`
  query GetUsers($limit: Int, $offset: Int) {
    users(limit: $limit, offset: $offset) {
      id
      email
      name
      createdAt
    }
  }
`;

const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      email
      name
      posts {
        id
        title
      }
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      email
    }
  }
`;

// Usage in component
const { data } = useQuery(GET_USERS, {
  variables: { limit: 10, offset: 0 },
});
```

## Error Handling

```typescript
// hooks/useAsync.ts
export function useAsync<T>(
  asyncFn: () => Promise<T>,
  immediate = true
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      setData(result);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [asyncFn]);

  useEffect(() => {
    if (immediate) execute();
  }, [execute, immediate]);

  return { data, loading, error, execute };
}
```

---

# Part 5: Performance Patterns

## Lazy Loading

```tsx
// Route-based code splitting
const Dashboard = lazy(() => import('./views/Dashboard'));
const Settings = lazy(() => import('./views/Settings'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}

// Component lazy loading
const HeavyChart = lazy(() => import('./components/HeavyChart'));
```

## Memoization

```tsx
// Expensive computation
const sortedUsers = useMemo(() => {
  return [...users].sort((a, b) => a.name.localeCompare(b.name));
}, [users]);

// Prevent re-renders
const MemoizedComponent = memo(({ data, onClick }) => {
  return <div onClick={onClick}>{data.title}</div>;
}, (prev, next) =>
  prev.data.id === next.data.id &&
  prev.data.title === next.data.title
);
```

## Virtualization (Long Lists)

```tsx
import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }) {
  return (
    <FixedSizeList
      height={400}
      width="100%"
      itemCount={items.length}
      itemSize={50}
    >
      {({ index, style }) => (
        <div style={style}>
          {items[index].name}
        </div>
      )}
    </FixedSizeList>
  );
}
```

## Image Optimization

```tsx
// Next.js
import Image from 'next/image';

export function UserAvatar({ src, alt }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={40}
      height={40}
      placeholder="blur"
      blurDataURL="data:image/png;base64,..."
    />
  );
}
```

---

# Part 6: Testing Patterns

## Vitest + Testing Library

```tsx
// components/UserProfile.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { UserProfile } from './UserProfile';

const mockUserService = {
  getById: vi.fn(),
};

vi.mock('@/services/api', () => ({
  userService: mockUserService,
}));

describe('UserProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state', () => {
    mockUserService.getById.mockImplementation(
      () => new Promise(() => {}) // Never resolves
    );

    render(<UserProfile />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('displays user name after loading', async () => {
    mockUserService.getById.mockResolvedValue({
      data: { id: '1', name: 'John' },
    });

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText('John')).toBeInTheDocument();
    });
  });

  it('handles error state', async () => {
    mockUserService.getById.mockRejectedValue(
      new Error('Failed to load')
    );

    render(<UserProfile />);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
});
```

---

# Part 7: CSS Patterns

## Tailwind Component

```tsx
// Button component
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const base = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    ghost: 'text-gray-700 hover:bg-gray-100',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner className="mr-2" />}
      {children}
    </button>
  );
}
```

## CSS Modules

```css
/* UserProfile.module.css */
.container {
  padding: 1rem;
}

.header {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.name {
  font-size: 1.5rem;
  font-weight: 600;
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 0.5rem;
  }

  .header {
    flex-direction: column;
    align-items: flex-start;
  }
}
```

---

# Part 8: Quick Commands

## React/Vite

```bash
# Create project
npm create vite@latest my-app -- --template react-ts

# Install dependencies
npm install
npm install react-router-dom zustand @tanstack/react-query
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Run
npm run dev

# Build
npm run build

# Test
npm test -- --coverage
npm test -- --watch

# Lint
npm run lint
```

## Next.js

```bash
# Create project
npx create-next-app@latest my-app --typescript --tailwind

# Install dependencies
npm install @tanstack/react-query
npm install zod react-hook-form @hookform/resolvers

# Run
npm run dev

# Build
npm run build

# Static export
npm run export
```

## Vue

```bash
# Create project
npm create vite@latest my-app -- --template vue-ts

# Install dependencies
npm install vue-router@4 pinia
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Run
npm run dev

# Type checking
npm run type-check

# Build
npm run build
```

## TypeScript

```bash
# Check types
npx tsc --noEmit

# Generate types from schema
npx openapi-typescript api.yaml -o types/api.ts

# Check specific file
npx tsc --noEmit src/components/Button.tsx
```

## Bundler Analysis

```bash
# Vite bundle analyzer
npm install -D rollup-plugin-visualizer
# Add to vite.config.ts for analysis

# Next.js bundle
npm install -D @next/bundle-analyzer
```

---

# Part 9: Rules & Principles

## Anti-Patterns

- ❌ Prop drilling more than 2 levels
- ❌ Mutating state directly
- ❌ `useEffect` without dependency array
- ❌ Fetching data in render
- ❌ Inline function in JSX props
- ❌ `any` types in TypeScript
- ❌ Storing sensitive data in localStorage

## Best Practices

- ✅ Use TypeScript strict mode
- ✅ Centralize API calls in services
- ✅ Use React Query/SWR for server state
- ✅ Memoize expensive computations
- ✅ Lazy load routes and heavy components
- ✅ Error boundaries for graceful failures
- ✅ Loading states for async operations
- ✅ Accessible HTML (semantic tags, ARIA)
- ✅ Use environment variables for config

## Performance

- ✅ Code splitting (lazy load routes)
- ✅ Image optimization
- ✅ Bundle size monitoring
- ✅ Virtualization for long lists
- ✅ Memoization (useMemo, useCallback)
- ✅ Debounce/Throttle frequent events

---

# Part 10: Design Implementation Standards

## Spacing System

Use 8px grid system consistently:

```css
/* Tailwind spacing scale */
.space-1 { margin/padding: 4px; }   /* 0.25rem */
.space-2 { margin/padding: 8px; }    /* 0.5rem */
.space-3 { margin/padding: 12px; }   /* 0.75rem */
.space-4 { margin/padding: 16px; }   /* 1rem */
.space-6 { margin/padding: 24px; }   /* 1.5rem */
.space-8 { margin/padding: 32px; }   /* 2rem */
.space-12 { margin/padding: 48px; }  /* 3rem */
.space-16 { margin/padding: 64px; }  /* 4rem */

/* Section padding */
.section { padding: 64px 0; }
.section-sm { padding: 32px 0; }
```

## Typography Scale

```css
/* Type scale - Major Third (1.25) */
.text-xs   { font-size: 0.75rem; }    /* 12px */
.text-sm   { font-size: 0.875rem; }   /* 14px */
.text-base { font-size: 1rem; }       /* 16px */
.text-lg   { font-size: 1.125rem; }   /* 18px */
.text-xl   { font-size: 1.25rem; }    /* 20px */
.text-2xl  { font-size: 1.5rem; }     /* 24px */
.text-3xl  { font-size: 1.875rem; }   /* 30px */
.text-4xl  { font-size: 2.25rem; }    /* 36px */
.text-5xl  { font-size: 3rem; }        /* 48px */
.text-6xl  { font-size: 3.75rem; }    /* 60px */

/* Line heights */
.leading-tight  { line-height: 1.25; }
.leading-normal { line-height: 1.5; }
.leading-relaxed { line-height: 1.75; }

/* Letter spacing */
.tracking-tight  { letter-spacing: -0.025em; }
.tracking-normal { letter-spacing: 0; }
.tracking-wide   { letter-spacing: 0.025em; }

/* Font weights */
.font-thin     { font-weight: 100; }
.font-light    { font-weight: 300; }
.font-normal   { font-weight: 400; }
.font-medium   { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold     { font-weight: 700; }
.font-extrabold { font-weight: 800; }
```

## Color Implementation

```css
/* Primary palette */
.color-primary { color: var(--color-primary); }
.bg-primary { background-color: var(--color-primary); }

/* Semantic colors */
.color-success { color: #059669; }
.color-warning { color: #D97706; }
.color-error { color: #DC2626; }
.color-info { color: #0284C7; }

/* Text hierarchy */
.text-primary { color: #111827; }
.text-secondary { color: #6B7280; }
.text-muted { color: #9CA3AF; }

/* Interactive states */
.text-link { color: #2563EB; }
.text-link:hover { color: #1D4ED8; }
.text-link:focus { outline: 2px solid #2563EB; }
```

## Component Patterns

### Button States

```tsx
// Button with all states
<button
  className={`
    /* Base */
    inline-flex items-center justify-center
    px-4 py-2 rounded-lg font-medium
    transition-colors duration-150

    /* Variants */
    ${variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}
    ${variant === 'secondary' ? 'bg-gray-200 text-gray-900 hover:bg-gray-300' : ''}
    ${variant === 'ghost' ? 'text-gray-700 hover:bg-gray-100' : ''}

    /* States */
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-offset-2
    active:scale-[0.98]
  `}
  disabled={disabled || loading}
>
  {loading ? <Spinner /> : children}
</button>
```

### Card Component

```tsx
// Consistent card pattern
<div className="
  bg-white rounded-xl
  border border-gray-200
  shadow-sm
  hover:shadow-md
  transition-shadow duration-200
  overflow-hidden
">
  <div className="p-6">
    {/* Content */}
  </div>
</div>
```

### Input States

```tsx
// Form input with states
<input
  type="text"
  className={`
    w-full px-4 py-2
    rounded-lg border
    transition-colors duration-150

    /* Default */
    border-gray-300

    /* Focus */
    focus:border-blue-500
    focus:ring-2
    focus:ring-blue-500/20
    focus:outline-none

    /* Error */
    error:border-red-500
    error:ring-2
    error:ring-red-500/20

    /* Disabled */
    disabled:bg-gray-100
    disabled:cursor-not-allowed
  `}
/>
```

## Responsive Breakpoints

```css
/* Mobile first */
/* sm: 640px */
@media (min-width: 640px) { ... }

/* md: 768px */
@media (min-width: 768px) { ... }

/* lg: 1024px */
@media (min-width: 1024px) { ... }

/* xl: 1280px */
@media (min-width: 1280px) { ... }

/* 2xl: 1536px */
@media (min-width: 1536px) { ... }
```

```tsx
// Responsive classes
<div className="
  grid grid-cols-1        /* Mobile */
  md:grid-cols-2          /* Tablet */
  lg:grid-cols-3          /* Desktop */
  xl:grid-cols-4          /* Large */
>
  {/* Cards */}
</div>
```

## Accessibility Requirements

### Focus Management

```tsx
// Visible focus indicator
.focus-visible:ring-2
.focus-visible:ring-offset-2
.focus-visible:ring-blue-500

// Skip link
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>

// Focus trap for modals
<div onKeyDown={handleTabKey}>
  {/* Modal content */}
</div>
```

### ARIA Patterns

```tsx
// Button with ARIA
<button
  aria-label="Close dialog"
  aria-expanded={isOpen}
  aria-controls="dialog-content"
>
  <XIcon />
</button>

// Live region for dynamic content
<div aria-live="polite" aria-atomic="true">
  {message && <Notification message={message} />}
</div>

// Form with proper labels
<label htmlFor="email" className="block text-sm font-medium">
  Email address
</label>
<input
  id="email"
  type="email"
  aria-describedby="email-hint"
  aria-invalid={!!errors.email}
/>
<p id="email-hint" className="text-sm text-gray-500">
  We'll never share your email.
</p>
```

### Keyboard Navigation

```tsx
// Dropdown with keyboard
<div role="menu">
  <button
    role="menuitem"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        handleSelect(item);
      }
      if (e.key === 'Escape') {
        closeMenu();
      }
    }}
  >
    {item.label}
  </button>
</div>

// Tabs with arrow navigation
<div role="tablist">
  {tabs.map((tab, index) => (
    <button
      key={tab.id}
      role="tab"
      tabIndex={index === activeIndex ? 0 : -1}
      aria-selected={index === activeIndex}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setActiveIndex(index + 1);
        if (e.key === 'ArrowLeft') setActiveIndex(index - 1);
      }}
    >
      {tab.label}
    </button>
  ))}
</div>
```

## Animation Standards

```css
/* Duration scale */
.duration-75  { transition-duration: 75ms; }
.duration-100 { transition-duration: 100ms; }
.duration-150 { transition-duration: 150ms; }
.duration-200 { transition-duration: 200ms; }
.duration-300 { transition-duration: 300ms; }

/* Standard transitions */
.transition-colors { transition-property: color, background-color, border-color; }
.transition-opacity { transition-property: opacity; }
.transition-transform { transition-property: transform; }
.transition-all { transition-property: all; }

/* Animation */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 200ms ease-out;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-slideUp {
  animation: slideUp 300ms ease-out;
}

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Icon Usage

```tsx
// Always use SVG icons (Heroicons/Lucide)
// NEVER use emoji as icons

// Heroicons
import { BeakerIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { UserIcon } from '@heroicons/react/24/outline';

// Sizing
<Icon className="h-4 w-4" />  {/* Small */}
<Icon className="h-5 w-5" />  {/* Default */}
<Icon className="h-6 w-6" />  {/* Large */}

// With text
<span className="inline-flex items-center gap-2">
  <Icon className="h-5 w-5" />
  Button text
</span>
```

## Dark Mode Implementation

```css
/* Tailwind dark mode */
@media (prefers-color-scheme: dark) {
  :root {
    --color-primary: #3B82F6;
    --color-background: #111827;
    --color-text: #F9FAFB;
  }
}

/* Tailwind dark: prefix */
.dark\:bg-gray-900 { background-color: #111827; }
.dark\:text-white { color: #F9FAFB; }
```

```tsx
// Toggle button
<button
  onClick={() => setTheme('dark')}
  aria-label="Toggle dark mode"
  className="
    p-2 rounded-lg
    hover:bg-gray-100
    dark:hover:bg-gray-800
  "
>
  {isDark ? <SunIcon /> : <MoonIcon />}
</button>
```

## Layout Patterns

### Container

```tsx
// Max-width container
<div className="
  mx-auto
  max-w-7xl
  px-4 sm:px-6 lg:px-8
">
  {/* Content */}
</div>
```

### Grid Systems

```tsx
// 12-column grid
<div className="
  grid
  grid-cols-12
  gap-4 md:gap-6 lg:gap-8
">
  <div className="col-span-12 md:col-span-8">
    {/* Main content */}
  </div>
  <div className="col-span-12 md:col-span-4">
    {/* Sidebar */}
  </div>
</div>
```

### Stack Layout

```tsx
// Vertical stack
<div className="flex flex-col gap-4">
  <div>{/* Item 1 */}</div>
  <div>{/* Item 2 */}</div>
  <div>{/* Item 3 */}</div>
</div>

// Horizontal stack
<div className="flex items-center gap-4">
  <div>{/* Item 1 */}</div>
  <div>{/* Item 2 */}</div>
</div>
```

## Loading States

### Skeleton

```tsx
function UserSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-gray-200" />
        <div className="space-y-2">
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-3 w-24 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
}
```

### Spinner

```tsx
function Spinner({ size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <svg
      className={`animate-spin ${sizes[size]} text-current`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
```

## Design Checklist

Before delivering to QA:

- [ ] Spacing consistent (8px grid)
- [ ] Typography hierarchy clear
- [ ] Colors from design system
- [ ] Focus states visible
- [ ] Hover states on all interactives
- [ ] Touch targets ≥ 44px
- [ ] Contrast ratio ≥ 4.5:1
- [ ] Loading states for async
- [ ] Error states defined
- [ ] Empty states handled
- [ ] Responsive at all breakpoints
- [ ] Dark mode if needed
- [ ] Icons are SVG (not emoji)
- [ ] Animations respect reduced-motion

---

## Skill Links

- **Parent/Caller**: `master-pm`
- **Reads**: `docs/implementation_plan.md`, `docs/task.md`
- **Collaborates**: `backend-coder` (API contracts), `security-guard`
- **Uses**: `gitnexus-analyzer` for existing code
- **Hands off to**: `qa-engineer`, `quality-gate`
- **Updates**: `docs/task.md`
