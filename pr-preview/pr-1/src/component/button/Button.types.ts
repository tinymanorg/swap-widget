import {ButtonProps as HipoButtonProps} from "@hipo/react-ui-toolkit";

import {TYPOGRAPHY_VARIANTS} from "../typography/Typography.constants";
import {TooltipProps} from "../tooltip/Tooltip";

export type ButtonProps = HipoButtonProps & {
  size?: "regular" | "small";
  typography?: null | ArrayToUnion<typeof TYPOGRAPHY_VARIANTS>;
  tooltipProps?: Omit<TooltipProps, "children" | "customClassName"> & {
    containerClassName?: string;
  };
};
