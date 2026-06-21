// eslint-disable-next-line import-x/no-anonymous-default-export
export default {
  '**/*.md,!**/test/**/*.md': 'prettier --write',
  '**/package.json': 'prettier --write --plugin=prettier-plugin-packagejson',
  '**/*.{js,ts}': 'xo --fix',
};
