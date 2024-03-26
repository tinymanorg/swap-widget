/* eslint-disable no-alert */
import type {Meta, StoryObj} from "@storybook/react";

import Badge from "./Badge";
import {TYPOGRAPHY_VARIANTS} from "../typography/Typography.constants";

const meta: Meta<typeof Badge> = {
  title: "Design System/Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    children: "0.306%"
  },
  argTypes: {
    typography: {
      control: "select",
      options: TYPOGRAPHY_VARIANTS,
      defaultValue: "body"
    },
    type: {
      control: "select",
      options: [
        "default",
        "helper-peace",
        "helper-danger",
        "helper-blue",
        "helper-neutral"
      ],
      defaultValue: "default"
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HelperPeace: Story = {
  args: {
    type: "helper-peace"
  }
};

export const HelperDanger: Story = {
  args: {
    type: "helper-danger"
  }
};

export const HelperBlue: Story = {
  args: {
    type: "helper-blue"
  }
};

export const HelperNeutral: Story = {
  args: {
    type: "helper-neutral"
  }
};
