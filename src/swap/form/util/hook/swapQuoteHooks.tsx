import {Swap} from "@tinymanorg/tinyman-js-sdk";
import {useCallback, useEffect} from "react";
import {AssetWithIdAndDecimals} from "@tinymanorg/tinyman-js-sdk/dist/util/asset/assetModels";

import {PREFERRED_NETWORK, SWAP_SLIPPAGE} from "../../../../core/constants";
import useAsyncProcess from "../../../../core/network/async-process/useAsyncProcess";
import {useSwapFlowState} from "../../../flow/context/SwapFlowContext";
import {SwapFlowView} from "../../../flow/context/SwapFlowContext.types";
import {useSwapFormDispatch} from "../../context/SwapFormContext";
import {SwapFormState} from "../../SwapForm.types";
import {
  generateSwapQuoteAssetData,
  generateSwapQuoteErrorMessage,
  getSwapTypeFromFormState
} from "../../SwapForm.utils";
import {SwapPoolData, useSwapPool} from "./swapPoolHooks";

interface useSwapQuoteProps {
  assetIn: SwapFormState["assetIn"];
  assetOut: SwapFormState["assetOut"];
}

function useFetchSwapQuote({assetIn, assetOut}: useSwapQuoteProps) {
  const fetchSwapQuote = useCallback(
    async (pool: SwapPoolData | null) => {
      try {
        if (assetOut.asset && assetIn.asset) {
          const swapType = getSwapTypeFromFormState({assetOut});

          const assetIN_asset: AssetWithIdAndDecimals = {
            id: Number(assetIn.asset.id),
            decimals: assetIn.asset.decimals
          };
          const assetOUT_asset: AssetWithIdAndDecimals = {
            id: Number(assetOut.asset.id),
            decimals: assetOut.asset.decimals
          };

          const {amount: quoteAmount} = generateSwapQuoteAssetData({
            assetIn,
            assetOut
          });

          if (quoteAmount === null) {
            return null;
          }

          const swapQuote = await Swap.v2.getQuote({
            type: swapType,
            amount: quoteAmount,
            pool: pool ? pool.info : null,
            assetIn: assetIN_asset,
            assetOut: assetOUT_asset,
            network: PREFERRED_NETWORK,
            slippage: SWAP_SLIPPAGE,
            isSwapRouterEnabled: true
          });

          return swapQuote;
        }
      } catch (error: any) {
        throw new Error(
          generateSwapQuoteErrorMessage({
            error,
            assetIn: assetIn.asset
          })
        );
      }

      return null;
    },
    [assetIn, assetOut]
  );

  return fetchSwapQuote;
}

function useFetchAndSaveQuote(
  assetIn: SwapFormState["assetIn"],
  assetOut: SwapFormState["assetOut"],
  isSwapActionFlow: boolean
) {
  const {view} = useSwapFlowState();
  const dispatch = useSwapFormDispatch();
  const fetchQuote = useFetchSwapQuote({
    assetIn,
    assetOut
  });
  const {state, runAsyncProcess} = useAsyncProcess();
  const fetchSwapPoolAsyncState = useSwapPool();

  const fetchAndSave = useCallback(async () => {
    if (!isSwapActionFlow || !fetchSwapPoolAsyncState.isRequestFetched) {
      return;
    }

    try {
      const quoteData = await fetchQuote(fetchSwapPoolAsyncState.data ?? null);

      dispatch({
        type: "SET_QUOTE",
        quote: quoteData
      });
    } catch (error: any) {
      dispatch({
        type: "SET_QUOTE",
        quote: null
      });

      throw error;
    }
  }, [
    isSwapActionFlow,
    fetchSwapPoolAsyncState.isRequestFetched,
    fetchSwapPoolAsyncState.data,
    fetchQuote,
    dispatch
  ]);

  useEffect(() => {
    if (view === SwapFlowView.Form) {
      runAsyncProcess(fetchAndSave());
    }
  }, [fetchAndSave, runAsyncProcess, view]);

  return {
    ...state,
    isRequestPending: state.isRequestPending || fetchSwapPoolAsyncState.isRequestPending
  };
}

export {useFetchAndSaveQuote, useFetchSwapQuote};
