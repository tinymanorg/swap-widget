import React, {createContext} from "react";

import useFetchAssetPrices from "../util/useFetchAssetPrices";
import {CurrentAssetPrices} from "../../util/assetModels";

const AssetPriceContext = createContext<CurrentAssetPrices | null>(null);

AssetPriceContext.displayName = "AssetPriceContext";

interface AssetPriceContextProvider {
  children: React.ReactNode;
}

function AssetPriceContextProvider({children}: AssetPriceContextProvider) {
  const assetPricesRequestState = useFetchAssetPrices();

  return (
    <AssetPriceContext.Provider value={assetPricesRequestState}>
      {children}
    </AssetPriceContext.Provider>
  );
}

export default AssetPriceContext;
export {AssetPriceContextProvider};
