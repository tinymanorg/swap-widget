import {SwapFormState, SwapFormTextFieldNames} from "../SwapForm.types";
import {SwapFormActionFlow} from "../SwapForm.constants";

const initialSwapFormState: SwapFormState = {
  isReady: false,
  assetIn: {asset: null, [SwapFormTextFieldNames.AssetInAmount]: ""},
  assetOut: {
    asset: null,
    [SwapFormTextFieldNames.AssetOutAmount]: ""
  },
  quote: null,
  txnsToSign: null,
  flow: SwapFormActionFlow.Swap
};

const NO_SLIPPAGE_MESSAGE = "You need to enter a slippage value before swapping.";

const PRICE_IMPACT_WARNING_THRESHOLD = 0.05;

const SWAP_BUTTON_DISABLE_TIME_FOR_PRICE_IMPACT_WARNING = 5000;

const DISCREPANCY_IN_GENERATED_SWAP_QUOTE_ERROR = new Error(
  "There is a discrepancy between the assets displayed and the generated quote. Please refresh the page and try again."
);

const DEFAULT_SWAP_FEE_RATE = 0.003;

export {
  initialSwapFormState,
  NO_SLIPPAGE_MESSAGE,
  PRICE_IMPACT_WARNING_THRESHOLD,
  SWAP_BUTTON_DISABLE_TIME_FOR_PRICE_IMPACT_WARNING,
  DISCREPANCY_IN_GENERATED_SWAP_QUOTE_ERROR,
  DEFAULT_SWAP_FEE_RATE
};
