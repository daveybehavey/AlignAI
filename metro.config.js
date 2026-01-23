const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Work around Windows path limitations with node: protocol externals.
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
