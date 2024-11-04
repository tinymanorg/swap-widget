import {PeraWalletConnect} from "@perawallet/connect";

import {getChainId} from "../algosdk/algodHelpers";

interface PeraConnectEventHandlers {
  onDisconnectSuccessful: () => Promise<void>;
}

class PeraConnect extends PeraWalletConnect {
  connectAndSetupEventHandlers(handlers: PeraConnectEventHandlers): Promise<string[]> {
    return new Promise((resolve, reject) => {
      super
        .connect()
        .then((data) => {
          this.setupEventHandlers(handlers);
          //  Remove duplicate accounts
          resolve([...new Set(data)]);
        })
        .catch((error) => {
          // https://github.com/perawallet/connect/blob/main/src/util/PeraWalletConnectError.ts
          // Ignoring the modal closed errors
          if (error.data.type === "CONNECT_MODAL_CLOSED") {
            return;
          }
          reject(error);
        });
    });
  }

  reconnectSessionAndSetupEventHandlers(
    handlers: PeraConnectEventHandlers
  ): Promise<string[]> {
    const promise = super.reconnectSession();

    promise
      .then(() => {
        this.setupEventHandlers(handlers);

        // If the connector somehow disconnects (could be network issue), we reset the account data
        if (!this.isConnected) {
          handlers.onDisconnectSuccessful();
        }
      })
      .catch((error) => {
        console.log(error.data);
      });

    return promise;
  }

  private setupEventHandlers({onDisconnectSuccessful}: PeraConnectEventHandlers) {
    this.connector?.on("disconnect", onDisconnectSuccessful);
  }
}

const peraWalletManager = new PeraConnect({
  shouldShowSignTxnToast: false,
  chainId: getChainId(),
  compactMode: true
});

export default peraWalletManager;
