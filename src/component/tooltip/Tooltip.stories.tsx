import type {Meta, StoryObj} from "@storybook/react";

import Tooltip, {TooltipProps} from "./Tooltip";
import TooltipContent from "./content/TooltipContent";

const meta: Meta<typeof Tooltip> = {
  title: "Design System/Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof meta>;

const DEFAULT_TOOLTIP_STORY_ARGS: Partial<TooltipProps> = {
  children: "Hover me",
  content: <TooltipContent>{"Tooltip content"}</TooltipContent>
};

export const Default: Story = {
  args: DEFAULT_TOOLTIP_STORY_ARGS
};

export const Disabled: Story = {
  args: {
    ...DEFAULT_TOOLTIP_STORY_ARGS,
    isDisabled: true
  }
};

export const NoArrow: Story = {
  args: {
    ...DEFAULT_TOOLTIP_STORY_ARGS,
    hasArrow: false
  }
};

export const NoUnderline: Story = {
  args: {
    ...DEFAULT_TOOLTIP_STORY_ARGS,
    type: "no-underline"
  }
};

export const AlwaysOpen: Story = {
  args: {
    ...DEFAULT_TOOLTIP_STORY_ARGS,
    controlledTooltip: {
      open: true,
      onOpen: () => {
        console.log("onOpen");
      },
      onClose: () => {
        console.log("onClose");
      }
    }
  }
};
