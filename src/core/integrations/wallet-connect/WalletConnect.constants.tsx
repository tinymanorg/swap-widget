import {SupportedNetwork} from "@tinymanorg/tinyman-js-sdk";
import {ProposalTypes} from "@walletconnect/types";
import {CSSProperties} from "react";

export const NODE_TOKEN = "";
export const NODE_URL = "https://testnet-api.algonode.cloud";
const theNum = 443;

export const NODE_PORT = process.env.NEXT_PUBLIC_NODE_PORT || theNum;
export const DEFAULT_PROJECT_ID = "02891dfdd550ef29118faa60cac06a25";
export const DEFAULT_RELAY_URL = "wss://relay.walletconnect.com";
export const DEFAULT_LOGGER = "debug";
export const DEFAULT_APP_METADATA = {
  name: "Tinyman",
  description:
    "Tinyman is a decentralized trading protocol which utilizes the fast and secure framework of the Algorand blockchain, creating an open and safe marketplace for traders, liquidity providers, and developers.",
  url: "https://tinyman.org/",
  icons: [
    "https://github.com/tinymanorg/brand/blob/main/Logo/Tinyman_Logo_Black.png?raw=true"
  ]
};
const ALGORAND_CHAINS: Record<SupportedNetwork, string> = {
  mainnet: "algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73k",
  testnet: "algorand:SGO1GKSzyE7IEPItTxCByw9x8FmnrCDe"
};
const DEFAULT_CHAINS = [ALGORAND_CHAINS.mainnet, ALGORAND_CHAINS.testnet];
const DEFAULT_REQUIRED_NAMESPACES: ProposalTypes.RequiredNamespaces = {
  algorand: {
    chains: DEFAULT_CHAINS,
    methods: ["algo_signTxn"],
    events: []
  }
};

const FIREBLOCKS_WALLET_ID =
  "5864e2ced7c293ed18ac35e0db085c09ed567d67346ccb6f58a0327a75137489";

const WALLET_CONNECT_MODAL_OVERLAY_STYLES: CSSProperties = {
  top: "0",
  left: "0",
  animation: "none",
  position: "absolute",
  width: "100%",
  maxWidth: "var(--widget-width)",
  maxHeight: "var(--widget-height)",
  overflow: "hidden",
  borderRadius: "var(--container-border-radius)"
};

const WALLET_CONNECT_MODAL_STYLES: CSSProperties = {
  margin: "4px",
  overflowY: "auto",
  maxWidth: "calc(var(--widget-width) - 8px)",
  maxHeight: "calc(var(--widget-height) - 8px)",
  borderRadius: "var(--container-border-radius)"
};

const WALLET_CONNECT_MODAL_CARD_STYLES: CSSProperties = {
  borderRadius: "var(--container-border-radius)"
};

export {
  ALGORAND_CHAINS,
  DEFAULT_CHAINS,
  FIREBLOCKS_WALLET_ID,
  DEFAULT_REQUIRED_NAMESPACES,
  WALLET_CONNECT_MODAL_CARD_STYLES,
  WALLET_CONNECT_MODAL_OVERLAY_STYLES,
  WALLET_CONNECT_MODAL_STYLES
};
