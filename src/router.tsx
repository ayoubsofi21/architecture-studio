import { createBrowserRouter, type RouteObject } from 'react-router';
import { Layout } from './components/layout/Layout.tsx';
import { RouteError, RouteFallback } from './pages/RouteStates.tsx';

/** Each page is its own chunk, downloaded when first visited. */
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

const routes: RouteObject[] = [
  { index: true, lazy: page(() => import('./pages/Home.tsx')) },
  { path: 'projects', lazy: page(() => import('./pages/Projects.tsx')) },
  { path: 'projects/:slug', lazy: page(() => import('./pages/ProjectDetail.tsx')) },
  { path: 'studio', lazy: page(() => import('./pages/Studio.tsx')) },
  { path: 'contact', lazy: page(() => import('./pages/Contact.tsx')) },
  { path: 'credits', lazy: page(() => import('./pages/Credits.tsx')) },
  { path: '*', lazy: page(() => import('./pages/NotFound.tsx')) },
];

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    HydrateFallback: RouteFallback,
    children: [{ ErrorBoundary: RouteError, children: routes }],
  },
]);
