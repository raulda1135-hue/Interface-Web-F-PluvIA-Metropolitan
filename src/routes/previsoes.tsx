import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { PrevisoesView } from "@/components/previsoes-view";

export const Route = createFileRoute("/previsoes")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <PrevisoesView />
      </AppShell>
    </RequireProfile>
  );
}
