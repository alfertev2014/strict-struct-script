// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import { noDynamicStruct, noMutable, noOop, noRestrictSyntax, noRestrictSyntaxTS } from '../src/index.ts';

export default defineConfig(
  {
    ignores: ["**/dist"],
  },
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      'no-restricted-syntax': ['error', ...noDynamicStruct, ...noOop, ...noMutable, ...noRestrictSyntax, ...noRestrictSyntaxTS]
    }
  }
);
