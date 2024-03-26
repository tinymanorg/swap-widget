import type {StorybookConfig} from "@storybook/react-webpack5";
import {ProvidePlugin} from "webpack";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/preset-create-react-app",
    "@storybook/addon-interactions"
  ],
  framework: {
    name: "@storybook/react-webpack5",
    options: {}
  },
  docs: {
    autodocs: "tag"
  },
  staticDirs: ["../public"],
  webpackFinal: async (config) => {
    config.plugins?.push(
      new ProvidePlugin({
        process: "process/browser",
        Buffer: ["buffer", "Buffer"]
      })
    );

    return config;
  }
};
export default config;
