import {useCallback} from "react";

import {WalletContextReducerAction} from "../../../wallet/util/context/WalletContext.types";
import {WalletType} from "../../../wallet/util/walletTypes";
import {
  fetchAccounts,
  getSelectedAccountAddressFromWebStorage,
  mapAccountsToAppStateAccounts,
  resetWalletItemsOnWebStorage
} from "../../../wallet/util/walletUtils";

function useWalletConnectUpdateHandler(
  dispatch: React.Dispatch<WalletContextReducerAction>
) {
  return useCallback(
    async (promise: Promise<string[]>) => {
      try {
        const storedAddress = getSelectedAccountAddressFromWebStorage();
        const data = await promise;

        if (data?.length && storedAddress) {
          const accounts = await fetchAccounts(data);
          const finalAccountsData = await mapAccountsToAppStateAccounts(accounts);
          const selectedAccountData = finalAccountsData.find(
            (accountData) => accountData.detail.address === storedAddress
          );

          if (selectedAccountData) {
            dispatch({
              type: "SET_WALLET_AND_ACCOUNTS",
              accounts: finalAccountsData,
              walletType: WalletType.WalletConnect,
              selectedAccount: selectedAccountData
            });
          } else {
            await resetWalletItemsOnWebStorage();
            dispatch({
              type: "DISCONNECT"
            });
          }
        }
      } catch (error) {
        console.error(error);
      }
    },
    [dispatch]
  );
}

export default useWalletConnectUpdateHandler;
