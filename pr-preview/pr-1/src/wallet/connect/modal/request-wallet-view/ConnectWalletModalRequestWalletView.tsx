import "./_connect-wallet-modal-request-wallet-view.scss";

import {Fragment} from "react";
import {Button} from "@hipo/react-ui-toolkit";
import classNames from "classnames";

import ModalBody from "../../../../component/modal/body/ModalBody";
import ConnectWalletModalCancelFooter from "../cancel-footer/ConnectWalletModalCancelFooter";
import Typography from "../../../../component/typography/Typography";

interface ConnectWalletModalRequestWalletViewProps {
  onCancel: React.ReactEventHandler<HTMLButtonElement>;
  onTryAgain: React.ReactEventHandler<HTMLButtonElement>;
  hasFailed: boolean;
}

function ConnectWalletModalRequestWalletView({
  onCancel,
  onTryAgain,
  hasFailed
}: ConnectWalletModalRequestWalletViewProps) {
  return (
    <div className={"connect-wallet-modal-request-wallet-view"}>
      <ModalBody
        customClassName={classNames(
          "is-centered",
          "is-flex-column",
          "connect-wallet-modal-request-wallet-view__body"
        )}>
        {hasFailed ? (
          <Fragment>
            <Typography textColor={"text-gray"}>{"Connection failed"}</Typography>

            <p>{"Couldn’t connect to the wallet. Please try again."}</p>

            <Button
              customClassName={
                "connect-wallet-modal-request-wallet-view__try-again-button"
              }
              onClick={onTryAgain}>
              {"TRY AGAIN"}
            </Button>
          </Fragment>
        ) : (
          <Fragment>
            <div
              className={
                "is-flex-column connect-wallet-modal-request-wallet-view__message"
              }>
              <Typography as={"p"}>{`Asking for access to the wallet`}</Typography>

              <Typography as={"p"}>{`Please unlock your wallet to connect.`}</Typography>
            </div>
          </Fragment>
        )}
      </ModalBody>

      <ConnectWalletModalCancelFooter onCancel={onCancel} />
    </div>
  );
}

export default ConnectWalletModalRequestWalletView;
