import path from 'path';
import CopyWebpackPlugin from 'copy-webpack-plugin';
import { Configuration } from 'webpack';

const config = (env: any): Configuration => ({
  mode: env.production ? 'production' : 'development',
  target: 'web',
  devtool: env.production ? 'source-map' : 'eval-source-map',

  entry: {
    module: './src/module.ts',
  },

  output: {
    path: path.resolve(__dirname, '../../dist'),
    filename: '[name].js',
    libraryTarget: 'amd',
    clean: true,
  },

  externals: [
    'lodash',
    'react',
    'react-dom',
    '@grafana/data',
    '@grafana/ui',
    '@grafana/runtime',
  ],

  plugins: [
    new CopyWebpackPlugin({
      patterns: [
        { from: 'src/plugin.json', to: '.' },
        { from: 'src/README.md', to: '.', noErrorOnMissing: true },
        { from: 'src/CHANGELOG.md', to: '.', noErrorOnMissing: true },
        { from: 'src/img/*', to: '.', noErrorOnMissing: true },
      ],
    }),
  ],

  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    modules: [path.resolve(__dirname, '../../src'), 'node_modules'],
  },

  module: {
    rules: [
      {
        test: /\.[tj]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'swc-loader',
          options: {
            jsc: {
              parser: {
                syntax: 'typescript',
                tsx: true,
                decorators: false,
                dynamicImport: true,
              },
              target: 'es2015',
              loose: false,
              externalHelpers: false,
            },
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.s[ac]ss$/,
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/,
        type: 'asset/resource',
      },
    ],
  },

  watchOptions: {
    ignored: /node_modules/,
  },
});

export default config;
