import {ReactComponent as TickIcon} from "../../ui/icon/Tick.svg";

import "./_sign-flow-success-view.scss";

import {convertFromBaseUnits, getAssetOutFromSwapQuote} from "@tinymanorg/tinyman-js-sdk";

import {createPairNameFromConstituents} from "../../../asset/util/assetUtils";
import ContainerButton from "../../../component/button/container/ContainerButton";
import LinkButton from "../../../component/button/link/LinkButton";
import ClipboardButton from "../../../component/clipboard/button/ClipboardButton";
import Typography from "../../../component/typography/Typography";
import {useSwapFlowDispatch} from "../../../swap/flow/context/SwapFlowContext";
import {SwapFlowView} from "../../../swap/flow/context/SwapFlowContext.types";
import {
  useSwapFormDispatch,
  useSwapFormState
} from "../../../swap/form/context/SwapFormContext";
import {SwapFormActionFlow} from "../../../swap/form/SwapForm.constants";
import {
  SwapExecution,
  SwapFormLiquidStakeExecution,
  SwapFormTextFieldNames
} from "../../../swap/form/SwapForm.types";
import {generatePeraExplorerLink} from "../../integrations/pera-explorer/peraExplorerUtils";
import {getDisplayTextForTxnID} from "./SignFlowSuccessView.utils";

interface SignFlowSuccessViewProps {
  data: SwapExecution | SwapFormLiquidStakeExecution;
}

function SignFlowSuccessView({data}: SignFlowSuccessViewProps) {
  const swapFormState = useSwapFormState();
  const dispatchSwapFormAction = useSwapFormDispatch();
  const {assetIn, assetOut, quote} = swapFormState;
  const dispatchSwapFlowAction = useSwapFlowDispatch();

  const {assetOutAmount, txnID} = retrieveSuccessViewData();

  return (
    <div className={"is-centered sign-flow-success-view"}>
      <div className={"is-centered sign-flow-success-view__text-container"}>
        <div className={"is-centered sign-flow-success-view__tick-icon-container"}>
          <TickIcon />
        </div>

        <Typography
          as={"h2"}
          tabIndex={0}
          variant={"title"}
          customClassName={"sign-flow-success-view__text-container__title"}>
          {`${createPairNameFromConstituents([
            assetIn.asset!,
            assetOut.asset!
          ])} swap completed`}
        </Typography>

        <Typography
          tabIndex={0}
          customClassName={"sign-flow-success-view__description"}
          textColor={"text-gray"}>
          {"You received "}

          <Typography
            as={"span"}
            variant={"body"}
            fontWeight={"medium"}
            textColor={"text-gray"}>
            {`${convertFromBaseUnits(
              swapFormState.assetOut.asset!.decimals,
              assetOutAmount
            )} ${assetOut.asset?.unit_name}`}
          </Typography>

          {" in exchange for "}

          <Typography
            as={"span"}
            variant={"body"}
            fontWeight={"medium"}
            textColor={"text-gray"}>
            {`${convertFromBaseUnits(
              assetIn.asset!.decimals,
              Number(swapFormState.assetIn[SwapFormTextFieldNames.AssetInAmount])
            )} ${assetIn.asset?.unit_name}`}
          </Typography>
        </Typography>
      </div>

      <div className={"has-space-between sign-flow-success-view__button-container"}>
        <ClipboardButton
          aria-label={"Copy transaction ID"}
          textToCopy={txnID}
          customClassName={
            "sign-flow-success-view__button-container__copy-address-button"
          }>
          {getDisplayTextForTxnID(txnID)}
        </ClipboardButton>

        <LinkButton
          aria-label={"View transaction on AlgoExplorer"}
          href={generatePeraExplorerLink("txn-id", txnID)}
          customClassName={
            "font-weight--medium sign-flow-success-view__button-container__algo-explorer-button"
          }>
          {"PeraExplorer"}
        </LinkButton>
      </div>

      <ContainerButton
        aria-label={"Go back to swap"}
        onClick={goBackToSwap}
        customClassName={"sign-flow-success-view__back-to-swap-button"}>
        {"Go back to swap"}
      </ContainerButton>
    </div>
  );

  function goBackToSwap() {
    dispatchSwapFlowAction({type: "SET_VIEW", view: SwapFlowView.Form});

    dispatchSwapFormAction({type: "RESET_FORM", isReady: true});
  }

  function retrieveSuccessViewData(): {
    assetOutAmount: number | bigint;
    txnID: string;
  } {
    switch (swapFormState.flow) {
      case SwapFormActionFlow.Swap: {
        return {
          assetOutAmount: getAssetOutFromSwapQuote(quote!).amount,
          txnID: (data as SwapExecution).txnID
        };
      }
      case SwapFormActionFlow.LiquidStake:
      case SwapFormActionFlow.LiquidUnstake: {
        return {
          assetOutAmount: (data as SwapFormLiquidStakeExecution).assetOutAmount,
          txnID: (data as SwapFormLiquidStakeExecution).txnID
        };
      }
      default:
        return {assetOutAmount: 0, txnID: ""};
    }
  }
}

export default SignFlowSuccessView;
