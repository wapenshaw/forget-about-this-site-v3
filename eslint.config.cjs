const { defineConfig, globalIgnores } = require('eslint/config')

const tsParser = require('@typescript-eslint/parser')
const typescriptEslint = require('@typescript-eslint/eslint-plugin')
const prettier = require('eslint-plugin-prettier')
const globals = require('globals')
const js = require('@eslint/js')

const { FlatCompat } = require('@eslint/eslintrc')

const compat = new FlatCompat({
	baseDirectory: __dirname,
	recommendedConfig: js.configs.recommended,
	allConfig: js.configs.all,
})

module.exports = defineConfig([
	{
		languageOptions: {
			parser: tsParser,
			ecmaVersion: 2020,
			sourceType: 'module',
			parserOptions: {},

			globals: {
				...globals.browser,
				...globals.node,
			},
		},

		plugins: {
			'@typescript-eslint': typescriptEslint,
			prettier,
		},

		extends: compat.extends('eslint:recommended', 'plugin:@typescript-eslint/recommended', 'plugin:prettier/recommended'),

		rules: {
			'prettier/prettier': 'error',

			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
				},
			],

			'@typescript-eslint/explicit-module-boundary-types': 'off',
		},
	},
	globalIgnores(['**/dist/', '**/build/', '**/node_modules/', '**/zip/']),
	globalIgnores(['**/node_modules/', '**/dist/', '**/build/', '**/zip/', '**/*.zip', '**/*.crx', '**/.vscode/', '**/*.js', '**/*.map']),
])
