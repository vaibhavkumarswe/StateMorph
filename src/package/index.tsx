/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { memo, type ReactNode } from "react";
import "./styles.css";

interface StateConfig<T> {
  isLoading: boolean;
  loadingUI?: ReactNode;
  isError: boolean;
  errorUI?: ReactNode;
  isIdle: boolean;
  idleUI?: ReactNode;
  data: T | null;
  emptyUI?: ReactNode;
}

interface StateMorphProps<T> {
  config: StateConfig<T>;
  children: ReactNode;
}

const StateMorph: React.FC<StateMorphProps<any>> = memo(
  ({ config, children }) => {
    const {
      isLoading,
      loadingUI,
      isError,
      errorUI,
      isIdle,
      idleUI,
      data,
      emptyUI,
    } = config;

    if (isLoading) {
      return (
        <>
          {loadingUI ?? <div className="state-morph__loading">Loading...</div>}
        </>
      );
    }

    if (isError) {
      return (
        <>
          {errorUI ?? (
            <div className="state-morph__error">
              Something went wrong. Please try again.
            </div>
          )}
        </>
      );
    }

    if (isIdle) {
      return (
        <>
          {idleUI ?? (
            <div className="state-morph__idle">Ready to load data</div>
          )}
        </>
      );
    }

    if (
      !data ||
      (Array.isArray(data) && data.length === 0) ||
      (data && typeof data === "object" && Object.keys(data).length === 0)
    ) {
      return (
        <>
          {emptyUI ?? (
            <div className="state-morph__empty">No data available</div>
          )}
        </>
      );
    }

    return <div>{children}</div>;
  },
);

StateMorph.displayName = "StateMorph";

export default StateMorph;
