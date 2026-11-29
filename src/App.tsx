import "./App.css";
import { useEffect } from "react";
import { ProjectHeader } from "./components/ProjectHeader";
import { RunDetailsModal } from "./components/RunDetailsModal";
import { RunsTable } from "./components/RunsTable";
import { RunsToolbar } from "./components/RunsToolbar";
import { Sidebar } from "./components/Sidebar";
import type { Run } from "./types/run";
import { useAppState } from "./hooks/useAppState";
import { useRuns } from "./hooks/useRuns";
import { useFilters } from "./hooks/useFilters";

function App() {
  const { isLoading, loadError, startLoading, stopLoading, setError } =
    useAppState();
  const { runs, setRuns, selectedRun, openRun, closeRun } = useRuns();
  const {
    filteredRuns,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
  } = useFilters(runs);

  useEffect(() => {
    const loadInitialRuns = async () => {
      startLoading();

      try {
        const [response] = await Promise.all([
          fetch(
            import.meta.env.DEV ? "http://localhost:3001/runs" : "/api/runs",
          ),
          new Promise((resolve) => window.setTimeout(resolve, 700)),
        ]);

        if (!response.ok) {
          throw new Error(`Loading error: ${response.status}`);
        }

        const data: Run[] = await response.json();
        setRuns(data);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to load launches";
        console.error("Failed to load launches:", error);
        setError(message);
      } finally {
        stopLoading();
      }
    };

    void loadInitialRuns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const retryLoad = () => {
    startLoading();
    window.location.reload();
  };

  const resetFilterAndReload = () => {
    setStatusFilter("all");
    setSearchQuery("");
    closeRun();
    window.location.reload();
  };

  return (
    <main className="dashboard">
      <Sidebar />

      <section className="main-panel">
        <ProjectHeader />

        <section className="runs-section" aria-labelledby="runs-heading">
          <RunsTable
            runs={filteredRuns}
            isLoading={isLoading}
            loadError={loadError}
            onOpenRun={openRun}
            onRetry={retryLoad}
            onResetAndReload={resetFilterAndReload}
          />
          <RunsToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
        </section>

        <RunDetailsModal run={selectedRun} onClose={closeRun} />

        <footer className="main-footer">
          <span>
            Showing <strong>{filteredRuns.length}</strong> runs
          </span>
          <span>Updated just now</span>
        </footer>
      </section>
    </main>
  );
}

export default App;
