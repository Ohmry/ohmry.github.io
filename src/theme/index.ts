import { createTheme, type MantineColorsTuple } from '@mantine/core';

const brandColor: MantineColorsTuple = [
  '#eef1fa',
  '#dbe0f3',
  '#b4bfe7',
  '#8b9cdc',
  '#687ed2',
  '#526bcb',
  '#3b4ea1', // 인덱스 6: 요청하신 메인 색상
  '#344797',
  '#2c3e87',
  '#223377',
];

export const theme = createTheme({
  colors: {
    brand: brandColor,
  },
  primaryColor: 'brand',
  primaryShade: 6,
});