module.exports = {
  rules: {
    'object-curly-newline': [
      'error',
      {
        ImportDeclaration: { multiline: true, minProperties: 2 },
        ExportDeclaration: { multiline: true, minProperties: 2 },
      },
    ],
    'modules-newlines/import-declaration-newline': 'error',
    'modules-newlines/export-declaration-newline': 'error',
    indent: ['error', 2, { ImportDeclaration: 1 }],
  },
}
