import {
  Text,
  Flex,
  Image,
  type MantineStyleProps,
  UnstyledButton,
  CopyButton,
  Tooltip
} from '@mantine/core';
import type { ReactElement } from 'react';
import { CopyableText } from './CopyableText';

export function UserProfile({ p }: MantineStyleProps): ReactElement {
  return (
    <Flex p={p} gap="sm">
      <Image
        h={70}
        w={70}
        radius="50%"
        bd="1px solid #ddd"
        fit="cover"
        src="/images/profile.png"
      ></Image>
      <Flex direction="column" justify="center" gap={0}>
        <Text size="md" fw="bold">
          Lee Byunghoon
        </Text>
        <CopyableText size='sm' c="dimmed" value="o.ohmry@gmail.com"></CopyableText>
      </Flex>
    </Flex>
  );
}
