import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Finish } from "../types";

interface FinishContextValue {
  finish: Finish | null;
  setFinish: (finish: Finish | null) => void;
  /** Toggle: selecting the same finish again clears it. */
  toggleFinish: (finish: Finish) => void;
}

const FinishContext = createContext<FinishContextValue | null>(null);

/**
 * Preserves the legacy pages' interaction: tapping a decorative finish swatch
 * attaches that finish to subsequent WhatsApp enquiries.
 */
export function FinishProvider({ children }: { children: ReactNode }) {
  const [finish, setFinish] = useState<Finish | null>(null);

  const toggleFinish = useCallback((next: Finish) => {
    setFinish((current) => (current?.name === next.name ? null : next));
  }, []);

  const value = useMemo<FinishContextValue>(
    () => ({ finish, setFinish, toggleFinish }),
    [finish, toggleFinish],
  );

  return (
    <FinishContext.Provider value={value}>{children}</FinishContext.Provider>
  );
}

export function useFinish(): FinishContextValue {
  const ctx = useContext(FinishContext);
  if (!ctx) throw new Error("useFinish must be used inside <FinishProvider>");
  return ctx;
}
