import {formatJsonRpcRequest} from "@json-rpc-tools/utils";
import WalletConnect from "@walletconnect/client";
import QRCodeModal from "algorand-walletconnect-qrcode-modal";
import {SignerTransaction} from "@tinymanorg/tinyman-js-sdk";

import WalletConnectError from "./WalletConnect.error";
import {encodeUnsignedTransactionInBase64} from "../../util/transaction/transactionUtils";
import {base64ToUint8Array} from "../../util/blob/blobUtils";
import {getWalletConnectBridge} from "./WalletConnect.utils";
import {
  WalletConnectConnectorEventPayload,
  WalletConnectTransaction
} from "./WalletConnect.models";
import {getChainId} from "../algosdk/algodHelpers";

class WalletConnectManager {
  bridge: string;
  connector: WalletConnect | null;

  constructor() {
    this.bridge = getWalletConnectBridge();
    this.connector = null;
  }

  updateBridge() {
    this.bridge = getWalletConnectBridge();
  }

  connect(eventListeners: {
    onSessionUpdate: (promise: Promise<string[]>) => void;
    onDisconnect: (promise: Promise<null>) => void;
  }) {
    return new Promise<string[]>(async (resolve, reject) => {
      try {
        // check if already connected and kill session first before creating a new one.
        // This is to kill the last session and make sure user start from scratch whenever `.connect()` method is called.
        if (this.connector?.connected) {
          await this.connector.killSession();
        }

        // Create Connector instance
        this.connector = new WalletConnect({
          bridge: this.bridge,
          qrcodeModal: QRCodeModal
        });

        await this.connector.createSession({
          chainId: getChainId()
        });

        // set up event listeners
        this.connector.on(
          "connect",
          (error, payload: WalletConnectConnectorEventPayload) => {
            if (error) {
              reject(error);
            }

            resolve(payload.params[0]?.accounts || []);
          }
        );
        this.setUpEventListeners(eventListeners);
      } catch (error: any) {
        reject(
          new WalletConnectError(
            {
              type: "SESSION_CONNECT",
              detail: error
            },
            error.message || "There was an error when connecting via WalletConnect"
          )
        );
      }
    });
  }

  reconnectSession(eventListeners: {
    onSessionUpdate: (promise: Promise<string[]>) => void;
    onDisconnect: (promise: Promise<null>) => void;
  }) {
    return new Promise<null>((resolve, reject) => {
      try {
        if (!this.connector) {
          this.connector = new WalletConnect({
            bridge: this.bridge,
            qrcodeModal: QRCodeModal
          });
        }

        this.setUpEventListeners(eventListeners);
        resolve(null);
      } catch (error: any) {
        this.disconnect();
        reject(
          new WalletConnectError(
            {
              type: "SESSION_RECONNECT",
              detail: error
            },
            error.message || "There was an error while reconnecting via Wallet Connect"
          )
        );
      }
    });
  }

  disconnect() {
    const killPromise = this.connector?.killSession();

    killPromise?.then(() => {
      this.connector = null;
    });

    return killPromise;
  }

  setUpEventListeners({
    onSessionUpdate,
    onDisconnect
  }: {
    onSessionUpdate: (promise: Promise<string[]>) => void;
    onDisconnect: (promise: Promise<null>) => void;
  }) {
    if (!this.connector) {
      return;
    }

    this.connector.on(
      "session_update",
      (error, payload: WalletConnectConnectorEventPayload) => {
        return onSessionUpdate(
          new Promise((resolve, reject) => {
            if (error) {
              reject(
                new WalletConnectError(
                  {
                    type: "SESSION_UPDATE",
                    detail: error
                  },
                  error.message ||
                    "There was an error when updating the Wallet Connect session"
                )
              );
            }

            resolve(payload.params[0]?.accounts || []);
          })
        );
      }
    );

    this.connector.on("disconnect", (error, _payload) => {
      return onDisconnect(
        new Promise((resolve, reject) => {
          if (error) {
            reject(
              new WalletConnectError(
                {
                  type: "SESSION_DISCONNECT",
                  detail: error
                },
                error.message || "Failed to disconnect from the Wallet Connect session"
              )
            );
          }
          resolve(null);
          this.connector = null;
        })
      );
    });
  }

  signTransaction(
    txGroups: SignerTransaction[][],
    signerAddress: null | string
  ): Promise<Uint8Array[]> {
    if (!this.connector) {
      throw new Error("WalletConnect was not initialized correctly.");
    }

    const signTxnRequestParams = txGroups.flatMap((txGroup) =>
      txGroup.map<WalletConnectTransaction>((txGroupDetail) => {
        let signers: WalletConnectTransaction["signers"];

        if (signerAddress && !(txGroupDetail.signers || []).includes(signerAddress)) {
          signers = [];
        }

        const txnRequestParams: WalletConnectTransaction = {
          // @ts-ignore Convert Transaction to string for backward compatibility
          txn: encodeUnsignedTransactionInBase64(txGroupDetail.txn)
        };

        if (Array.isArray(signers)) {
          txnRequestParams.signers = signers;
        }

        return txnRequestParams;
      })
    );

    const formattedSignTxnRequest = formatJsonRpcRequest("algo_signTxn", [
      signTxnRequestParams
    ]);

    return this.connector
      .sendCustomRequest(formattedSignTxnRequest)
      .then((response: (string | null | Uint8Array)[]): Uint8Array[] => {
        // We send the full txn group to the mobile wallet.
        // Therefore, we first filter out txns that were not signed by the wallet.
        // These are received as `null`.
        const nonNullResponse = response.filter(Boolean) as (string | number[])[];

        // android returns a response Uint8Array[]
        // ios returns base64String[]
        return typeof nonNullResponse[0] === "string"
          ? (nonNullResponse as string[]).map(base64ToUint8Array)
          : (nonNullResponse as number[][]).map((item) => Uint8Array.from(item));
      })
      .catch((error) => {
        return Promise.reject(
          new WalletConnectError(
            {
              type: "SIGN_TRANSACTIONS",
              detail: error
            },
            error.message || "Failed to sign transaction"
          )
        );
      });
  }
}

const walletConnectManager = new WalletConnectManager();

export default walletConnectManager;
