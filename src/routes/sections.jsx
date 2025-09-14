import { lazy, Suspense } from 'react';
import { Outlet, Navigate, useRoutes } from 'react-router-dom';

import DashboardLayout from 'src/layouts/dashboard';

export const IndexPage = lazy(() => import('src/pages/app'));
export const BlogPage = lazy(() => import('src/pages/blog'));
export const UserPage = lazy(() => import('src/pages/user'));
export const Trip = lazy(() => import('src/pages/trip'));
export const Fuel = lazy(() => import('src/pages/fuel'));
export const Project = lazy(() => import('src/pages/project'));
export const Vendor = lazy(() => import('src/pages/vendor'));
export const AddVendorForm = lazy(() => import('src/sections/vendor/view/add-vendor'))
export const Vehicle = lazy(() => import('src/pages/vehicle'));
export const Employee = lazy(() => import('src/pages/employee'));
export const Material = lazy(() => import('src/pages/material'));
export const LoginPage = lazy(() => import('src/pages/login'));
export const ProductsPage = lazy(() => import('src/pages/products'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

// ----------------------------------------------------------------------

export default function Router() {
  const routes = useRoutes([
    {
      element: (
        <DashboardLayout>
          <Suspense>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      ),
      children: [
        {path:'/dashboard', element: <IndexPage />},
        { path: 'user', element: <UserPage /> },
        { path: 'trip', element: <Trip /> },
        { path: 'fuel', element: <Fuel /> },
        { path: 'project', element: <Project /> },
        { path: 'vendor', element: <Vendor /> },
        { path: 'add-vendorForm', element: <AddVendorForm /> },
        { path: 'add-vendorForm/:id', element: <AddVendorForm />}, 
        { path: 'vehicle', element: <Vehicle /> },
        { path: 'employee', element: <Employee /> },
        { path: 'material', element: <Material /> },
        { path: 'products', element: <ProductsPage /> },
        { path: 'blog', element: <BlogPage /> },
      ],
    },
    {
      path: '/',
      element: <LoginPage />,
    },
    {
      path: '404',
      element: <Page404 />,
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}
