import {NetworkToggleValue} from "../../core/constants";
import {FetcherMiddleware} from "../../core/network/fetcher/Fetcher";
import {fetchJSONMiddleware} from "../../core/network/fetcher/fetcherUtils";
import PeraApi from "../../core/network/pera-api/peraApi";
import tinymanAnalyticsApiManager from "../../core/network/tinyman-analytics-api/TinymanAnalyticsApi";
import {DEFAULT_VERIFIED_ASSETS} from "../util/assetConstants";
import {CurrentAssetPrices, PeraLabeledAsset, VerifiedAssets} from "../util/assetModels";

const assetApi = {
  getCurrentAssetPrices(options?: {responseMiddlewares?: FetcherMiddleware[]}) {
    return tinymanAnalyticsApiManager.fetcher.default.run<CurrentAssetPrices>(
      {method: "GET", responseMiddlewares: options?.responseMiddlewares},
      "/assets/prices/"
    );
  },

  listPeraLabeledAssets(selectedPreferredNetwork: NetworkToggleValue) {
    return PeraApi.run<VerifiedAssets>(
      {
        method: "GET",
        headers: {
          "algorand-network":
            selectedPreferredNetwork === "mainnet" ? "mainnet" : "testnet"
        },
        responseMiddlewares: [
          fetchJSONMiddleware,
          (data: ListRequestResponse<PeraLabeledAsset>) => {
            const results = data.results.reduce<VerifiedAssets>((labeledAssets, item) => {
              labeledAssets[item.asset_id] = item;

              return labeledAssets;
            }, DEFAULT_VERIFIED_ASSETS);

            return Promise.resolve(results);
          }
        ]
      },
      "/labeled-assets/"
    );
  }
};

export default assetApi;
