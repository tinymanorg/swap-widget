import type {Preview} from "@storybook/react";

import "../src/core/ui/style/_global.scss";
import "./_storybook-color-configuration.scss";

const preview: Preview = {
  parameters: {
    actions: {argTypesRegex: "^on[A-Z].*"},
    themes: {
      default: "light",
      list: [
        {
          name: "light",
          class: "light-theme",
          default: true
        },
        {
          name: "dark",
          class: "dark-theme"
        }
      ]
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/
      }
    }
  }
};

export default preview;
