const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

// Dynamic configuration based on environment
const getEnvironmentConfig = () => {
  const env = process.env.NODE_ENV || 'development';
  const isDevelopment = env === 'development';
  const isProduction = env === 'production';
  
  return {
    env,
    isDevelopment,
    isProduction,
    mode: isDevelopment ? 'development' : 'production',
  };
};

// Get remote URLs based on environment
const getRemoteUrls = () => {
  const env = process.env.NODE_ENV || 'development';
  
  const urls = {
    development: {
      productCatalog: process.env.REACT_APP_PRODUCT_CATALOG_URL || 'http://localhost:3001/remoteEntry.js',
      cart: process.env.REACT_APP_CART_URL || 'http://localhost:3002/remoteEntry.js',
      checkout: process.env.REACT_APP_CHECKOUT_URL || 'http://localhost:3003/remoteEntry.js',
    },
    staging: {
      productCatalog: process.env.REACT_APP_PRODUCT_CATALOG_URL || 'https://staging-catalog.shopsphere.com/remoteEntry.js',
      cart: process.env.REACT_APP_CART_URL || 'https://staging-cart.shopsphere.com/remoteEntry.js',
      checkout: process.env.REACT_APP_CHECKOUT_URL || 'https://staging-checkout.shopsphere.com/remoteEntry.js',
    },
    production: {
      productCatalog: process.env.REACT_APP_PRODUCT_CATALOG_URL || 'https://catalog.shopsphere.com/remoteEntry.js',
      cart: process.env.REACT_APP_CART_URL || 'https://cart.shopsphere.com/remoteEntry.js',
      checkout: process.env.REACT_APP_CHECKOUT_URL || 'https://checkout.shopsphere.com/remoteEntry.js',
    },
  };
  
  return urls[env] || urls.development;
};

// Get shared dependencies configuration
const getSharedDependencies = () => {
  return {
    react: {
      singleton: true,
      requiredVersion: '^18.2.0',
      eager: false, // Prevent eager consumption errors
    },
    'react-dom': {
      singleton: true,
      requiredVersion: '^18.2.0',
      eager: false,
    },
    'react-router-dom': {
      singleton: true,
      requiredVersion: '^6.15.0',
      eager: false,
    },
    '@mui/material': {
      singleton: true,
      requiredVersion: '^5.14.0',
      eager: false,
    },
    '@emotion/react': {
      singleton: true,
      requiredVersion: '^11.11.0',
      eager: false,
    },
    '@emotion/styled': {
      singleton: true,
      requiredVersion: '^11.11.0',
      eager: false,
    },
    '@mui/icons-material': {
      singleton: true,
      requiredVersion: '^5.14.0',
      eager: false,
    },
    '@shopsphere/shared': {
      singleton: true,
      eager: false,
    },
  };
};

// Get optimization configuration
const getOptimization = (config) => {
  if (config.isProduction) {
    return {
      minimize: true,
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
          shared: {
            name: 'shared',
            minChunks: 2,
            chunks: 'all',
            enforce: true,
          },
        },
      },
    };
  }
  
  return {};
};

// Get devServer configuration
const getDevServerConfig = (config) => {
  if (config.isDevelopment) {
    return {
      port: 3000,
      historyApiFallback: true,
      hot: true,
      client: {
        overlay: false, // Disable error overlay to see error boundaries
      },
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
      },
    };
  }
  
  return undefined;
};

module.exports = () => {
  const config = getEnvironmentConfig();
  const remoteUrls = getRemoteUrls();
  const sharedDependencies = getSharedDependencies();
  
  console.log(`🏗️  Building Container for ${config.env} environment`);
  console.log(`📦 Remote URLs:`, remoteUrls);
  
  return {
    entry: './src/index.tsx',
    mode: config.mode,
    devServer: getDevServerConfig(config),
    resolve: {
      extensions: ['.tsx', '.ts', '.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.(ts|tsx)$/,
          use: {
            loader: 'ts-loader',
            options: {
              compilerOptions: {
                noEmit: false,
              },
            },
          },
          exclude: /node_modules/,
        },
        {
          test: /\.(js|jsx)$/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-react', '@babel/preset-typescript'],
            },
          },
          exclude: /node_modules/,
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.(png|jpe?g|gif|svg)$/i,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new ModuleFederationPlugin({
        name: 'container',
        remotes: {
          productCatalog: `productCatalog@${remoteUrls.productCatalog}`,
          cart: `cart@${remoteUrls.cart}`,
          checkout: `checkout@${remoteUrls.checkout}`,
        },
        shared: sharedDependencies,
      }),
      new HtmlWebpackPlugin({
        template: './public/index.html',
        minify: config.isProduction ? {
          removeComments: true,
          collapseWhitespace: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
          removeEmptyAttributes: true,
          removeStyleLinkTypeAttributes: true,
          keepClosingSlash: true,
          minifyJS: true,
          minifyCSS: true,
          minifyURLs: true,
        } : false,
      }),
    ],
    optimization: getOptimization(config),
    performance: {
      hints: config.isProduction ? 'warning' : false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
  };
};
