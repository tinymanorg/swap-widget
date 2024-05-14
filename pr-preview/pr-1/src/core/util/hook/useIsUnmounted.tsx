import {useRef} from "react";

import useOnUnmount from "./useOnUnmount";

function useIsUnmounted() {
  const isUnmountedRef = useRef(false);

  useOnUnmount(() => {
    isUnmountedRef.current = true;
  });

  return isUnmountedRef.current;
}

export default useIsUnmounted;
