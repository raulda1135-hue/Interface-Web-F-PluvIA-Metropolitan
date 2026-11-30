import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { LogsAlertasView } from "@/components/logs-alertas-view";

export const Route = createFileRoute("/admin/logs")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile admin>
      <AppShell>
        <LogsAlertasView />
      </AppShell>
    </RequireProfile>
  );
}
