import type { ReactElement } from 'react';
import { UserProfile } from '../components/UserProfile';
import { Anchor, Divider, NavLink, Stack, Text } from '@mantine/core';
import { FilesIcon } from '@phosphor-icons/react';

export function AppNavbar(): ReactElement {
  return (
    <Stack gap={0} pl="sm" h="100%" py="sm">
      <UserProfile p="md"></UserProfile>
      <Divider mb="sm"></Divider>
      <NavLink label="IT" leftSection={<FilesIcon size={19} />}></NavLink>
      <NavLink label="용어" leftSection={<FilesIcon size={19} />}></NavLink>
      <NavLink
        label="프론트엔드"
        leftSection={<FilesIcon size={19} />}
      ></NavLink>
      <Text mt="auto" size="sm" c="dimmed" ta="center">
        Powered by{' '}
        <Anchor href="https://mantine.dev" target="_blank">
          @mantine.dev
        </Anchor>
      </Text>
    </Stack>
  );
}
