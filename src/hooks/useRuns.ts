import { useState, useRef, useCallback } from "react";
import type { Run } from "../types/run";

export function useRuns() {
  const [runs, setRuns] = useState<Run[]>([]);
  const [selectedRun, setSelectedRun] = useState<Run | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openRun = useCallback((run: Run) => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    setSelectedRun(run);
  }, []);

  const closeRun = useCallback(() => {
    if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
    setSelectedRun(null);
  }, []);

  return {
    runs,
    setRuns,
    selectedRun,
    openRun,
    closeRun,
  };
}