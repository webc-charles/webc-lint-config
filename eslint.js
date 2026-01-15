module.exports = {
  rules: {
    'object-curly-newline': [
      'error',
      {
        ImportDeclaration: { multiline: true, minProperties: 2 },
        ExportDeclaration: { multiline: true, minProperties: 2 },
      },
    ],
  },
}
