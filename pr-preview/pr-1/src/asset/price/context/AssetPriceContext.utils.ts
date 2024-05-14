import {useContext} from "react";

import AssetPriceContext from "./AssetPriceContext";
import {ContextUsedOutsideProviderError} from "../../../core/util/error/ContextUsedOutsideProviderError";

function useAssetPrices() {
  const value = useContext(AssetPriceContext);

  if (!value) {
    throw new ContextUsedOutsideProviderError(AssetPriceContext);
  }

  return value;
}

export {useAssetPrices};
