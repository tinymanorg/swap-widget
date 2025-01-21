import {AssetListItemData} from "../../../../../asset/util/assetModels";
import {hasAlreadyOptedIntoAsset} from "../../../../../asset/util/assetUtils";
import {AppStateAccountData} from "../../../../../wallet/account/accountTypes";
import {PREFERRED_NETWORK} from "../../../../../core/constants";
import {ALGO_STAKE_TXN_COUNT, ALGO_UNSTAKE_TXN_COUNT} from "./liquidStakeConstants";
import {algod} from "../../../../../core/integrations/algosdk/AlgodManager";
import {TALGO_ASSET_ID} from "../../../../../asset/util/assetConstants";

function calculateStakeAlgoTransactionFee(hasOptedIntoTAlgo: boolean) {
  return (
    (ALGO_STAKE_TXN_COUNT + Number(hasOptedIntoTAlgo)) * algod.suggestedTransactionFee
  );
}

function calculateUnstakeAlgoTransactionFee() {
  return ALGO_UNSTAKE_TXN_COUNT * algod.suggestedTransactionFee;
}

function getMinRequiredAlgoBalanceToStakeAlgo(
  account: null | AppStateAccountData,
  accountAssets: AssetListItemData[]
) {
  const hasOptedIntoTAlgo = hasAlreadyOptedIntoAsset(
    accountAssets,
    Number(TALGO_ASSET_ID[PREFERRED_NETWORK])
  );
  const minRequiredAlgo =
    (account?.minimum_required_balance ?? 0) +
    calculateStakeAlgoTransactionFee(hasOptedIntoTAlgo);

  return minRequiredAlgo;
}

function getMinRequiredAlgoBalanceToUnstakeAlgo(account: AppStateAccountData | null) {
  const minRequiredAlgo =
    (account?.minimum_required_balance ?? 0) + calculateUnstakeAlgoTransactionFee();

  return minRequiredAlgo;
}

export {getMinRequiredAlgoBalanceToStakeAlgo, getMinRequiredAlgoBalanceToUnstakeAlgo};
