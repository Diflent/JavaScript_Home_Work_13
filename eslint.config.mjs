import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';

const compat = new FlatCompat({
  baseDirectory: fileURLToPath(new URL('.', import.meta.url)),
});

export default [
  { ignores: ['dist/'] },
  js.configs.recommended,
  ...compat.extends('airbnb-base'),
  {
    files: ['eslint.config.mjs'],
    languageOptions: { ecmaVersion: 2022 },
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },
];
