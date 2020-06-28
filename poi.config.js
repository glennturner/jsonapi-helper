module.exports = {
  entry: './index.js',
  output: {
    dir: 'dist',
    fileNames: {
      js: 'jsonapi-helper.min.js'
    },
    format: 'cjs'
  },
  babel: {
    jsx: 'vue'
  }
};
