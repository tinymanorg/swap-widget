import {useContext} from "react";

import AssetIconContext from "./AssetIconContext";
import {ContextUsedOutsideProviderError} from "../../../core/util/error/ContextUsedOutsideProviderError";

function useAssetIconContext() {
  const value = useContext(AssetIconContext);

  if (!value) {
    throw new ContextUsedOutsideProviderError(AssetIconContext);
  }

  return value;
}

function useAssetIcons() {
  return useAssetIconContext().data || {};
}

export {useAssetIconContext, useAssetIcons};
