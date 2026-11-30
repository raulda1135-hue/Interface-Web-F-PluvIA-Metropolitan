import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { VistasExplodidasView } from "@/components/vistas-explodidas-view";

export const Route = createFileRoute("/vistas-explodidas")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <VistasExplodidasView />
      </AppShell>
    </RequireProfile>
  );
}
