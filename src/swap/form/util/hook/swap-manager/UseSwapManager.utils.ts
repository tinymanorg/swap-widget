import {ALGO_ASSET} from "@tinymanorg/tinyman-js-sdk";

import {AssetListItemData, PlainAsset} from "../../../../../asset/util/assetModels";
import {PREFERRED_NETWORK} from "../../../../../core/constants";
import {convertToStringRepresentation} from "../../../../../core/util/number/numberUtils";
import {SwapFormActionFlow} from "../../../SwapForm.constants";
import {SwapFormState, SwapFormTextFieldNames} from "../../../SwapForm.types";
import {determineSwapAmounts, getMinRequiredAlgoForSwap} from "../../../SwapForm.utils";
import {AppStateAccountData} from "../../../../../wallet/account/accountTypes";
import {
  getMinRequiredAlgoBalanceToStakeAlgo,
  getMinRequiredAlgoBalanceToUnstakeAlgo
} from "../../liquid-stake/utils/liquidStakeUtils";
import {TALGO_ASSET_ID} from "../../../../../asset/util/assetConstants";

function isLiquidStakeAsset(asset: Pick<PlainAsset, "id"> | null) {
  return (
    asset?.id === ALGO_ASSET.id || asset?.id === String(TALGO_ASSET_ID[PREFERRED_NETWORK])
  );
}

function determineSwapFormFlow(
  assetIn: Pick<PlainAsset, "id"> | null,
  assetOut: Pick<PlainAsset, "id"> | null
): SwapFormActionFlow {
  if (!isLiquidStakeAsset(assetIn) || !isLiquidStakeAsset(assetOut)) {
    return SwapFormActionFlow.Swap;
  } else if (
    assetIn?.id === ALGO_ASSET.id &&
    assetOut?.id === String(TALGO_ASSET_ID[PREFERRED_NETWORK])
  ) {
    return SwapFormActionFlow.LiquidStake;
  } else if (
    assetIn?.id === String(TALGO_ASSET_ID[PREFERRED_NETWORK]) &&
    assetOut?.id === ALGO_ASSET.id
  ) {
    return SwapFormActionFlow.LiquidUnstake;
  }

  return SwapFormActionFlow.Swap;
}

function determineSwapFormActionRatioBasedOnFlow(
  swapFormFlow: SwapFormActionFlow,
  globalRatio?: number
) {
  switch (swapFormFlow) {
    case SwapFormActionFlow.LiquidStake:
      return globalRatio ?? 0;
    case SwapFormActionFlow.LiquidUnstake:
      return globalRatio ? 1 / globalRatio : 0;
    case SwapFormActionFlow.Swap:
    default:
      return null;
  }
}

function manageSwapFormAssetAmounts({
  ...args
}: {swapFormState: SwapFormState} & (
  | {
      flow: SwapFormActionFlow.LiquidStake | SwapFormActionFlow.LiquidUnstake;
      ratio: number;
    }
  | {flow: SwapFormActionFlow.Swap}
)) {
  switch (args.flow) {
    case SwapFormActionFlow.LiquidUnstake:
    case SwapFormActionFlow.LiquidStake: {
      return () => determineSwapAmountsForLiquidStake(args.swapFormState, args.ratio);
    }

    case SwapFormActionFlow.Swap:
    default: {
      return () => determineSwapAmounts(args.swapFormState);
    }
  }
}

function determineSwapAmountsForLiquidStake(
  swapFormState: Pick<SwapFormState, "assetIn" | "assetOut">,
  ratio: number
) {
  const {assetIn, assetOut} = swapFormState;
  const swapAmounts = {
    assetInAmount: assetIn[SwapFormTextFieldNames.AssetInAmount],
    assetOutAmount: assetOut[SwapFormTextFieldNames.AssetOutAmount]
  };

  if (assetIn[SwapFormTextFieldNames.AssetInAmount] && assetIn.asset) {
    swapAmounts.assetOutAmount = convertToStringRepresentation(
      determineLiquidStakingAssetAmount(
        "receive",
        ratio,
        Number(assetIn[SwapFormTextFieldNames.AssetInAmount])
      ),
      assetIn.asset.decimals
    );
  } else if (assetOut[SwapFormTextFieldNames.AssetOutAmount] && assetOut.asset) {
    swapAmounts.assetInAmount = convertToStringRepresentation(
      determineLiquidStakingAssetAmount(
        "stake",
        ratio,
        Number(assetOut[SwapFormTextFieldNames.AssetOutAmount])
      ),
      assetOut.asset.decimals
    );
  }

  return swapAmounts;
}

/**
 * @param type The type of the requested asset amount
 * @param ratio
 * @param amount Entered asset amount
 */
function determineLiquidStakingAssetAmount(
  type: "stake" | "receive",
  ratio: number,
  amount: number
) {
  return type === "receive" ? amount / ratio : amount * ratio;
}

function getMinRequiredAlgoBalanceForSwapFormAction(
  flow: SwapFormActionFlow,
  accountAssets: AssetListItemData[],
  swapFormState: SwapFormState
) {
  switch (flow) {
    case SwapFormActionFlow.Swap:
    default: {
      return (account: AppStateAccountData | null) =>
        getMinRequiredAlgoForSwap({account, accountAssets, swapFormState});
    }
    case SwapFormActionFlow.LiquidStake: {
      return (account: AppStateAccountData | null) =>
        getMinRequiredAlgoBalanceToStakeAlgo(account, accountAssets);
    }

    case SwapFormActionFlow.LiquidUnstake: {
      return getMinRequiredAlgoBalanceToUnstakeAlgo;
    }
  }
}

export {
  determineSwapFormFlow,
  determineSwapFormActionRatioBasedOnFlow,
  manageSwapFormAssetAmounts,
  getMinRequiredAlgoBalanceForSwapFormAction
};
