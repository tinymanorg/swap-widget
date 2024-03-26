import {Meta, StoryObj} from "@storybook/react";

import ClipboardButton from "./ClipboardButton";

const meta: Meta<typeof ClipboardButton> = {
  title: "Design System/Components/ClipboardButton",
  component: ClipboardButton,
  tags: ["autodocs"],
  argTypes: {}
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Copy to clipboard"
  }
};

export const WithMiniIcon: Story = {
  args: {
    children: "Text to copy",
    useMiniIcon: true
  }
};
