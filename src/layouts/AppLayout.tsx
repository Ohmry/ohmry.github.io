import { AppShell, Box } from '@mantine/core';
import type { ReactElement } from 'react';
import { AppHeader } from './AppHeader';
import { AppNavbar } from './AppNavbar';
import { Outlet } from 'react-router';
import styles from './AppLayout.module.css';

export function AppLayout(): ReactElement {
  return (
    <AppShell
      header={{ height: 52 }}
      navbar={{ breakpoint: 0, width: 250 }}
      withBorder={false}
    >
      <AppShell.Header className={styles.header}>
        <AppHeader></AppHeader>
      </AppShell.Header>
      <AppShell.Navbar className={styles.navbar}>
        <AppNavbar></AppNavbar>
      </AppShell.Navbar>
      <AppShell.Main className={styles.main}>
        <Box className={styles.frame} p="md">
          <Outlet />
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
