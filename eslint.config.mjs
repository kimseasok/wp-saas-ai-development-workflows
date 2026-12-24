export default [{
  files: ['**/*.mjs'],
  ignores: ['**/node_modules/**', 'artifacts/**', 'dist/**'],
  rules: {
    'no-constant-condition': 'error',
    'no-unreachable': 'error',
    'no-unused-vars': ['error', { args: 'after-used' }],
    'eqeqeq': ['error', 'always'],
  },
}];
