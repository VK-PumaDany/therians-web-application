import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      ...dashboardRoutes, // Spread para incluir rutas de tus funcionalidades
    ],
  },
  {
    path: '*',
    element: <div>404 - Not Found</div>,
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;