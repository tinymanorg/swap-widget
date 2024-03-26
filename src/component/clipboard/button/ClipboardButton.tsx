import {ReactComponent as CopyIcon} from "../../../core/ui/icon/Copy.svg";
import {ReactComponent as CopyMiniIcon} from "../../../core/ui/icon/CopyMini.svg";
import {ReactComponent as TickIcon} from "../../../core/ui/icon/Tick.svg";

import "./_clipboard-button.scss";

import classNames from "classnames";
import {CSSProperties} from "react";

import useClipboard from "../useClipboard";
import Button from "../../button/Button";
import {ButtonProps} from "../../button/Button.types";

export type ClipboardButtonProps = ButtonProps & {
  textToCopy: string;
  textCopiedMessage?: string;
  useMiniIcon?: boolean;
  iconPosition?: "left" | "right";
};

function ClipboardButton({
  textToCopy,
  textCopiedMessage = "Copied",
  children,
  "aria-label": ariaLabel,
  color = "text-gray",
  customClassName,
  useMiniIcon,
  iconPosition,
  ...otherProps
}: ClipboardButtonProps) {
  const clipboard = useClipboard();

  return (
    <Button
      customClassName={classNames(
        "is-vertically-centered",
        "has-space-between",
        "clipboard-button",
        customClassName,
        {
          "clipboard-button--icon-right": iconPosition === "right"
        }
      )}
      aria-label={ariaLabel || "Copy to clipboard"}
      onClick={copy}
      style={
        {
          "--clipboard-color": `var(--${color})`
        } as CSSProperties
      }
      {...otherProps}>
      <div className={"is-vertically-centered clipboard-button__content"}>
        <div className={"clipboard-button__icon"}>
          {useMiniIcon ? <CopyMiniIcon /> : <CopyIcon />}
        </div>

        <span>{children || textToCopy}</span>
      </div>

      {clipboard.hasCopied && (
        <div className={"is-vertically-centered clipboard-button__copied-message"}>
          <TickIcon />
          {textCopiedMessage}
        </div>
      )}
    </Button>
  );

  function copy() {
    clipboard.copyToClipboard(textToCopy);
  }
}

export default ClipboardButton;
