import {ALGO_ASSET, TinymanAnalyticsApiAsset} from "@tinymanorg/tinyman-js-sdk";

import webStorage, {STORED_KEYS} from "../../util/storage/webStorage";
import {AssetListItemData, VerifiedAssets} from "./assetModels";
import {IS_USING_MAINNET} from "../../core/constants";

const cachedAssetsStoredValue = webStorage.getFromWebStorage(
  STORED_KEYS.TINYMAN_CACHED_ASSETS
);

const CACHED_ASSETS: Record<
  string,
  {asset: TinymanAnalyticsApiAsset; isDeleted: boolean}
> = (typeof cachedAssetsStoredValue === "object" ? cachedAssetsStoredValue : null) || {};

const LIQUIDITY_TOKEN_DECIMALS = 6;
const ASSET_LOGO_BASE_URL = "https://asa-list.tinyman.org";
const ALGO_ASSET_LIST_ITEM_DATA: AssetListItemData = {
  ...ALGO_ASSET,
  balance: 0
};

/** The minimum total supply amount for an asset to be able to be used as a pool asset */
const POOL_CONSTITUENT_ASSET_MIN_TOTAL_SUPPLY = 1_000_000;

const USDC_ASSET: AssetListItemData = {
  id: IS_USING_MAINNET ? "31566704" : "10458941",
  name: "USDC",
  unit_name: "USDC",
  decimals: 6,
  url: "",
  is_liquidity_token: false,
  total_amount: "18446744073709552000",
  balance: 0,
  clawback_address: ""
};

const DEFAULT_VERIFIED_ASSETS: VerifiedAssets = IS_USING_MAINNET
  ? {
      [`${ALGO_ASSET.id}`]: {asset_id: `${ALGO_ASSET.id}`, verification_tier: "trusted"}
    }
  : {
      [`${ALGO_ASSET.id}`]: {
        asset_id: `${ALGO_ASSET.id}`,
        verification_tier: "trusted"
      },
      // TINYUSDt
      "21582818": {asset_id: "21582818", verification_tier: "suspicious"},
      // TINYAU
      "21582981": {asset_id: "21582981", verification_tier: "unverified"}
    };

const ZERO_CLAWBACK_ADDRESS =
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY5HFKQ";

export {
  CACHED_ASSETS,
  ALGO_ASSET_LIST_ITEM_DATA,
  LIQUIDITY_TOKEN_DECIMALS,
  ASSET_LOGO_BASE_URL,
  USDC_ASSET,
  POOL_CONSTITUENT_ASSET_MIN_TOTAL_SUPPLY,
  ZERO_CLAWBACK_ADDRESS,
  DEFAULT_VERIFIED_ASSETS
};
