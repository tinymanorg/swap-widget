import {ClipboardButtonProps} from "../../../component/clipboard/button/ClipboardButton";

export interface AccountAddressProps {
  address: string;
  customClassName?: string;
  withClipboard?: boolean;
  clipboardColor?: ClipboardButtonProps["color"];
  clipboardPosition?: ClipboardButtonProps["iconPosition"];
  clipboardCopiedText?: ClipboardButtonProps["textCopiedMessage"];
  // todo: type
  nfdomain?: any | null;
  description?: string;
}
