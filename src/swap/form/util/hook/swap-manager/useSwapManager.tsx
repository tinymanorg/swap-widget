import {useEffect} from "react";

import {useSelectedAccountAssets} from "../../../../../wallet/util/context/WalletContext.utils";
import {useSwapFormDispatch, useSwapFormState} from "../../../context/SwapFormContext";
import {SwapFormActionFlow} from "../../../SwapForm.constants";
import useGetStakeAlgoGlobalMetrics from "../../liquid-stake/hook/useGetStakeAlgoGlobalMetrics";
import tAlgoClient from "../../liquid-stake/manager/LiquidStakeClientManager";
import {
  determineSwapFormActionRatioBasedOnFlow,
  determineSwapFormFlow,
  getMinRequiredAlgoBalanceForSwapFormAction,
  manageSwapFormAssetAmounts
} from "./UseSwapManager.utils";

/**
 * This hook is responsible for providing necessary data and functions based on the SwapFormActionFlow.
 */
function useSwapManager() {
  const state = useSwapFormState();
  const dispatch = useSwapFormDispatch();

  const accountAssets = useSelectedAccountAssets();
  const swapFormFlow = determineSwapFormFlow(state.assetIn.asset, state.assetOut.asset);
  const {state: stakeAlgoGlobalMetricsState} = useGetStakeAlgoGlobalMetrics(
    tAlgoClient,
    swapFormFlow === SwapFormActionFlow.LiquidStake ||
      swapFormFlow === SwapFormActionFlow.LiquidUnstake
  );
  const ratio = determineSwapFormActionRatioBasedOnFlow(
    swapFormFlow,
    stakeAlgoGlobalMetricsState.data?.ratio
  );

  useEffect(() => {
    dispatch({type: "SET_SWAP_FORM_FLOW", flow: swapFormFlow});
  }, [swapFormFlow, dispatch]);

  return {
    swapFormFlow,
    ratio,
    manageSwapFormAssetAmounts:
      swapFormFlow === SwapFormActionFlow.Swap
        ? manageSwapFormAssetAmounts({flow: swapFormFlow, swapFormState: state})
        : manageSwapFormAssetAmounts({
            swapFormState: state,
            flow: swapFormFlow,
            ratio: ratio ?? 0
          }),
    getMinRequiredAlgo: getMinRequiredAlgoBalanceForSwapFormAction(
      swapFormFlow,
      accountAssets,
      state
    )
  };
}

export default useSwapManager;
