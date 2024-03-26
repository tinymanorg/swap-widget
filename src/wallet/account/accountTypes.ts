import { AccountInformationData } from "@tinymanorg/tinyman-js-sdk";

export type AppStateAccountData = AccountInformationData & {
  // todo: type
  nfdomain: null | any;
};
