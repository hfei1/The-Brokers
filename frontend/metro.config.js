const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Tell Metro to transpile zustand (add more packages to this array if needed)
config.resolver.transpilePackages = ['zustand'];

module.exports = config; 