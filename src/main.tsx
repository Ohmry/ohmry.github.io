import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import './index.css';
import { MantineProvider } from '@mantine/core';
import { appRouter } from './routes';
import { RouterProvider } from 'react-router';
import { Notifications } from '@mantine/notifications';
import { theme } from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <Notifications />
      <RouterProvider router={appRouter}></RouterProvider>
    </MantineProvider>
  </StrictMode>
);
