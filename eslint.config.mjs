import globals from 'globals'
import stylistic from '@stylistic/eslint-plugin'

export default [
  {
    ignores: [
      '**/node_modules/',
      'build/',
      'dist/'
    ]
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser
      }
    },
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      // Reglas básicas
      'eqeqeq': 'error',
      'no-trailing-spaces': 'error',
      'object-curly-spacing': ['error', 'always'],
      'arrow-spacing': ['error', { 'before': true, 'after': true }],
      'no-console': 'off',

      // Reglas de estilo
      '@stylistic/indent': ['error', 2],
      '@stylistic/linebreak-style': ['error', 'unix'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/semi': ['error', 'never'],

      // Reglas recomendadas
      'no-unused-vars': 'off',
      'no-undef': 'off'
    }
  }
]