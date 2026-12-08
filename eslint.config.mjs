// @ts-check
import eslint from '@eslint/js';
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import angular from '@angular-eslint/eslint-plugin';
import angularEslint from 'angular-eslint';
import angularTemplate from '@angular-eslint/eslint-plugin-template';
import angularTemplateParser from '@angular-eslint/template-parser';

import globals from 'globals';

// angular-eslint 22 no longer exposes `configs` on the plugin packages; the premade
// rule sets live in the umbrella package as arrays of flat configs.
const rulesOf = (config) => Object.assign({}, ...[config].flat().map((c) => c.rules));

export default [
  {
    ignores: [
      'src/openApi/**/*',
      'dist/**/*',
      '.angular/**/*',
      'coverage/**/*',
      'node_modules/**/*',
    ],
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        ...globals.jasmine,
        google: 'readonly',
      },
      parserOptions: {
        project: ['./tsconfig.json'],
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      '@angular-eslint': angular,
    },
    rules: {
      ...eslint.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
      ...rulesOf(angularEslint.configs.tsRecommended),
      // The Angular 22 migration pins `ChangeDetectionStrategy.Eager` on existing components to keep
      // the v21 behaviour. Remove this override once components are moved to OnPush.
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: 'app',
          style: 'camelCase',
        },
      ],
      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: 'app',
          style: 'kebab-case',
        },
      ],
    },
  },
  {
    files: ['**/*.html'],
    languageOptions: {
      parser: angularTemplateParser,
    },
    plugins: {
      '@angular-eslint/template': angularTemplate,
    },
    rules: {
      ...rulesOf(angularEslint.configs.templateRecommended),
      ...rulesOf(angularEslint.configs.templateAccessibility),
    },
  },
];
