import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout';
import Home from '../pages/Home/Home';

const Projects = lazy(() => import('../pages/Projects/Projects'));
const PortfolioDetails = lazy(() => import('../pages/Projects/PortfolioDetails.tsx'));
const OcularIA = lazy(() => import('../pages/Projects/OcularIA'));
const Via3D = lazy(() => import('../pages/Projects/Via3D'));
const About = lazy(() => import('../pages/About/About'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const CountriesAnalysis = lazy(() => import('../pages/DataStories/CountriesAnalysis'));
const ComputationalStats = lazy(() => import('../pages/DataStories/ComputationalStats'));
const Articles = lazy(() => import('../pages/Articles/Articles'));
const ArticleDetail = lazy(() => import('../pages/Articles/ArticleDetail'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

function LazyRoute({ children }: { children: ReactNode }) {
  return (
    <Layout>
      <Suspense
        fallback={
          <div
            className="flex min-h-[60vh] items-center justify-center"
            role="status"
            aria-live="polite"
          >
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-neutral-300 border-t-teal-600 dark:border-neutral-600 dark:border-t-teal-400" />
          </div>
        }
      >
        {children}
      </Suspense>
    </Layout>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/projects',
    element: <LazyRoute><Projects /></LazyRoute>,
  },
  {
    path: '/projects/portafolio-web',
    element: <LazyRoute><PortfolioDetails /></LazyRoute>,
  },
  {
    path: '/projects/ocularia',
    element: <LazyRoute><OcularIA /></LazyRoute>,
  },
  {
    path: '/projects/via3d',
    element: <LazyRoute><Via3D /></LazyRoute>,
  },
  {
    path: '/about',
    element: <LazyRoute><About /></LazyRoute>,
  },
  {
    path: '/contact',
    element: <LazyRoute><Contact /></LazyRoute>,
  },
  {
    path: '/data-stories/countries-analysis',
    element: <LazyRoute><CountriesAnalysis /></LazyRoute>,
  },
  {
    path: '/data-stories/computational-statistics',
    element: <LazyRoute><ComputationalStats /></LazyRoute>,
  },
  {
    path: '/articles',
    element: <LazyRoute><Articles /></LazyRoute>,
  },
  {
    path: '/articles/:slug',
    element: <LazyRoute><ArticleDetail /></LazyRoute>,
  },
  {
    path: '*',
    element: <LazyRoute><NotFound /></LazyRoute>,
  },
]);
