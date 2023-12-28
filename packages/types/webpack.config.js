const path = require("path");

module.exports = {
  mode: "production", // or 'development'
  entry: "./index.ts", // Entry file of your library
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "index.js",
    library: "RegiGrid", // Replace with your library name
    libraryTarget: "umd", // Default
    globalObject: "this", // Default
    umdNamedDefine: true,
  },
  externals: {
    underscore: {
      // UMD
      commonjs: "underscore",
      commonjs2: "underscore",
      amd: "underscore",
      root: "_",
    },
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        exclude: /node_modules/,
        use: "ts-loader",
      },
    ],
  },
};
