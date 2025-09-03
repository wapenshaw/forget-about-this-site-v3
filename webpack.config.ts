import { CleanWebpackPlugin } from "clean-webpack-plugin";
import * as CopyWebpackPlugin from "copy-webpack-plugin";
import * as HtmlWebpackPlugin from "html-webpack-plugin";
import * as MiniCssExtractPlugin from "mini-css-extract-plugin";
import { resolve } from "path";
import * as webpack from "webpack";
import * as ZipPlugin from "zip-webpack-plugin";

const config: webpack.Configuration = {
  entry: {
    background: resolve(__dirname, "app/background.ts"),
    manifest: resolve(__dirname, "app/manifest.ts"),
    options: resolve(__dirname, "app/options/options.ts"),
  },
  output: {
    filename: "[name].js",
    path: resolve(__dirname, `dist/${process.env.BROWSER}`),
  },
  optimization: {
    minimize: false,
    moduleIds: "named",
    // namedModules: true,
    // occurrenceOrder: true,
    chunkIds: "total-size",
    removeEmptyChunks: true,
    removeAvailableModules: true,
  },
  resolve: {
    extensions: [".ts", ".js", ".json"],
  },
  module: {
    rules: [
      // Removed ExtractTextPlugin usage for manifest.ts. Add CSS/SCSS rules here if needed.
      {
        test: /\.ts$/,
        use: "ts-loader",
      },
      {
        test: /\.(png|svg)$/,
        use: [
          {
            loader: "file-loader",
            options: {
              context: resolve(__dirname, "app"),
              name: "[path][name].[ext]",
              outputPath: "",
              publicPath: "/",
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin({
      cleanOnceBeforeBuildPatterns: [
        resolve(__dirname, `dist/${process.env.BROWSER}/*`),
      ],
      verbose: false,
    }),
    new webpack.EnvironmentPlugin({
      BROWSER: "",
      npm_package_name: "",
      npm_package_version: "",
      npm_package_description: "",
      npm_package_homepage: "",
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css",
    }),
    new HtmlWebpackPlugin({
      chunks: ["options"],
      filename: "options.html",
      template: resolve(__dirname, "app/options/options.ejs"),
    }),
    new CopyWebpackPlugin({
      patterns: [
        { from: resolve(__dirname, "README.md") },
        { from: resolve(__dirname, "app/_locales"), to: "_locales" },
      ],
    }),
    ...(process.argv.includes("production")
      ? [
          new ZipPlugin({
            exclude: /(manifest|messages)\.js$/,
            filename:
              [
                process.env.npm_package_name,
                process.env.npm_package_version,
                process.env.BROWSER,
              ].join("-") + ".zip",
          }),
        ]
      : []),
  ],
};

export default config;
