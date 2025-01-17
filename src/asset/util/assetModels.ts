interface PlainAsset {
  id: string;
  name: string;
  unit_name: string;
}

type SimpleAsset = PlainAsset & {
  is_liquidity_token: boolean;
  decimals: number;
  url: string;
  total_amount: string;
  clawback_address: string;
  /**
   * Do not rely on this flag. Instead use the result of /verified-assets request which is saved on the AppContext.
   */
  is_verified?: boolean;
};

type Asset = SimpleAsset & {
  liquidity_in_usd?: null | string;
  last_day_volume_in_usd?: null | string;
  last_day_price_change?: null | string;
  last_week_volume_in_usd?: string;
};

interface AccountAsset {
  amount: number;
  "asset-id": number;
  creator: string;
  "is-frozen": boolean;
}

type AssetListItemData = Asset & {
  balance: null | number;
};

interface AssetPrice {
  price_in_usd: number;
}

interface CurrentAssetPrices {
  [AssetId: string]: undefined | AssetPrice;
}

interface AssetIconsJSON {
  [assetId: string]: undefined | string;
}

interface PeraLabeledAsset {
  asset_id: string;
  verification_tier: "trusted" | "verified" | "unverified" | "suspicious";
}

type VerifiedAssets = Record<string, PeraLabeledAsset | undefined>;

type ListAssetRequestParams = ListRequestParams & {
  is_pool_member?: boolean;
  with_statistics?: boolean;
  verified_only?: boolean;
  is_stable?: boolean;
  is_wrapped?: boolean;
  include_v2_pools?: boolean;
  is_folks_lending_asset?: boolean;
  ids?: number[];
};

export type {
  PlainAsset,
  SimpleAsset,
  Asset,
  AccountAsset,
  AssetListItemData,
  CurrentAssetPrices,
  AssetIconsJSON,
  PeraLabeledAsset,
  VerifiedAssets,
  ListAssetRequestParams
};
