import "./_sign-flow-sending-txn-view.scss";

import {getAppCallInnerAssetData, Swap, SwapType} from "@tinymanorg/tinyman-js-sdk";

import {getAssetUnitDisplayName} from "../../../asset/util/assetUtils";
import Spinner from "../../../component/spinner/Spinner";
import Typography from "../../../component/typography/Typography";
import {SwapFormActionFlow} from "../../../swap/form/SwapForm.constants";
import {
  calculateEstimatedSwapImpact,
  getSwapTypeFromFormState
} from "../../../swap/form/SwapForm.utils";
import {useSwapFormState} from "../../../swap/form/context/SwapFormContext";
import {
  fetchAndSetAccountData,
  useSelectedAccountAddress,
  useWalletContextDispatch
} from "../../../wallet/util/context/WalletContext.utils";
import {algod} from "../../integrations/algosdk/AlgodManager";
import {signAndWaitTransactions} from "../../integrations/tinyman-js-sdk/tinymanHelpers";
import useEffectOnce from "../../util/hook/useEffectOnce";
import useInitiateSignCeremony from "../../util/hook/useInitiateSignCeremony";
import {getParentUrlFromSearchParams, sendMessageToParentApp} from "../../widgetUtils";
import {SignFlowState, SignFlowStep} from "../SignFlow.types";
import {SwapFormLiquidStakeExecution} from "../../../swap/form/SwapForm.types";

interface SignFlowSendingTxnViewProps {
  setSignFlowState: React.Dispatch<React.SetStateAction<SignFlowState>>;
  signedTxns: Uint8Array[];
}

function SignFlowSendingTxnView({
  setSignFlowState,
  signedTxns
}: SignFlowSendingTxnViewProps) {
  const state = useSwapFormState();
  const swapType = getSwapTypeFromFormState(state);
  const isFixedInput = swapType === SwapType.FixedInput;
  const swapImpact =
    state.quote &&
    calculateEstimatedSwapImpact({
      state,
      quote: state.quote
    });
  const {quote, txnsToSign} = state;
  const parentUrlOrigin = getParentUrlFromSearchParams();
  const walletContextDispatch = useWalletContextDispatch();
  const selectedAccountAddress = useSelectedAccountAddress();
  const {signerCallback} = useInitiateSignCeremony();

  useEffectOnce(() => {
    handleExecuteSwap();
  }, [setSignFlowState, signedTxns, quote, txnsToSign]);

  return (
    <div className={"is-centered sign-flow-sending-txn-view"}>
      <Spinner customClassName={"is-centered sign-flow-sending-txn-view__spinner"} />

      <Typography
        as={"h2"}
        tabIndex={0}
        variant={"title"}
        customClassName={"sign-flow-sending-txn-view__title"}>
        {"Sending the transaction"}
      </Typography>

      <Typography
        tabIndex={0}
        customClassName={"sign-flow-sending-txn-view__description"}
        textColor={"text-gray"}>
        {isFixedInput ? "You will receive at least " : "You will spend at most "}

        <Typography
          as={"span"}
          variant={"body"}
          fontWeight={"medium"}
          textColor={"text-gray"}>
          {isFixedInput ? swapImpact?.minimumReceived : swapImpact?.maximumSent}
        </Typography>

        <Typography
          as={"span"}
          variant={"body"}
          fontWeight={"medium"}
          textColor={"text-gray"}>
          {isFixedInput
            ? ` ${getAssetUnitDisplayName(state.assetOut.asset)}`
            : ` ${getAssetUnitDisplayName(state.assetIn.asset)}`}
        </Typography>

        {" or the transaction will revert."}
      </Typography>
    </div>
  );

  async function handleExecuteSwap() {
    if (!txnsToSign) {
      setSignFlowState({
        step: SignFlowStep.Error,
        error: "No transactions to sign."
      });

      return;
    }

    switch (state.flow) {
      case SwapFormActionFlow.Swap: {
        if (quote) {
          Swap.v2
            .execute({
              quote,
              client: algod.client,
              signedTxns,
              txGroup: txnsToSign
            })
            .then((data) => {
              sendMessageToParentApp(
                {
                  message: {type: "SWAP_SUCCESS", response: data}
                },
                parentUrlOrigin
              );

              setSignFlowState({step: SignFlowStep.Success, data});
            })
            .then(() => {
              fetchAndSetAccountData(walletContextDispatch, selectedAccountAddress);
            })
            .catch((error) => {
              setSignFlowState({step: SignFlowStep.Error, error});
            });
        } else if (!quote) {
          setSignFlowState({step: SignFlowStep.Error, error: "No quote available."});
        }
        break;
      }

      case SwapFormActionFlow.LiquidUnstake:
      case SwapFormActionFlow.LiquidStake: {
        try {
          const response = await signAndWaitTransactions(
            {initiatorSignerCallback: signerCallback},
            [txnsToSign]
          );

          fetchAndSetAccountData(walletContextDispatch, selectedAccountAddress);

          sendMessageToParentApp(
            {
              message: {type: "LIQUID_STAKE_SUCCESS", response}
            },
            parentUrlOrigin
          );

          const assetData = await getAppCallInnerAssetData(algod.client, txnsToSign);

          const data: SwapFormLiquidStakeExecution = {
            txnID: response[0].txnID,
            assetOutAmount: assetData ? Number(assetData[0].amount) : 0
          };

          setSignFlowState({step: SignFlowStep.Success, data});
        } catch (error) {
          setSignFlowState({step: SignFlowStep.Error, error});
        }

        break;
      }
      default:
        break;
    }
  }
}

export default SignFlowSendingTxnView;
