import { useState, useMemo } from "react";
import type { Run, RunStatusFilter } from "../types/run";

export function useFilters(runs: Run[]) {
  const [statusFilter, setStatusFilter] = useState<RunStatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRuns = useMemo(() => {
    return runs.filter((run) => {
      const matchesStatus =
        statusFilter === "all" || run.status.toLowerCase() === statusFilter;
      const matchesSearch =
        normalizedQuery === "" ||
        run.task.toLowerCase().includes(normalizedQuery) ||
        run.repository.toLowerCase().includes(normalizedQuery);
      return matchesStatus && matchesSearch;
    });
  }, [runs, statusFilter, normalizedQuery]);

  return {
    filteredRuns,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
  };
}