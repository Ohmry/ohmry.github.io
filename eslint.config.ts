import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import eslintReact from '@eslint-react/eslint-plugin';
import json from '@eslint/json';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintJs from '@eslint/js';

export default defineConfig([
  // lint 수행 시 제외대상 설정
  globalIgnores([
    'node_modules',
    'public',
    'src-tauri',
    'package.json',
    'pnpm-lock.yaml',
    'tsconfig*.json',
    'dist'
  ]),
  {
    files: ['**/*.{js,mjs,cjs,mts,cts,jsx}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser }
  },
  {
    files: ['**/*.{ts,tsx}'],
    // Extend recommended rule sets from:
    // 1. ESLint JS's recommended rules
    // 2. TypeScript ESLint recommended rules
    // 3. ESLint React's recommended-typescript rules
    extends: [
      eslintJs.configs.recommended,
      tseslint.configs.recommended,
      eslintReact.configs['recommended-typescript']
    ],
    // Configure language/parsing options
    languageOptions: {
      // Use TypeScript ESLint parser for TypeScript files
      parser: tseslint.parser,
      parserOptions: {
        // Enable project service for better TypeScript integration
        projectService: true,
        tsconfigRootDir: import.meta.dirname
      }
    },
    // Custom rule overrides (modify rule levels or disable rules)
    rules: {
      '@eslint-react/no-missing-key': 'warn'
    }
  },
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended']
  },
  {
    files: ['**/*.jsonc'],
    plugins: { json },
    language: 'json/jsonc',
    extends: ['json/recommended']
  }
]);
