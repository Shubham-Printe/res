const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const webpack = require('webpack');
const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/index.tsx',
  devServer: {
    port: 7005,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
    },
  },
  output: {
    publicPath: 'http://localhost:7005/',
    path: path.resolve(__dirname, 'dist'),
    filename: 'main.js',
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-react', '@babel/preset-typescript'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'profile',
      filename: 'remoteEntry.js',
      exposes: {
        './ProfilePage': './src/components/ProfilePage',
        './ProfilePageSimple': './src/components/ProfilePageSimple',
        './ProfileAppStandalone': './src/components/ProfileAppStandalone',
        './ProfileAppMinimal': './src/components/ProfileAppMinimal',
        './UserProfile': './src/components/UserProfile',
        './ProfileSettings': './src/components/ProfileSettings',
        './ProfileEdit': './src/components/ProfileEdit',
        './ProfileProvider': './src/components/ProfileProvider',
      },
      shared: {
        react: {
          singleton: true,
          eager: false,
          requiredVersion: '^18.3.1',
        },
        'react-dom': {
          singleton: true,
          eager: false,
          requiredVersion: '^18.3.1',
        },
        'react-router-dom': {
          singleton: true,
          eager: false,
          requiredVersion: '^6.30.1',
        },
        '@mui/material': {
          singleton: true,
          eager: false,
          requiredVersion: '^5.18.0',
        },
        '@emotion/react': {
          singleton: true,
          eager: false,
          requiredVersion: '^11.14.0',
        },
        '@emotion/styled': {
          singleton: true,
          eager: false,
          requiredVersion: '^11.14.1',
        },
        '@shopsphere/shared': {
          singleton: true,
          eager: false,
        },
      },
    }),
    new webpack.DefinePlugin({
      'process.env': JSON.stringify({
        REACT_APP_API_URL: process.env.REACT_APP_API_URL || 'http://localhost:7005/api',
      }),
    }),
  ],
};
