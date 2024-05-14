import {createContext, useContext} from "react";

import {initialSwapFormState} from "./SwapFormContext.constants";
import {ContextUsedOutsideProviderError} from "../../../core/util/error/ContextUsedOutsideProviderError";
import {SwapFormDispatchContextValue, SwapFormStateContextValue} from "../SwapForm.types";

const SwapFormDispatchContext = createContext<SwapFormDispatchContextValue>(null);
const SwapFormStateContext = createContext<SwapFormStateContextValue | null>(
  initialSwapFormState
);

SwapFormStateContext.displayName = "SwapFormStateContext";
SwapFormDispatchContext.displayName = "SwapFormDispatchContext";

function useSwapFormState() {
  const state = useContext(SwapFormStateContext);

  if (!state) {
    throw new ContextUsedOutsideProviderError(SwapFormStateContext);
  }

  return state;
}

function useSwapFormDispatch() {
  const dispatch = useContext(SwapFormDispatchContext);

  if (!dispatch) {
    throw new ContextUsedOutsideProviderError(SwapFormDispatchContext);
  }

  return dispatch;
}

export {
  SwapFormStateContext,
  SwapFormDispatchContext,
  useSwapFormState,
  useSwapFormDispatch
};
