import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
	{ ignores: ['dist'] },
	{
		files: ['**/*.{js,jsx}'],
		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
			parserOptions: {
				ecmaVersion: 'latest',
				ecmaFeatures: { jsx: true },
				sourceType: 'module',
			},
		},
		plugins: {
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
		},
		rules: {
			'no-unused-vars': 'warn',
			'no-console': 'warn',
			'no-var': 'error',
			'no-multiple-empty-lines': ['error', { max: 1 }],
			curly: ['error', 'all'],
			semi: ['error'],
			quotes: ['error', 'single'],
			'prefer-arrow-callbacks': ['error'],
			'prefer-template': ['error'],
			'react/no-unescaped-entities': 'off',
			'@next/next/no-page-custom-font': 'off',
		},
	},
];
