// After more than NodeProvider option is added to this,
// we should re-enable the automatic switch mechanism, by using useCheckNodeProviderStatuses in AppContext,
// and the node provider settings tab on the settings modal, see settingsTabUtils.
export type AlgorandNodeProviderType = "algodev";

type AlgodCredentialShape = Record<
  AlgorandNodeProviderType,
  Readonly<{
    clientToken: string;
    clientServer: string;
    indexerToken: string;
    indexerServer: string;
    port: number;
  }>
>;

interface AlgorandNodeProvider {
  type: AlgorandNodeProviderType;
  isHealthy: boolean;
  title: string;
}

interface AlgodCredentials {
  mainnet: AlgodCredentialShape;
  testnet: AlgodCredentialShape;
}

const DEFAULT_ALGORAND_NODE_PROVIDER_TYPE: AlgorandNodeProviderType = "algodev";

const ALGOD_CREDENTIALS: AlgodCredentials = {
  mainnet: {
    algodev: {
      clientToken: "",
      clientServer: "https://mainnet-api.algonode.cloud/",
      indexerToken: "",
      indexerServer: "https://mainnet-idx.algonode.cloud/",
      port: 443
    }
  },
  testnet: {
    algodev: {
      clientToken: "",
      clientServer: "https://testnet-api.algonode.cloud/",
      indexerToken: "",
      indexerServer: "https://testnet-idx.algonode.cloud/",
      port: 443
    }
  }
};

const ALGORAND_NODE_PROVIDERS: AlgorandNodeProvider[] = [
  {type: "algodev", isHealthy: true, title: "Algodev"}
];

export {ALGOD_CREDENTIALS, DEFAULT_ALGORAND_NODE_PROVIDER_TYPE, ALGORAND_NODE_PROVIDERS};
