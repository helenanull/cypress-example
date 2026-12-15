import js from '@eslint/js'
import globals from 'globals'
import cypress from 'eslint-plugin-cypress'
import chaiFriendly from 'eslint-plugin-chai-friendly'
import stylistic from '@stylistic/eslint-plugin'

export default [
    {
        ignores: [
            'node_modules/**',
            'cypress/screenshots/**',
            'cypress/videos/**',
            'cypress/downloads/**'
        ]
    },
    js.configs.recommended,
    cypress.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        languageOptions: {
            ecmaVersion: 'latest',
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        plugins: {
            'chai-friendly': chaiFriendly,
            '@stylistic': stylistic
        },
        rules: {
            'no-unused-expressions': 'off',
            'chai-friendly/no-unused-expressions': 'error',
            'no-use-before-define': ['error', {
                functions: false
            }],
            'object-shorthand': ['error', 'never'],
            '@stylistic/indent': ['error', 4],
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/semi': ['error', 'never'],
            '@stylistic/comma-dangle': ['error', 'never']
        }
    }
]
