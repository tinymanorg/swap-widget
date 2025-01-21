import {TinymanTAlgoClient} from "@tinymanorg/tinyman-js-sdk";
import {useCallback, useEffect} from "react";

import useAsyncProcess from "../../../../../core/network/async-process/useAsyncProcess";

function useGetStakeAlgoGlobalMetrics(
  tAlgoClient: TinymanTAlgoClient | null,
  shouldFetch = true
) {
  const {state, runAsyncProcess} = useAsyncProcess<{
    ratio: number;
    circulatingSupply: number;
  }>();

  const getStakeAlgoGlobalMetrics = useCallback(async () => {
    await runAsyncProcess(
      (async () => {
        let ratio = 0;
        let circulatingSupply = 0;

        if (tAlgoClient) {
          ratio = await tAlgoClient.getRatio();
          circulatingSupply = await tAlgoClient.getCirculatingSupply();
        }

        return {ratio, circulatingSupply};
      })()
    );
  }, [runAsyncProcess, tAlgoClient]);

  useEffect(() => {
    if (shouldFetch) {
      getStakeAlgoGlobalMetrics();
    }
  }, [runAsyncProcess, getStakeAlgoGlobalMetrics, shouldFetch]);

  return {state, getStakeAlgoGlobalMetrics};
}

export default useGetStakeAlgoGlobalMetrics;
