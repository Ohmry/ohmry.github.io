import { AppShell, Box } from '@mantine/core';
import { type ReactElement } from 'react';
import { AppHeader } from './AppHeader';
import { AppNavbar } from './AppNavbar';
import { Outlet } from 'react-router';
import { useDisclosure } from '@mantine/hooks';
import styles from './AppLayout.module.css';

export function AppLayout(): ReactElement {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);

  return (
    <AppShell
      header={{ height: 52 }}
      navbar={{
        breakpoint: 'sm',
        width: 300,
        collapsed: {
          mobile: !mobileOpened,
          desktop: !desktopOpened
        }
      }}
      withBorder={false}
    >
      <AppShell.Header className={styles.header}>
        <AppHeader
          toggleDesktop={toggleDesktop}
          toggleMobile={toggleMobile}
        ></AppHeader>
      </AppShell.Header>
      <AppShell.Navbar className={styles.navbar}>
        <AppNavbar></AppNavbar>
      </AppShell.Navbar>
      <AppShell.Main className={styles.main}>
        <Box className={styles.frame} p="md" mx="xs">
          <Outlet />
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
