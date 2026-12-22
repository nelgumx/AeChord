import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'sw.js', 'index.html']
  },
  firebaseRulesPlugin.configs['flat/recommended']
];
