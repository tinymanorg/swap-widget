/* eslint-disable no-alert */
import type {Meta, StoryObj} from "@storybook/react";

import Button from "./Button";
import {TYPOGRAPHY_VARIANTS} from "../typography/Typography.constants";

const meta: Meta<typeof Button> = {
  title: "Design System/Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
    typography: "body",
    onClick: () => {
      window.alert("Button clicked!");
    }
  },
  argTypes: {
    typography: {
      control: "select",
      options: TYPOGRAPHY_VARIANTS,
      defaultValue: "body"
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Pending: Story = {
  args: {
    shouldDisplaySpinner: true
  }
};

export const Disabled: Story = {
  args: {
    isDisabled: true
  }
};
