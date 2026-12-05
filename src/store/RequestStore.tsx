import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { memberProfile } from "../data/mockMember";

export type RequestStatus = "Received" | "Arranging" | "Confirmed";

export interface ServiceRequest {
  id: string;
  memberId: string;
  memberName: string;
  intent: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
}

type State = {
  requests: ServiceRequest[];
};

type Action =
  | { type: "ADD"; request: ServiceRequest }
  | { type: "SET_STATUS"; id: string; status: RequestStatus };

const seedRequests: ServiceRequest[] = [
  {
    id: "req-seed-1",
    memberId: memberProfile.id,
    memberName: memberProfile.fullName,
    intent: "Quiet table for four at Gate Avenue — Friday 20:30, no photos",
    status: "Arranging",
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    id: "req-seed-3",
    memberId: memberProfile.id,
    memberName: memberProfile.fullName,
    intent: "Ferrari this evening — Gate to Atlantis (pending pickup time)",
    status: "Received",
    createdAt: new Date(Date.now() - 1000 * 60 * 11).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 11).toISOString(),
  },
  {
    id: "req-seed-2",
    memberId: memberProfile.id,
    memberName: memberProfile.fullName,
    intent: "Hold two seats for The CIO Outlook leader talk",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
  },
  {
    id: "req-seed-4",
    memberId: memberProfile.id,
    memberName: memberProfile.fullName,
    intent: "Chauffeured Maybach — DIFC to Palm",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
  },
];

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD":
      return { requests: [action.request, ...state.requests] };
    case "SET_STATUS":
      return {
        requests: state.requests.map((r) =>
          r.id === action.id
            ? {
                ...r,
                status: action.status,
                updatedAt: new Date().toISOString(),
              }
            : r,
        ),
      };
    default:
      return state;
  }
}

interface RequestStoreValue {
  requests: ServiceRequest[];
  addRequest: (intent: string) => ServiceRequest | null;
  setStatus: (id: string, status: RequestStatus) => void;
  getById: (id: string) => ServiceRequest | undefined;
}

const RequestStoreContext = createContext<RequestStoreValue | null>(null);

export function RequestStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { requests: seedRequests });

  const addRequest = useCallback((intent: string) => {
    const trimmed = intent.trim();
    if (!trimmed) return null;
    const now = new Date().toISOString();
    const request: ServiceRequest = {
      id: `req-${Date.now()}`,
      memberId: memberProfile.id,
      memberName: memberProfile.fullName,
      intent: trimmed,
      status: "Received",
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: "ADD", request });
    return request;
  }, []);

  const setStatus = useCallback((id: string, status: RequestStatus) => {
    dispatch({ type: "SET_STATUS", id, status });
  }, []);

  const getById = useCallback(
    (id: string) => state.requests.find((r) => r.id === id),
    [state.requests],
  );

  const value = useMemo(
    () => ({
      requests: state.requests,
      addRequest,
      setStatus,
      getById,
    }),
    [state.requests, addRequest, setStatus, getById],
  );

  return (
    <RequestStoreContext.Provider value={value}>
      {children}
    </RequestStoreContext.Provider>
  );
}

export function useRequestStore() {
  const ctx = useContext(RequestStoreContext);
  if (!ctx) {
    throw new Error("useRequestStore must be used within RequestStoreProvider");
  }
  return ctx;
}
