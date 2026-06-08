import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname
})

const eslintConfig = [
  {
    ignores: ['.next', 'out', 'node_modules']
  },

  ...compat.config({
    env: {
      browser: true,
      es2021: true
    },
    extends: ['next/core-web-vitals', 'plugin:prettier/recommended'],
    overrides: [
      {
        files: [
          '**/*.js',
          '**/*.jsx',
          '**/*.mjs',
          '**/*.cjs',
          '**/*.ts',
          '**/*.tsx'
        ],
        plugins: ['prettier'],
        rules: {
          'react/react-in-jsx-scope': ['off'],
          'react/jsx-uses-react': ['off'],
          'react/self-closing-comp': 'warn',
          'react/jsx-no-useless-fragment': 'warn',
          'import/no-extraneous-dependencies': 'warn',
          '@next/next/no-img-element': 0,
          'no-await-in-loop': 0,
          'no-undef': 'error',
          'no-console': 'warn',
          'no-return-assign': ['error', 'except-parens'],
          'no-restricted-syntax': [
            2,
            'ForInStatement',
            'LabeledStatement',
            'WithStatement'
          ],
          'no-unused-vars': [
            'warn',
            {
              vars: 'all',
              varsIgnorePattern: '^_',
              // "args": "after-used",
              // "ignoreRestSiblings": true,
              argsIgnorePattern: 'res|next|^err'
            }
          ],
          'prefer-const': [
            'error',
            {
              destructuring: 'all'
            }
          ],
          'arrow-body-style': 'off',
          'no-param-reassign': [
            2,
            {
              props: false
            }
          ],
          'import/prefer-default-export': 0,
          import: 0,
          'func-names': 0,
          'space-before-function-paren': 0,
          'comma-dangle': 0,
          'max-len': 0,
          'import/extensions': 0,
          'no-underscore-dangle': 0,
          'consistent-return': 0,
          'react/display-name': 1,
          'react/no-array-index-key': 0,
          'react/prefer-stateless-function': 0,
          'react/forbid-prop-types': 0,
          'react/no-unescaped-entities': 0,
          'react/function-component-definition': 0,
          'jsx-a11y/accessible-emoji': 0,
          'react/require-default-props': 0,
          'react/jsx-filename-extension': [
            1,
            {
              extensions: ['.js', '.jsx', '.mdx']
            }
          ],
          radix: 0,
          'no-shadow': [
            2,
            {
              hoist: 'all',
              allow: ['resolve', 'reject', 'done', 'next', 'err', 'error']
            }
          ],
          'prettier/prettier': 'warn',
          'jsx-a11y/href-no-hash': 'off',
          'jsx-a11y/anchor-is-valid': [
            'warn',
            {
              aspects: ['invalidHref']
            }
          ],
          'react-hooks/rules-of-hooks': 'error',
          'react-hooks/exhaustive-deps': 'warn'
        }
      }
    ]
  })
]

export default eslintConfig
