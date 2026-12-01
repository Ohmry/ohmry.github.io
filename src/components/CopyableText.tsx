import type { ReactElement } from 'react';
import { useHover } from '@mantine/hooks';
import {
  ActionIcon,
  CopyButton,
  Flex,
  Tooltip,
  UnstyledButton,
  type UnstyledButtonProps
} from '@mantine/core';
import { CheckIcon, CopyIcon } from '@phosphor-icons/react';

interface CopyableTextProps extends Pick<UnstyledButtonProps, 'c' | 'size'> {
  value: string;
  label?: string;
}
export function CopyableText({
  value,
  label,
  c,
  size
}: CopyableTextProps): ReactElement {
  const { hovered, ref } = useHover();
  return (
    <Flex ref={ref} align="center" gap={1}>
      <UnstyledButton c={c} fz={size}>
        {label ?? value}
      </UnstyledButton>
      {hovered && (
        <CopyButton value={value} timeout={3000}>
          {({ copied, copy }) => (
            <Tooltip
              label={copied ? 'Copied' : 'Copy'}
              withArrow
              position="right"
            >
              <ActionIcon
                color={copied ? 'teal' : 'gray'}
                variant="transparent"
                onClick={copy}
                size="sm"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </ActionIcon>
            </Tooltip>
          )}
        </CopyButton>
      )}
    </Flex>
  );
}
