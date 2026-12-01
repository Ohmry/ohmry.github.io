import { createBrowserRouter } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';
import { MainPage } from '../pages/MainPage';

export const appRouter = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      {
        index: true,
        path: '/',
        Component: MainPage
      }
    ]
  }
]);
