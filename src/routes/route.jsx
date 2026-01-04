
import { APPLICATION_ROUTES } from './routeconfig';
import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../layout/Layout';
import HomePage from '../pages/HomePage';

// For now, Home is a simple component. Replace with lazy import when you have a real component.
const Home = HomePage;

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={APPLICATION_ROUTES.ANALYTICS} element={<Suspense fallback={<div>Loading...</div>}><Home /></Suspense>} />
      </Route>
    </Routes>
  );
}
