import { useEffect, useState } from "react";

export const useFetch = (fetcher, deps = [], refreshMs = 0) => {
  const [state, setState] = useState({ loading: true, error: "", data: null });

  useEffect(() => {
    let mounted = true;
    let intervalId;
    const run = async () => {
      try {
        setState((prev) => ({ ...prev, loading: prev.data ? false : true, error: "" }));
        const res = await fetcher();
        if (mounted) setState({ loading: false, error: "", data: res.data.data ?? res.data });
      } catch (error) {
        if (mounted) setState({ loading: false, error: error.message || "Request failed", data: null });
      }
    };
    run();
    if (refreshMs > 0) {
      intervalId = setInterval(run, refreshMs);
    }
    return () => {
      mounted = false;
      if (intervalId) clearInterval(intervalId);
    };
  }, [...deps, refreshMs]);

  return state;
};
