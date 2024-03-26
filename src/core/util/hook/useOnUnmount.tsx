import {useEffect} from "react";

function useOnUnmount(callback?: VoidFunction) {
  useEffect(() => {
    return () => {
      if (callback) {
        callback();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export default useOnUnmount;
