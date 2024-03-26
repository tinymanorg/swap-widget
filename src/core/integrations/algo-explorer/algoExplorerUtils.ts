import {IS_USING_TESTNET} from "../../constants";

function generateAlgoExplorerLink(
  type: "group-id" | "txn-id" | "account-detail" | "asset-detail",
  id: string
): string {
  const origin = IS_USING_TESTNET
    ? "https://testnet.algoexplorer.io"
    : "https://algoexplorer.io";
  let link = "";

  switch (type) {
    case "txn-id":
      link = `${origin}/tx/${encodeURIComponent(id)}`;
      break;

    case "group-id":
      link = `${origin}/tx/group/${encodeURIComponent(id)}`;
      break;

    case "account-detail":
      link = `${origin}/address/${encodeURIComponent(id)}`;
      break;

    case "asset-detail":
      link = `${origin}/asset/${encodeURIComponent(id)}`;
      break;

    default:
      break;
  }

  return link;
}

export {generateAlgoExplorerLink};
