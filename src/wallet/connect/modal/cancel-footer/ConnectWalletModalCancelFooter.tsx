import "./_connect-wallet-modal-cancel-footer.scss";

import { Button } from "@hipo/react-ui-toolkit";

interface ConnectWalletModalCancelFooterProps {
  onCancel: React.ReactEventHandler<HTMLButtonElement>;
}

function ConnectWalletModalCancelFooter({
  onCancel,
}: ConnectWalletModalCancelFooterProps) {
  return (
    <div className={"connect-wallet-modal-cancel-footer"}>
      <p
        className={
          "color--text-gray connect-wallet-modal-request-wallet-view__footer__message"
        }
      >
        {"Wallet not receiving request?"}
      </p>

      <Button
        customClassName={
          "connect-wallet-modal-request-wallet-view__footer__cancel-button"
        }
        onClick={onCancel}
      >
        {"Cancel request"}
      </Button>
    </div>
  );
}

export default ConnectWalletModalCancelFooter;
