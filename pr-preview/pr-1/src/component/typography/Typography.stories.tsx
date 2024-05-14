import type {Meta, StoryObj} from "@storybook/react";

import Typography from "./Typography";
import {
  TYPOGRAPHY_COLORS,
  TYPOGRAPHY_FONT_WEIGHTS,
  TYPOGRAPHY_VARIANTS
} from "./Typography.constants";

const meta: Meta<typeof Typography> = {
  title: "Design System/Components/Typography",
  component: Typography,
  tags: ["autodocs"],
  argTypes: {
    textColor: {
      control: "select",
      options: TYPOGRAPHY_COLORS,
      defaultValue: "text-main"
    },
    fontWeight: {
      control: "select",
      options: TYPOGRAPHY_FONT_WEIGHTS,
      defaultValue: "regular"
    },
    variant: {
      control: "select",
      options: TYPOGRAPHY_VARIANTS,
      defaultValue: "body"
    },
    as: {
      control: "select",
      options: ["p", "span", "div", "h1", "h2", "h3", "h4", "h5", "h6", "a"],
      defaultValue: "div"
    },
    href: {
      control: "text",
      if: {
        arg: "as",
        eq: "a"
      }
    },
    target: {
      control: "select",
      options: ["_blank", "_self", "_parent", "_top"],
      if: {
        arg: "as",
        eq: "a"
      }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    children: "Title",
    variant: "title"
  }
};

export const Body: Story = {
  args: {
    children: "Body",
    variant: "body"
  }
};

export const Caption: Story = {
  args: {
    children: "Caption",
    variant: "caption"
  }
};

export const Button: Story = {
  args: {
    children: "Button",
    variant: "button"
  }
};

export const Tiny: Story = {
  args: {
    children: "Tiny",
    variant: "tiny"
  }
};
