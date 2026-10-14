import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { AlertsView } from "@/components/modules";

export const Route = createFileRoute("/alertas")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <AlertsView />
      </AppShell>
    </RequireProfile>
  );
}
