import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import { wilayahLoader } from './loader';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    loader: wilayahLoader,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
