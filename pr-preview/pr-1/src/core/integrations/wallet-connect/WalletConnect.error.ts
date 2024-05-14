interface WalletConnectErrorData {
  type:
    | "SIGN_TRANSACTIONS"
    | "SESSION_DISCONNECT"
    | "SESSION_UPDATE"
    | "SESSION_CONNECT"
    | "SESSION_RECONNECT";
  detail?: any;
}

class WalletConnectError extends Error {
  data: WalletConnectErrorData;

  constructor(data: WalletConnectErrorData, message: string, ...args: any[]) {
    super(...args);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, WalletConnectError);
    }

    this.name = "WalletConnectError";
    this.data = data;
    this.message = message;
  }
}

export default WalletConnectError;
