import { ActionIcon, Button, Flex } from '@mantine/core';
import {
  GithubLogoIcon,
  ListIcon,
  MagnifyingGlassIcon
} from '@phosphor-icons/react';
import type { ReactElement } from 'react';

interface AppHeaderProps {
  toggleMobile: () => void;
  toggleDesktop: () => void;
}

export function AppHeader({
  toggleMobile,
  toggleDesktop
}: AppHeaderProps): ReactElement {
  return (
    <Flex align="center" h="100%" mx="md" gap="xs">
      <ActionIcon
        variant="transparent"
        visibleFrom="sm"
        onClick={toggleDesktop}
        size={36}
      >
        <ListIcon size={29} />
      </ActionIcon>
      <ActionIcon
        variant="transparent"
        hiddenFrom="sm"
        onClick={toggleMobile}
        size={36}
      >
        <ListIcon size={29} />
      </ActionIcon>
      <Button
        variant="outline"
        ml="auto"
        leftSection={<MagnifyingGlassIcon />}
        w="max(35%, 200px)"
      >
        ohmry.github.io
      </Button>
      <ActionIcon variant="filled" radius="xl" size={29} mr="auto">
        <GithubLogoIcon size={22} />
      </ActionIcon>
      {/* <Text c="dimmed" fw="bold" size="lg" mx={{ base: 0, sm: 'auto' }}>
        ohmry.github.io
      </Text>
      <ActionIcon
        variant="filled"
        radius="xl"
        size={29}
        ml={{ base: 'auto', sm: 0 }}
      >
        <GithubLogoIcon size={22}></GithubLogoIcon>
      </ActionIcon> */}
    </Flex>
  );
}
