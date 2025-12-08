module.exports = {
  style: {
    postcss: {
      plugins: [
        require('autoprefixer')({
          grid: true,
          ignore: ['color-adjust']
        })
      ]
    }
  }
};
