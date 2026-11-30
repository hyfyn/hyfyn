import { useReducer, useCallback } from "react";
type Reducer<T> =
  | { type: "fetching"; data: null; error: null }
  | { type: "resolved"; data: T; error: null }
  | { type: "rejected"; data: null; error: Error }
  | { type: "idle"; data: NonNullable<T> | null; error: null };

type ReducerState<T> =
  | { status: "fetching"; data: null; error: null }
  | { status: "resolved"; data: T; error: null }
  | { status: "rejected"; data: null; error: Error }
  | { status: "idle"; data: NonNullable<T> | null; error: null };

const asyncReducer = <T>(
  state: ReducerState<T>,
  action: Reducer<T>
): ReducerState<T> => {
  switch (action.type) {
    case "fetching":
      return {
        status: "fetching",
        data: null,
        error: null,
      };

    case "resolved":
      return {
        status: "resolved",
        data: action.data,
        error: null,
      };

    case "rejected":
      return {
        status: "rejected",
        data: null,
        error: action.error,
      };

    case "idle":
      return {
        status: "idle",
        data: state.data ?? null,
        error: null,
      };

    default:
      throw new Error(`dispatch type is not allowed`);
  }
};

const useAsync = <T>() => {
  const [state, dispatch] = useReducer(asyncReducer<T>, {
    status: "idle",
    data: null,
    error: null,
  });

  const run = useCallback(
    (promise: Promise<T>) => {
      dispatch({ type: "fetching", data: null, error: null });
      promise.then(
        (response) =>
          dispatch({ type: "resolved", data: response, error: null }),
        (error: Error) =>
          dispatch({ type: "rejected", error: error, data: null })
      );
    },
    [dispatch]
  );

  return { ...state, run };
};

export default useAsync;
