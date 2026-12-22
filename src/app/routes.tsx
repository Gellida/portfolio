import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Layout from '../layout/Layout';
import Home from '../pages/Home/Home';
import Projects from '../pages/Projects/Projects';
import PortfolioDetails from '../pages/Projects/PortfolioDetails.tsx';
import OcularIA from '../pages/Projects/OcularIA';
import Via3D from '../pages/Projects/Via3D';
import About from '../pages/About/About';
import Contact from '../pages/Contact/Contact';
import CountriesAnalysis from '../pages/DataStories/CountriesAnalysis';
import Articles from '../pages/Articles/Articles';
import ArticleDetail from '../pages/Articles/ArticleDetail';
import NotFound from '../pages/NotFound/NotFound';

const ComputationalStats = lazy(() => import('../pages/DataStories/ComputationalStats'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/projects',
    element: <Layout><Projects /></Layout>,
  },
  {
    path: '/projects/portafolio-web',
    element: <Layout><PortfolioDetails /></Layout>,
  },
  {
    path: '/projects/ocularia',
    element: <Layout><OcularIA /></Layout>,
  },
  {
    path: '/projects/via3d',
    element: <Layout><Via3D /></Layout>,
  },
  {
    path: '/about',
    element: <Layout><About /></Layout>,
  },
  {
    path: '/contact',
    element: <Layout><Contact /></Layout>,
  },
  {
    path: '/data-stories/countries-analysis',
    element: <Layout><CountriesAnalysis /></Layout>,
  },
  {
    path: '/data-stories/computational-statistics',
    element: (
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
          <ComputationalStats />
        </Suspense>
      </Layout>
    ),
  },
  {
    path: '/articles',
    element: <Layout><Articles /></Layout>,
  },
  {
    path: '/articles/:slug',
    element: <Layout><ArticleDetail /></Layout>,
  },
  {
    path: '*',
    element: <Layout><NotFound /></Layout>,
  },
]);
