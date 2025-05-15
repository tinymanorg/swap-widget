import {modelsv2} from "algosdk";

export type AccountInformationData = Omit<
  modelsv2.Account,
  "getEncodingSchema" | "toEncodingData"
>;

export type AppStateAccountData = AccountInformationData & {
  nfdomain: null | any;
};
