// reference: https://github.com/jasonpaulos/algorand-walletconnect-example-dapp/blob/algorand/src/helpers/types.ts

import {Transaction} from "algosdk";

/**
 * Options for creating and using a multisignature account.
 */
export interface WalletConnectMultisigMetadata {
  /**
   * Multisig version.
   */
  version: number;

  /**
   * Multisig threshold value. Authorization requires a subset of
   * signatures, equal to or greater than the threshold value.
   */
  threshold: number;

  /**
   * List of Algorand addresses of possible signers for this
   * multisig. Order is important.
   */
  addrs: string[];
}

export interface WalletConnectTransaction {
  /**
   * Base64 encoding of the canonical msgpack encoding of a
   * Transaction.
   */
  txn: Transaction;

  /**
   * Optional authorized address used to sign the transaction when
   * the account is rekeyed. Also called the signor/sgnr.
   */
  authAddr?: string;

  /**
   * Optional multisig metadata used to sign the transaction
   */
  msig?: WalletConnectMultisigMetadata;

  /**
   * Optional list of addresses that must sign the transactions
   */
  signers?: string[];

  /**
   * Optional message explaining the reason of the transaction
   */
  message?: string;
}

export interface WalletTransaction {
  txn: string;
  authAddr?: string;
  msig?: WalletConnectMultisigMetadata;
  signers?: string[];
  message?: string;
}

export type TxnType = "pay" | "keyreg" | "acfg" | "axfer" | "afrz" | "appl" | "stpf";

export type DecodedTransaction = {
  amt: number;
  fee: number;
  fv: number;
  gen: string;
  gh: Uint8Array;
  grp: Uint8Array;
  lv: number;
  note: Uint8Array;
  rcv: Uint8Array;
  snd: Uint8Array;
  type: TxnType;
};

export type DecodedSignedTransaction = {
  sig: Uint8Array;
  txn: DecodedTransaction;
};

export interface WalletConnectConnectorEventPayload {
  event: "connect" | "session_update" | "disconnect";
  params: {
    peerId: string;
    accounts: string[];
    chainId: number;
    peerMeta: {
      description: string;
      icons: string[];
      name: string;
      url: string;
    };
  }[];
}
