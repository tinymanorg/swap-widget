import {AssetListItemData} from "../../../asset/util/assetModels";
import {AppStateAccountData} from "../../account/accountTypes";
import {WalletType} from "../walletTypes";

export type WalletContextReducerAction =
  | {
      type: "SET_ACCOUNT";
      account: {
        detail: AppStateAccountData | null;
        assets: AssetListItemData[];
      };
      setInWalletAccountsAsWell?: boolean;
    }
  | {
      type: "SET_WALLET_TYPE";
      walletType: WalletType.ParentSigner | null;
    }
  | {
      type: "SET_WALLET_AND_ACCOUNTS";
      accounts: {detail: AppStateAccountData; assets: AssetListItemData[]}[];
      walletType: WalletType;
      selectedAccount?: {
        detail: AppStateAccountData;
        assets: AssetListItemData[];
      };
    }
  | {
      type: "ADD_ASSET_TO_ACCOUNT";
      asset: AssetListItemData;
    }
  | {type: "DISCONNECT"};
