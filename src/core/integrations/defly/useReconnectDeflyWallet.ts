import {useCallback} from "react";

import {disconnectAccount} from "../../../wallet/account/useDisconnectAccount";
import {WalletContextReducerAction} from "../../../wallet/util/context/WalletContext.types";
import {
  getSelectedAccountAddressFromWebStorage,
  getWalletTypeFromWebStorage,
  handleDisconnectSuccessful,
  isDeflyWallet
} from "../../../wallet/util/walletUtils";
import deflyWalletManager from "./DeflyWalletManager";

/**
 * @returns a function that tries to reconnect the Defly Wallet session if necessary
 */
function useReconnectDeflyWallet(dispatch: React.Dispatch<WalletContextReducerAction>) {
  return useCallback(async () => {
    const storedAddress = getSelectedAccountAddressFromWebStorage();
    const storedWalletType = getWalletTypeFromWebStorage();

    if (isDeflyWallet(storedWalletType) && storedAddress) {
      try {
        await deflyWalletManager.reconnectSessionAndSetupEventHandlers({
          onDisconnectSuccessful: () => handleDisconnectSuccessful(dispatch)
        });
      } catch (error) {
        disconnectAccount({dispatch});
      }
    }
  }, [dispatch]);
}

export default useReconnectDeflyWallet;
