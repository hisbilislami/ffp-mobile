const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");
const { withTamagui } = require("@tamagui/cli/metro");

const config = getDefaultConfig(__dirname);

const nativeWindConfig = withNativeWind(config, {
  input: "./src/global.css",
});

module.exports = withTamagui(nativeWindConfig, {
  components: ["tamagui"],
  config: "./tamagui.config.ts",
});
