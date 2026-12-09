module.exports = function (api) {
  api.cache(true);
  return {
    // babel-preset-expo (SDK 54) adds the react-native-worklets / Reanimated
    // plugin automatically — listing it here as well runs it twice.
    presets: ['babel-preset-expo'],
  };
};
